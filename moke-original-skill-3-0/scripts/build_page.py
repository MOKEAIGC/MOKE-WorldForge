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
    require(isinstance(record, dict) and isinstance(record.get(key), str) and record[key].strip(), f'{where} 缺少 {key}')

def load_image(base, filename):
    require(isinstance(filename, str) and filename, '图片 file 不能为空')
    rel = Path(filename)
    require(not rel.is_absolute(), 'file 应为清单目录内的相对路径')
    file = (base / rel).resolve()
    require(base in file.parents and file.is_file(), f'图片不在素材目录内或不存在 {filename}')
    mime = {'.jpg':'jpeg', '.jpeg':'jpeg', '.png':'png', '.webp':'webp', '.gif':'gif', '.avif':'avif'}.get(file.suffix.lower())
    require(mime, f'不支持的图片格式 {filename}')
    data = file.read_bytes()
    require(data, f'图片为空 {filename}')
    return {'src':'data:image/'+mime+';base64,'+base64.b64encode(data).decode('ascii'), 'ext':mime}

def build(manifest, output):
    base = manifest.resolve().parent
    raw = json.loads(manifest.read_text(encoding='utf-8-sig'))
    title(raw, '首页')
    keys = ['title','english','tagline','mapTitle','mapLabel','mapNote','galleryTitle','galleryLabel']
    model = {k:raw[k] for k in keys if k in raw}
    scenes = raw.get('scenes', [])
    require(isinstance(scenes, list), 'scenes 应为列表')
    styles = raw.get('styles', ['原图']) if scenes else []
    require(isinstance(styles,list) and (not scenes or styles) and all(isinstance(x,str) and x.strip() for x in styles) and len(set(styles))==len(styles),'画风名必须非空且不重复')
    model.update(styles=styles, scenes=[])
    for i,scene in enumerate(scenes):
        title(scene, f'场景 {i}')
        variants = scene.get('versions')
        require(isinstance(variants, list) and len(variants)==len(styles), f'场景 {i} 的版本数量与 styles 不匹配')
        item = {'title':scene['title'], 'note':scene.get('note',''), 'versions':[]}
        for n,v in enumerate(variants):
            title(v, f'场景 {i} 版本 {n}', 'file')
            asset = load_image(base, v['file'])
            focus = v.get('focus',50)
            require(type(focus) in (int,float) and 0<=focus<=100,'focus 范围为 0–100')
            asset.update(focus=focus,alt=v.get('alt',scene['title']))
            if v.get('prompt'):
                p = v['prompt']
                require(isinstance(p,dict) and any(p.get(k) for k in ('en','zh')),f'场景 {i} 提示词须有 en 或 zh')
                prompt = {}
                for k in ('en','zh','source','params'):
                    require(isinstance(p.get(k,''),str),f'场景 {i} 的 {k} 应为文字')
                    if p.get(k,'').strip():
                        prompt[k]=p[k].strip()
                require(prompt.get('en') or prompt.get('zh'),f'场景 {i} 的提示词为空')
                asset['prompt']=prompt
            item['versions'].append(asset)
        model['scenes'].append(item)

    def validate_ref(row):
        idx=row.get('scene')
        require(idx is None or (type(idx)==int and 0<=idx<len(scenes)), f'图片索引 {idx} 越界')
    def entries(rows, map_items=False):
        require(isinstance(rows,list),'条目应为列表')
        result=[]
        for row in rows:
            title(row,'条目')
            title(row,row['title'],'text')
            ref={'title':row['title'],'text':row['text']}
            if map_items:
                validate_ref(row)
                ref['scene']=row.get('scene')
                if 'x' in row or 'y' in row:
                    for axis in ('x','y'):
                        value=row.get(axis)
                        require(type(value) in (float,int) and 0<=value<=100,'地点须成对填写 x 和 y 百分比')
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
            require(isinstance(paragraphs,list) and all(isinstance(x,str) and x.strip() for x in paragraphs),f'{key} 正文应为文字列表')
            clean['paragraphs']=paragraphs
        for k in ('rules','stages','groups'):
            if k in block:
                clean[k]=entries(block[k])
        require(any(clean.get(k) for k in ('paragraphs','quote','rules','intro','stages','groups')),f'{key} 无正文')
        model[key]=clean
    require(scenes or model.get('places') or any(model.get(x) for x in ('overview','society','story')), '至少提供一组正文或图片')
    template=(Path(__file__).resolve().parents[1]/'assets'/'showcase.html').read_text(encoding='utf-8')
    require(template.count('@@PAGE_JSON@@')==1,'模板内容错误')
    payload=json.dumps(model,ensure_ascii=False,allow_nan=False,separators=(',',':')).replace('<',r'\u003c').replace('>',r'\u003e').replace('&',r'\u0026')
    require(output.suffix.lower() in ('.html','.htm') and output.resolve()!=manifest.resolve(),'请指定独立的 HTML 输出文件')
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
