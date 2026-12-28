#!/usr/bin/env python3
"""Build an offline MOKE showcase from local JSON and unmodified artwork."""
import argparse
import base64
import json
from pathlib import Path

def require(condition, message):
    if not condition:
        raise ValueError(message)

def title(record, where, key='title'):
    require(isinstance(record, dict) and isinstance(record.get(key), str) and record[key].strip(), f'{where} is missing {key}')

def load_image(base, filename):
    require(isinstance(filename, str) and filename, 'Image file cannot be empty')
    rel = Path(filename)
    require(not rel.is_absolute(), 'Use a file path relative to the manifest directory')
    file = (base / rel).resolve()
    require(base in file.parents and file.is_file(), f'Missing image or path outside the project directory: {filename}')
    mime = {'.jpg':'jpeg', '.jpeg':'jpeg', '.png':'png', '.webp':'webp', '.gif':'gif', '.avif':'avif'}.get(file.suffix.lower())
    require(mime, f'Unsupported image format: {filename}')
    data = file.read_bytes()
    require(data, f'Empty image: {filename}')
    return {'src':'data:image/'+mime+';base64,'+base64.b64encode(data).decode('ascii'), 'ext':mime}

def build(manifest, output):
    base = manifest.resolve().parent
    raw = json.loads(manifest.read_text(encoding='utf-8-sig'))
    title(raw, 'Cover')
    keys = ['title','english','tagline','mapTitle','mapLabel','mapNote','galleryTitle','galleryLabel']
    model = {k:raw[k] for k in keys if k in raw}
    scenes = raw.get('scenes', [])
    require(isinstance(scenes, list), 'scenes must be a list')
    styles = raw.get('styles', ['Original']) if scenes else []
    require(isinstance(styles,list) and (not scenes or styles) and all(isinstance(x,str) and x.strip() for x in styles) and len(set(styles))==len(styles),'Style names must be nonempty and unique')
    model.update(styles=styles, scenes=[])
    for i,scene in enumerate(scenes):
        title(scene, f'Scene {i}')
        variants = scene.get('versions')
        require(isinstance(variants, list) and len(variants)==len(styles), f'Scene {i} has a different number of versions than styles')
        item = {'title':scene['title'], 'note':scene.get('note',''), 'versions':[]}
        for n,v in enumerate(variants):
            title(v, f'Scene {i} version {n}', 'file')
            asset = load_image(base, v['file'])
            focus = v.get('focus',50)
            require(type(focus) in (int,float) and 0<=focus<=100,'focus must be within 0–100')
            asset.update(focus=focus,alt=v.get('alt',scene['title']))
            if v.get('prompt'):
                p = v['prompt']
                require(isinstance(p,dict) and any(p.get(k) for k in ('en','zh')),f'Scene {i} prompt requires en or zh')
                prompt = {}
                for k in ('en','zh','source','params'):
                    require(isinstance(p.get(k,''),str),f'Scene {i} field {k} must be text')
                    if p.get(k,'').strip():
                        prompt[k]=p[k].strip()
                require(prompt.get('en') or prompt.get('zh'),f'Scene {i} has an empty prompt')
                asset['prompt']=prompt
            item['versions'].append(asset)
        model['scenes'].append(item)

    def validate_ref(row):
        idx=row.get('scene')
        require(idx is None or (type(idx)==int and 0<=idx<len(scenes)), f'Image index {idx} is out of range')
    def entries(rows, map_items=False):
        require(isinstance(rows,list),'Entries must be a list')
        result=[]
        for row in rows:
            title(row,'Entry')
            title(row,row['title'],'text')
            ref={'title':row['title'],'text':row['text']}
            if map_items:
                validate_ref(row)
                ref['scene']=row.get('scene')
                if 'x' in row or 'y' in row:
                    for axis in ('x','y'):
                        value=row.get(axis)
                        require(type(value) in (float,int) and 0<=value<=100,'Provide both x and y as percentages for a place')
                        ref[axis]=value
            result.append(ref)
        return result
    model['places']=entries(raw.get('places',[]),True)
    for key in ('overview','society','story'):
        if not raw.get(key):
            continue
        block=raw[key]
        title(block,key)
        validate_ref(block)
        clean={k:block[k] for k in ('title','label','quote','intro','scene') if k in block}
        if key!='society':
            paragraphs=block.get('paragraphs',[])
            require(isinstance(paragraphs,list) and all(isinstance(x,str) and x.strip() for x in paragraphs),f'{key} paragraphs must be a list of strings')
            clean['paragraphs']=paragraphs
        for k in ('rules','stages','groups'):
            if k in block:
                clean[k]=entries(block[k])
        require(any(clean.get(k) for k in ('paragraphs','quote','rules','intro','stages','groups')),f'{key} has no content')
        model[key]=clean
    require(scenes or model.get('places') or any(model.get(x) for x in ('overview','society','story')), 'Provide a written section or an image')
    template=(Path(__file__).resolve().parents[1]/'assets'/'showcase.html').read_text(encoding='utf-8')
    require(template.count('@@PAGE_JSON@@')==1,'Invalid template')
    payload=json.dumps(model,ensure_ascii=False,allow_nan=False,separators=(',',':')).replace('<',r'\u003c').replace('>',r'\u003e').replace('&',r'\u0026')
    require(output.suffix.lower() in ('.html','.htm') and output.resolve()!=manifest.resolve(),'Specify a separate HTML output file')
    output.parent.mkdir(parents=True,exist_ok=True)
    output.write_text(template.replace('@@PAGE_JSON@@',payload),encoding='utf-8')
    print(f'{output.name} · {len(scenes)} scenes · {len(styles)} styles')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('manifest',type=Path)
    parser.add_argument('output',type=Path)
    args=parser.parse_args()
    try:
        build(args.manifest,args.output)
    except (OSError,ValueError,TypeError) as error:
        parser.error(str(error))
