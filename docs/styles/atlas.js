'use strict';
const $ = (q, root=document) => root.querySelector(q);
const make = (name, cls, text) => {
  const node=document.createElement(name);
  if(cls) node.className=cls;
  if(text) node.textContent=text;
  return node;
};
const dialog=$('dialog'), grid=$('#grid'), search=$('#search');
const selected=new Set(), lookup=new Map(STYLES.map(x=>[x.id,x]));
let category='全部', filtered=STYLES, current=null, focusFrom=null;
const src=(item,full=false)=>full?'full/'+item.id+'.png':'thumb/'+item.id+'.webp';
const caption=x=>x.name.replace(/（.*?）/g,'');
const buttons=new Map();
for(const label of ['全部','电影写实','三维与定格','二维与插画','实验动画','商业摄影']){
  const btn=make('button','',label);
  btn.onclick=()=>{category=label;render()};
  buttons.set(label,btn);
  $('#filters').append(btn);
}
function updateSelection(){
  for(const pin of grid.querySelectorAll('.pin')){
    const on=selected.has(pin.dataset.id);
    pin.setAttribute('aria-pressed',String(on));
    pin.textContent=on?'✓ 已选':'＋ 对照';
  }
  $('#tray').hidden=!selected.size;
  $('#compare').disabled=selected.size!==2;
  $('#picked').textContent=selected.size===2?[...selected].join('　/　'):'已选 '+[...selected].join('')+' · 再选一张';
}
function toggle(id){
  if(selected.has(id)) selected.delete(id);
  else{
    if(selected.size===2)selected.delete([...selected][0]);
    selected.add(id);
  }
  updateSelection();
}
function render(){
  const q=search.value.trim().toLowerCase();
  for(const [name,btn] of buttons)btn.setAttribute('aria-pressed',String(category===name));
  filtered=STYLES.filter(x=>(category==='全部'||x.category===category)&&
    (/^\d{1,2}$/.test(q)?+x.id===+q:[x.name,x.medium,x.category,x.zh,x.en,x.subject].join(' ').toLowerCase().includes(q)));
  $('#count').textContent='显示 '+filtered.length+' / '+STYLES.length;
  $('#empty').hidden=filtered.length>0;
  const fragment=document.createDocumentFragment();
  filtered.forEach((x,i)=>{
    const card=make('div','card'),open=make('button','open'),img=make('img');
    img.alt=x.id+' · '+x.subject+' · '+x.name;
    img.loading=i<6?'eager':'lazy';img.decoding='async';img.src=src(x);
    open.append(img);
    const cap=make('div','caption'),title=make('button','title',caption(x)),pin=make('button','pin');
    pin.setAttribute('aria-label','对照 '+x.id+' '+caption(x));
    pin.dataset.id=x.id;pin.onclick=()=>toggle(x.id);
    title.onclick=open.onclick=()=>openSet([x.id]);
    cap.append(make('span','',x.id),title,pin);
    card.append(open,cap);fragment.append(card);
  });
  grid.replaceChildren(fragment);updateSelection();
}
function panel(x){
  const el=$('#panel').content.firstElementChild.cloneNode(true);
  const art=$('.art',el), img=$('img',art), dl=$('.download',el);
  art.href=dl.href=src(x,true);dl.download='MOKE-WorldForge-'+x.id+'.png';
  img.alt=x.subject;img.src=src(x);
  const large=new Image();
  large.onload=()=>{img.src=large.src};
  large.onerror=()=>{$('small',el).textContent='原图暂未载入，当前显示预览。'};
  large.src=art.href;
  $('.eyebrow',el).textContent=x.id+'　/　'+x.subject;
  $('h2',el).textContent=x.name;
  $('.zh',el).textContent=x.zh;
  $('.prompt p',el).textContent=x.en;
  $('code',el).textContent=PARAMS;
  $('.guide',el).href='https://github.com/MOKEAIGC/MOKE-WorldForge/blob/main/'+x.card;
  $('.guide',el).target='_blank';$('.guide',el).rel='noopener';
  $('.copy',el).onclick=async()=>{
    const value=x.en+' '+PARAMS;
    const status=$('small',el);
    try{await navigator.clipboard.writeText(value);status.textContent='已复制英文提示词与参数。'}
    catch{
      const field=make('textarea');
      field.value=value;field.rows=5;field.style.width='100%';field.setAttribute('aria-label','完整提示词');
      status.replaceChildren('请手动复制下方已选中的内容。',field);
      field.focus();field.select();
    }
  };
  return el;
}
function show(ids){
  current=ids[0];
  const pair=ids.length===2;
  $('#dialogTitle').textContent=pair?'双图对照　/　'+ids.join(' + '):'STYLE　/　'+current;
  $('#prev').hidden=$('#next').hidden=pair||filtered.length<2;
  $('#content').classList.toggle('pair',pair);
  $('#content').replaceChildren(...ids.map(id=>panel(lookup.get(id))));
  if(!dialog.open){focusFrom=document.activeElement;dialog.showModal()}
  dialog.scrollTop=0;
}
function openSet(ids,replace=false){
  if(!location.hash&&!replace)history.pushState({gallery:true},'','#'+ids.join('+'));
  else history.replaceState(history.state,'','#'+ids.join('+'));
  show(ids);
}
function route(){
  const ids=location.hash.slice(1).split('+');
  if(ids.length<=2&&ids.every(id=>lookup.has(id)))show(ids);
  else if(dialog.open)dialog.close();
}
function dismiss(){
  if(history.state?.gallery)history.back();
  else{history.replaceState(null,'',location.pathname+location.search);dialog.close()}
}
function step(delta){
  if($('#next').hidden)return;
  const seq=filtered.some(x=>x.id===current)?filtered:STYLES;
  const i=seq.findIndex(x=>x.id===current);
  openSet([seq[(i+delta+seq.length)%seq.length].id],true);
}
$('#close').onclick=dismiss;
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
$('#compare').onclick=()=>openSet([...selected]);
$('#clear').onclick=()=>{selected.clear();updateSelection()};
$('#reset').onclick=()=>{category='全部';search.value='';render()};
search.oninput=render;
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclose=()=>{if(focusFrom?.isConnected)focusFrom.focus({preventScroll:true})};
dialog.onclick=e=>{if(e.target===dialog)dismiss()};
dialog.onkeydown=e=>{
  if(e.target.tagName==='TEXTAREA')return;
  if(e.key==='ArrowLeft')step(-1);
  if(e.key==='ArrowRight')step(1);
};
window.addEventListener('hashchange',route);
render();route();
