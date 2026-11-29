/* ASCII Studio: all processing happens locally in the browser. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ---------- icons ---------- */
const IC={
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 type:'<path d="M4 6h16M12 6v13M8 19h8"/>',
 wand:'<path d="m15 4-1 3 3 1-3 1-1 3-1-3-3-1 3-1zM4 20 14 10"/>',
 palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/>',
 zin:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>',
 zout:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6"/>',
 fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
 dl:'<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
 chev:'<path d="m6 9 6 6 6-6"/>',
 reset:'<path d="M4 12a8 8 0 1 0 3-6M4 4v5h5"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
 bolt:'<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
 redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 check:'<path d="m5 13 4 4L19 7"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.5 1z"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
};
$$('i[data-ic]').forEach(e=>{e.outerHTML=`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[e.dataset.ic]||''}</svg>`});

/* ---------- data ---------- */
const SETS=[
 ['classic','Classic density',' .:-=+*#%@'],
 ['minimal','Minimal / sparse',' .:+#'],
 ['detailed','Detailed / high density'," .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"],
 ['blocks','Blocks',' ░▒▓█'],
 ['bits','Binary (0 and 1)','01'],
 ['symbols','@ # $',' .$#@'],
 ['dots','Dots',' ·•●']
];
const PALS={
 Aurora:['#7c3aed','#a78bfa','#5eead4','#d1fae5'],
 Gold:['#7a5c12','#D4AF37','#F0D27A','#F7F5EF'],
 Sunset:['#7c3aed','#f43f5e','#fb923c','#fde68a'],
 Matrix:['#15803d','#22c55e','#86efac','#f0fdf4'],
 Ice:['#1d4ed8','#38bdf8','#bae6fd','#ffffff'],
 Custom:['#D4AF37','#F7F5EF']
};
const PRE={
 'Classic':{set:'classic',mode:'mono',bg:'#0B1020',dither:'none'},
 'Terminal':{set:'classic',mode:'single',c1:'#43C59E',bg:'#050A08',dither:'none'},
 'Gold print':{set:'detailed',mode:'grad',pal:'Gold',bg:'#0B1020',dither:'none'},
 'Binary':{set:'bits',mode:'single',c1:'#43C59E',bg:'#050A08',dither:'atkinson'},
 'Blocks':{set:'blocks',mode:'grad',pal:'Aurora',bg:'#0B1020',dither:'floyd'},
 'Ink on paper':{set:'classic',mode:'single',c1:'#172033',bg:'#F7F5EF',dither:'none'},
 'Photo color':{set:'detailed',mode:'orig',bg:'#0B1020',dither:'none'}
};
const DEF={cols:120,asp:2,br:0,ct:30,sat:0};
const CW=8.4;
const BAYER4=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];

/* ---------- 5x7 pixel font for crisp Text Art ---------- */
const PX5={
 'A':[14,17,17,31,17,17,17],'B':[30,17,17,30,17,17,30],'C':[14,17,16,16,16,17,14],'D':[30,17,17,17,17,17,30],
 'E':[31,16,16,30,16,16,31],'F':[31,16,16,30,16,16,16],'G':[14,17,16,23,17,17,14],'H':[17,17,17,31,17,17,17],
 'I':[14,4,4,4,4,4,14],'J':[7,2,2,2,2,18,12],'K':[17,18,20,24,20,18,17],'L':[16,16,16,16,16,16,31],
 'M':[17,27,21,21,17,17,17],'N':[17,25,21,19,17,17,17],'O':[14,17,17,17,17,17,14],'P':[30,17,17,30,16,16,16],
 'Q':[14,17,17,17,21,18,13],'R':[30,17,17,30,20,18,17],'S':[15,16,16,14,1,1,30],'T':[31,4,4,4,4,4,4],
 'U':[17,17,17,17,17,17,14],'V':[17,17,17,17,17,10,4],'W':[17,17,17,21,21,27,17],'X':[17,17,10,4,10,17,17],
 'Y':[17,17,10,4,4,4,4],'Z':[31,1,2,4,8,16,31],'0':[14,17,19,21,25,17,14],'1':[4,12,4,4,4,4,14],
 '2':[14,17,1,6,8,16,31],'3':[30,1,1,14,1,1,30],'4':[2,6,10,18,31,2,2],'5':[31,16,30,1,1,17,14],
 '6':[14,16,30,17,17,17,14],'7':[31,1,2,4,8,8,8],'8':[14,17,17,14,17,17,14],'9':[14,17,17,15,1,1,14],
 ' ':[0,0,0,0,0,0,0],'.':[0,0,0,0,0,12,12],',':[0,0,0,0,0,4,8],'!':[4,4,4,4,4,0,4],
 '?':[14,17,1,6,4,0,4],'-':[0,0,0,31,0,0,0],'_':[0,0,0,0,0,0,31],':':[0,12,12,0,12,12,0],
 '/':[1,2,4,4,8,16,0],'+':[0,4,4,31,4,4,0],'*':[0,17,10,31,10,17,0],'&':[12,18,20,8,21,18,13]
};

/* ---------- state ---------- */
const st={mode:'grad',pal:'Aurora',ar:'auto',zoom:1,fit:true,view:'preview',txtAlign:'center',sourceKind:'image',projId:'default',dirty:false};
let src=null,out=null,raf=0,live=true,ft=0,hist=[],hIdx=-1,hTimer=0,isRestoring=false;
const cv=$('#cv'),ctx=cv.getContext('2d'),pre=$('#pre');
const off=document.createElement('canvas'),octx=off.getContext('2d',{willReadFrequently:true});
octx.imageSmoothingQuality='high';
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=c=>(0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgb=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
const getPal=()=>st.pal==='Custom'?[$('#g1').value,$('#g2').value]:PALS[st.pal];
const ramp=(s,t)=>{s=s.map(hex);const x=t*(s.length-1),i=Math.min(s.length-2,x|0);return mix(s[i],s[i+1],x-i)};
const escXml=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

/* ---------- build UI ---------- */
$('#csel').innerHTML=SETS.map(s=>`<option value="${s[0]}">${s[1]}</option>`).join('')+'<option value="custom">Custom</option>';
$('#pals').innerHTML=Object.entries(PALS).map(([n,s])=>`<button class="pal" data-p="${n}" title="${n}" aria-label="${n} gradient" style="background:linear-gradient(90deg,${s})"></button>`).join('');
$('#presets').innerHTML=Object.keys(PRE).map(n=>`<button class="chip" data-pre="${n}">${n}</button>`).join('');

/* ---------- status ---------- */
function stat(k,m){$('#dot').className='dot '+k;$('#state').textContent=m}
function ready(){src?stat('ok',live?'LIVE PREVIEW':'READY'):stat('','Add an image or text to begin')}
function flash(m,bad){stat(bad?'err':'ok',m);clearTimeout(ft);ft=setTimeout(ready,2200)}
function setDirty(v){st.dirty=v;$('#saveDot').classList.toggle('dirty',v);$('#saveTxt').textContent=v?'Save':'Saved'}

/* ---------- settings sync ---------- */
function syncSelect(){const v=$('#set').value,m=SETS.find(s=>s[2]===v);$('#csel').value=m?m[0]:'custom'}
function sync(){
 ['cols','asp','br','ct','sat'].forEach(k=>$('#'+k+'O').textContent=$('#'+k).value);
 $$('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===st.mode));
 $$('#ars button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ar===st.ar));
 $$('#txtAlign button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ta===st.txtAlign));
 $$('#pals .pal').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===st.pal));
 $$('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.view));
 $$('[data-for]').forEach(r=>{
  const f=r.dataset.for;
  if(f==='grad-custom')r.hidden=!(st.mode==='grad'&&st.pal==='Custom');
  else r.hidden=!f.split(' ').includes(st.mode);
 });
 $('#gradBar').style.background=`linear-gradient(90deg,${getPal().join(',')})`;
 $('#undoBtn').disabled=hIdx<=0;
 $('#redoBtn').disabled=hIdx>=hist.length-1;
}
function go(force,noHist){
 sync();
 if(!noHist&&!isRestoring){setDirty(true);scheduleHist()}
 if(!live&&!force){if(src)stat('busy','Settings changed. Press Render now.');return}
 if(!raf)raf=requestAnimationFrame(render);
}

/* ---------- history (Undo / Redo) ---------- */
function snap(){
 return{
  title:$('#title').value,set:$('#set').value,rev:$('#rev').checked,cols:$('#cols').value,
  ct:$('#ct').value,br:$('#br').value,sat:$('#sat').value,asp:$('#asp').value,
  inv:$('#inv').checked,dither:$('#dither').value,mode:st.mode,pal:st.pal,
  g1:$('#g1').value,g2:$('#g2').value,c1:$('#c1').value,c2:$('#c2').value,bg:$('#bg').value,
  ar:st.ar,txtIn:$('#txtIn').value,txtFont:$('#txtFont').value,txtAlign:st.txtAlign,sourceKind:st.sourceKind
 };
}
function pushHist(){
 const s=JSON.stringify(snap());
 if(hist[hIdx]===s)return;
 hist=hist.slice(0,hIdx+1);
 hist.push(s);
 if(hist.length>40)hist.shift();
 hIdx=hist.length-1;
 sync();
}
function scheduleHist(){clearTimeout(hTimer);hTimer=setTimeout(pushHist,250)}
function applySnap(s){
 isRestoring=true;
 $('#title').value=s.title;$('#set').value=s.set;$('#rev').checked=s.rev;
 $('#cols').value=s.cols;$('#ct').value=s.ct;$('#br').value=s.br;$('#sat').value=s.sat;
 $('#asp').value=s.asp;$('#inv').checked=s.inv;$('#dither').value=s.dither;
 st.mode=s.mode;st.pal=s.pal;$('#g1').value=s.g1;$('#g2').value=s.g2;
 $('#c1').value=s.c1;$('#c2').value=s.c2;$('#bg').value=s.bg;st.ar=s.ar;
 $('#txtIn').value=s.txtIn;$('#txtFont').value=s.txtFont;st.txtAlign=s.txtAlign;
 st.sourceKind=s.sourceKind;
 syncSelect();
 if(s.sourceKind==='text')buildTextCanvas(false);
 isRestoring=false;
 setDirty(true);
 go(true,true);
}
function undo(){if(hIdx>0){hIdx--;applySnap(JSON.parse(hist[hIdx]));flash('Undone')}}
function redo(){if(hIdx<hist.length-1){hIdx++;applySnap(JSON.parse(hist[hIdx]));flash('Redone')}}

/* ---------- Text Art generator ---------- */
function buildTextCanvas(triggerRender=true){
 const raw=($('#txtIn').value||'ASCII').replace(/\r/g,'');
 const lines=raw.split('\n').slice(0,8);
 const font=$('#txtFont').value,align=st.txtAlign;
 const c=document.createElement('canvas'),x=c.getContext('2d');
 if(font==='pixel'){
  const gw=5,gh=7,gap=1,pad=3;
  const maxLen=Math.max(1,...lines.map(l=>l.length));
  const w=maxLen*(gw+gap)-gap+pad*2,h=lines.length*(gh+2)-2+pad*2;
  c.width=w*16;c.height=h*16;
  x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);
  x.fillStyle='#fff';
  lines.forEach((ln,li)=>{
   const up=ln.toUpperCase();
   const lw=up.length*(gw+gap)-gap;
   const ox=align==='left'?pad:align==='right'?w-pad-lw:Math.floor((w-lw)/2);
   const oy=pad+li*(gh+2);
   for(let ci=0;ci<up.length;ci++){
    const bmp=PX5[up[ci]]||PX5[' '];
    for(let r=0;r<gh;r++)for(let col=0;col<gw;col++)
     if((bmp[r]>>(gw-1-col))&1)x.fillRect((ox+ci*(gw+gap)+col)*16,(oy+r)*16,16,16);
   }
  });
 }else{
  const fam=font==='serif'?'Georgia,serif':font==='mono'?'"JetBrains Mono",monospace':'Inter,system-ui,sans-serif';
  const fs=120,lh=140,pad=40;
  x.font=`900 ${fs}px ${fam}`;
  const maxW=Math.max(200,...lines.map(l=>x.measureText(l).width));
  c.width=Math.ceil(maxW+pad*2);c.height=Math.ceil(lines.length*lh+pad*2);
  x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);
  x.fillStyle='#fff';x.font=`900 ${fs}px ${fam}`;x.textBaseline='top';
  x.textAlign=align;
  const ax=align==='left'?pad:align==='right'?c.width-pad:c.width/2;
  lines.forEach((ln,i)=>x.fillText(ln,ax,pad+i*lh));
 }
 st.sourceKind='text';
 src=c;
 $('#empty').hidden=true;
 st.fit=true;
 if(triggerRender)go(true);
}

/* ---------- render engine ---------- */
function render(){
 raf=0;sync();
 if(!src){ready();return}
 stat('busy','Rendering…');
 const cols=+$('#cols').value,asp=+$('#asp').value,br=+$('#br').value/100,ct=+$('#ct').value/100;
 const sat=+$('#sat').value/100,inv=$('#inv').checked,dith=$('#dither').value;
 let set=Array.from($('#set').value||' .:-=+*#%@');if($('#rev').checked)set.reverse();
 const n=set.length,bgc=$('#bg').value,darkBg=lum(hex(bgc))<.5;
 const sw=src.width,sh=src.height,ar=st.ar==='auto'?sw/sh:+st.ar;
 let cw_=sw,ch_=sh;if(sw/sh>ar)cw_=sh*ar;else ch_=sw/ar;
 const rows=Math.max(1,Math.round(cols/ar/asp));
 off.width=cols;off.height=rows;octx.fillStyle=bgc;octx.fillRect(0,0,cols,rows);
 octx.drawImage(src,(sw-cw_)/2,(sh-ch_)/2,cw_,ch_,0,0,cols,rows);
 const d=octx.getImageData(0,0,cols,rows).data;
 const c1=hex($('#c1').value),c2=hex($('#c2').value),mono=darkBg?'#F7F5EF':'#0B1020';
 const activePal=getPal();
 const W=cols*CW,ch=CW*asp,sc=Math.min(2,16000/W);
 cv.width=Math.round(W*sc);cv.height=Math.round(rows*ch*sc);
 ctx.setTransform(sc,0,0,sc,0,0);ctx.fillStyle=bgc;ctx.fillRect(0,0,W,rows*ch);
 ctx.font='14px '+getComputedStyle(document.body).getPropertyValue('--mono');
 ctx.textAlign='center';ctx.textBaseline='middle';

 /* Build tone & color buffers */
 const total=cols*rows;
 const tone=new Float32Array(total);
 const lums=new Float32Array(total);
 const colsRGB=new Uint8Array(total*3);
 for(let i=0;i<total;i++){
  const p=i*4;
  let r=d[p],g=d[p+1],b=d[p+2];
  const rawL=lum([r,g,b]);
  if(sat!==0){
   const gr=rawL*255,sf=1+sat;
   r=clamp(gr+(r-gr)*sf,0,255);g=clamp(gr+(g-gr)*sf,0,255);b=clamp(gr+(b-gr)*sf,0,255);
  }
  colsRGB[i*3]=r;colsRGB[i*3+1]=g;colsRGB[i*3+2]=b;
  const l=clamp((lum([r,g,b])-.5)*(1+ct)+.5+br);
  lums[i]=l;
  let t=darkBg?l:1-l;if(inv)t=1-t;
  tone[i]=t;
 }

 const lines=[],grid=[];
 for(let y=0;y<rows;y++){
  let line='';const rowCells=[];
  for(let x=0;x<cols;x++){
   const idx=y*cols+x;
   let t=clamp(tone[idx]);
   if(dith==='bayer')t=clamp(t+(BAYER4[y&3][x&3]/16-.5)/Math.max(1,n-1));
   const ci=Math.round(t*(n-1));
   if(dith==='floyd'||dith==='atkinson'){
    const err=t-(n>1?ci/(n-1):0);
    if(dith==='floyd'){
     if(x+1<cols)tone[idx+1]+=err*7/16;
     if(y+1<rows){
      if(x>0)tone[idx+cols-1]+=err*3/16;
      tone[idx+cols]+=err*5/16;
      if(x+1<cols)tone[idx+cols+1]+=err/16;
     }
    }else{
     const e=err/8;
     if(x+1<cols)tone[idx+1]+=e;
     if(x+2<cols)tone[idx+2]+=e;
     if(y+1<rows){
      if(x>0)tone[idx+cols-1]+=e;
      tone[idx+cols]+=e;
      if(x+1<cols)tone[idx+cols+1]+=e;
     }
     if(y+2<rows)tone[idx+cols*2]+=e;
    }
   }
   const c=set[ci];line+=c;
   if(c===' '){rowCells.push(null);continue}
   const l=lums[idx],p3=idx*3;
   const fill=st.mode==='mono'?mono:st.mode==='single'?rgb(c1):st.mode==='two'?rgb(mix(c1,c2,l)):st.mode==='orig'?`rgb(${colsRGB[p3]},${colsRGB[p3+1]},${colsRGB[p3+2]})`:rgb(ramp(activePal,l));
   ctx.fillStyle=fill;
   ctx.fillText(c,x*CW+CW/2,y*ch+ch/2);
   rowCells.push([c,fill]);
  }
  lines.push(line.replace(/\s+$/,''));
  grid.push(rowCells);
 }
 out={text:lines.join('\n'),grid,cols,rows,W,H:rows*ch,asp,bg:bgc,fg:mono};
 $('#dims').textContent=`${cols} × ${rows}`;
 $('#count').textContent=(cols*rows).toLocaleString()+' characters';
 $('#renderBtn').hidden=live;
 view();ready();
}

/* ---------- preview, zoom, code view ---------- */
function view(){
 if(!out)return;
 const box=$('#screen');
 if(st.fit)st.zoom=Math.max(.1,Math.min((box.clientWidth-30)/out.W,(box.clientHeight-30)/out.H,3));
 $('#zoomV').textContent=Math.round(st.zoom*100)+'%';
 const pv=st.view==='preview';
 cv.hidden=!pv;pre.hidden=pv;
 if(pv){cv.style.width=Math.round(out.W*st.zoom)+'px'}
 else{pre.textContent=out.text;pre.style.cssText=`background:${out.bg};color:${out.fg};font-size:${14*st.zoom}px;line-height:${CW*out.asp*st.zoom}px`}
 sync();
}
function zoom(k){
 if(k==='fit')st.fit=true;else{st.fit=false;st.zoom=Math.min(4,Math.max(.1,st.zoom*(k==='in'?1.25:.8)))}
 view();
}
addEventListener('resize',()=>{if(st.fit)view()});

/* ---------- loading images ---------- */
function useImage(el,name){
 const w=el.naturalWidth||el.width,h=el.naturalHeight||el.height,k=Math.min(1,1600/Math.max(w,h));
 src=document.createElement('canvas');src.width=Math.max(1,Math.round(w*k));src.height=Math.max(1,Math.round(h*k));
 src.getContext('2d').drawImage(el,0,0,src.width,src.height);
 st.sourceKind='image';
 $('#empty').hidden=true;st.fit=true;
 if(name&&$('#title').value==='Untitled artwork')$('#title').value=name.replace(/\.[^.]+$/,'').slice(0,40);
 go(true);
}
function fromFile(f){
 if(!f)return;
 if(!/^image\/(png|jpe?g|webp|gif|bmp|avif)$/.test(f.type))return flash('Unsupported file. Use PNG, JPEG, WebP or GIF.',1);
 if(f.size>25e6)return flash('That image is larger than 25 MB.',1);
 const u=URL.createObjectURL(f),i=new Image();
 i.onload=()=>{useImage(i,f.name);URL.revokeObjectURL(u);if(matchMedia('(max-width:900px)').matches)sheet(false)};
 i.onerror=()=>flash("That image couldn't be read.",1);
 i.src=u;
}
function sample(){
 const c=document.createElement('canvas');c.width=c.height=480;const x=c.getContext('2d');
 let g=x.createLinearGradient(0,0,480,480);g.addColorStop(0,'#111');g.addColorStop(1,'#777');x.fillStyle=g;x.fillRect(0,0,480,480);
 g=x.createRadialGradient(190,170,10,240,240,170);g.addColorStop(0,'#fff');g.addColorStop(.6,'#888');g.addColorStop(1,'#222');
 x.fillStyle=g;x.beginPath();x.arc(240,240,170,0,7);x.fill();
 x.fillStyle='#000';x.font='bold 150px Georgia,serif';x.textAlign='center';x.fillText('Aa',240,290);
 useImage(c);if(matchMedia('(max-width:900px)').matches)sheet(false);flash('Showing a sample image');
}
const pick=()=>$('#file').click();
$('#file').onchange=e=>{fromFile(e.target.files[0]);e.target.value=''};
['#pick','#pick2'].forEach(s=>$(s).onclick=pick);
['#sample','#sample2'].forEach(s=>$(s).onclick=sample);
$('#tryText').onclick=()=>{openSec('s-text');buildTextCanvas(true)};
['dragenter','dragover'].forEach(t=>$('#screen').addEventListener(t,e=>{e.preventDefault();$('#empty').classList.add('drag')}));
['dragleave','drop'].forEach(t=>$('#screen').addEventListener(t,e=>{e.preventDefault();$('#empty').classList.remove('drag')}));
$('#screen').addEventListener('drop',e=>fromFile(e.dataTransfer.files[0]));
addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])][0];if(f)fromFile(f)});

/* ---------- export ---------- */
const fname=()=>$('#title').value.trim().replace(/[^\w\- ]+/g,'').replace(/\s+/g,'-').toLowerCase()||'ascii-art';
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
function buildSvg(){
 const ch=CW*out.asp,rowsSvg=[];
 out.grid.forEach((row,y)=>{
  let spans='',curFill='',buf='';
  const flush=(xEnd)=>{if(!buf)return;const x=(xEnd-buf.length)*CW;spans+=`<tspan x="${x.toFixed(1)}" fill="${curFill}">${escXml(buf)}</tspan>`;buf=''};
  row.forEach((cell,x)=>{
   if(!cell){flush(x);return}
   if(cell[1]!==curFill){flush(x);curFill=cell[1]}
   buf+=cell[0];
  });
  flush(row.length);
  if(spans)rowsSvg.push(`<text y="${(y*ch+ch*0.78).toFixed(1)}">${spans}</text>`);
 });
 return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(out.W)}" height="${Math.ceil(out.H)}" viewBox="0 0 ${Math.ceil(out.W)} ${Math.ceil(out.H)}">\n<rect width="100%" height="100%" fill="${out.bg}"/>\n<g font-family="JetBrains Mono, Consolas, monospace" font-size="14" xml:space="preserve">\n${rowsSvg.join('\n')}\n</g>\n</svg>`;
}
function buildHtml(){
 const rowsHtml=out.grid.map(row=>{
  let h='',cur='',buf='';
  const flush=()=>{if(!buf)return;h+=cur?`<span style="color:${cur}">${escXml(buf)}</span>`:escXml(buf);buf=''};
  row.forEach(cell=>{
   const ch=cell?cell[0]:' ',fl=cell?cell[1]:'';
   if(fl!==cur){flush();cur=fl}
   buf+=ch;
  });
  flush();return h;
 }).join('\n');
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escXml($('#title').value||'ASCII Studio')}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:${out.bg};padding:24px}pre{margin:0;font:14px/${(CW*out.asp).toFixed(1)}px "JetBrains Mono",Consolas,monospace;color:${out.fg}}</style></head><body><pre>${rowsHtml}</pre></body></html>`;
}
async function exp(k){
 if(raf){cancelAnimationFrame(raf);render()}
 if(!out)return flash('Add an image or text first',1);
 if(k==='copy'){
  try{await navigator.clipboard.writeText(out.text)}
  catch{const t=document.createElement('textarea');t.value=out.text;document.body.append(t);t.select();document.execCommand('copy');t.remove()}
  flash('Copied to clipboard');
 }else if(k==='txt'){dl(new Blob([out.text],{type:'text/plain;charset=utf-8'}),fname()+'.txt');flash('Saved .txt')}
 else if(k==='svg'){dl(new Blob([buildSvg()],{type:'image/svg+xml;charset=utf-8'}),fname()+'.svg');flash('Saved .svg')}
 else if(k==='html'){dl(new Blob([buildHtml()],{type:'text/html;charset=utf-8'}),fname()+'.html');flash('Saved .html')}
 else cv.toBlob(b=>{dl(b,fname()+'.png');flash('Saved .png')});
}
function menu(id,o){
 const el=$(id),btn=id==='#expMenu'?$('#expBtn'):$('#projBtn');
 el.hidden=!o;btn.setAttribute('aria-expanded',o);
}

/* ---------- local project persistence ---------- */
const PROJ_KEY='ascii_studio_projects_v1';
function getProjects(){try{return JSON.parse(localStorage.getItem(PROJ_KEY)||'[]')}catch{return[]}}
function setProjects(list){try{localStorage.setItem(PROJ_KEY,JSON.stringify(list));return true}catch{return false}}
function renderProjList(){
 const list=getProjects();
 $('#savedSep').hidden=$('#savedLbl').hidden=!list.length;
 $('#savedList').innerHTML=list.map(p=>`<div class="saved-row"><button role="menuitem" class="saved-open" data-load="${p.id}">${escXml(p.name)}</button><button class="saved-del" data-del="${p.id}" aria-label="Delete ${escXml(p.name)}"><i data-ic="trash"></i></button></div>`).join('');
 $$('#savedList i[data-ic]').forEach(e=>{e.outerHTML=`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[e.dataset.ic]}</svg>`});
}
function saveProject(){
 const list=getProjects(),s=snap(),id=st.projId==='default'?'p_'+Date.now():st.projId;
 st.projId=id;
 const entry={id,name:s.title||'Untitled artwork',updated:Date.now(),data:s};
 const idx=list.findIndex(x=>x.id===id);
 if(idx>=0)list[idx]=entry;else list.unshift(entry);
 if(setProjects(list.slice(0,12))){setDirty(false);renderProjList();flash('Project saved locally')}
 else flash('Storage full or unavailable',1);
}
function loadProject(id){
 const p=getProjects().find(x=>x.id===id);
 if(!p)return;
 st.projId=p.id;applySnap(p.data);setDirty(false);pushHist();flash('Loaded: '+p.name);
}
function deleteProject(id){
 setProjects(getProjects().filter(x=>x.id!==id));
 if(st.projId===id)st.projId='default';
 renderProjList();
}
function newProject(){
 st.projId='default';$('#title').value='Untitled artwork';reset();setDirty(false);flash('New artwork');
}

/* ---------- sheet / sections ---------- */
const mq=matchMedia('(max-width:900px)');
function sheet(o){$('#insp').classList.toggle('open',o);$('#scrim').hidden=!o}
function openSec(id){
 const d=$('#'+id);
 if(mq.matches){$$('.insp details').forEach(x=>x.open=x===d);sheet(true)}else d.open=true;
 d.scrollIntoView({block:'nearest',behavior:'smooth'});
 $$('#rail button').forEach(b=>b.setAttribute('aria-current',b.dataset.s===id));
}

/* ---------- presets / reset ---------- */
function setChars(v){$('#set').value=v;syncSelect()}
function applyPre(n){
 const p=PRE[n];setChars(SETS.find(s=>s[0]===p.set)[2]);
 st.mode=p.mode;if(p.pal)st.pal=p.pal;if(p.c1)$('#c1').value=p.c1;$('#bg').value=p.bg;
 $('#dither').value=p.dither||'none';$('#rev').checked=false;
 go(true);flash('Preset: '+n);
}
function reset(){
 Object.entries(DEF).forEach(([k,v])=>$('#'+k).value=v);
 $('#inv').checked=false;$('#rev').checked=false;$('#dither').value='none';st.ar='auto';go(true);
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const t=e.target.closest('button');
 if(!e.target.closest('.menu')){menu('#expMenu',false);menu('#projMenu',false)}
 if(!t)return;
 const d=t.dataset;
 if(d.mode){st.mode=d.mode;go()}
 else if(d.p){st.pal=d.p;go()}
 else if(d.ar){st.ar=d.ar;go()}
 else if(d.ta){st.txtAlign=d.ta;sync();if(st.sourceKind==='text')buildTextCanvas(true)}
 else if(d.pre)applyPre(d.pre);
 else if(d.bg){$('#bg').value=d.bg;go()}
 else if(d.v){st.view=d.v;view()}
 else if(d.z)zoom(d.z);
 else if(d.x){menu('#expMenu',false);exp(d.x)}
 else if(d.s)openSec(d.s);
 else if(d.proj){menu('#projMenu',false);if(d.proj==='new')newProject();else if(d.proj==='save')saveProject();else{st.projId='default';$('#title').value+= ' (copy)';saveProject()}}
 else if(d.load){menu('#projMenu',false);loadProject(d.load)}
 else if(d.del){e.stopPropagation();deleteProject(d.del)}
});
$('#expBtn').onclick=e=>{e.stopPropagation();menu('#projMenu',false);menu('#expMenu',$('#expMenu').hidden)};
$('#projBtn').onclick=e=>{e.stopPropagation();menu('#expMenu',false);menu('#projMenu',$('#projMenu').hidden)};
$('#undoBtn').onclick=undo;
$('#redoBtn').onclick=redo;
$('#saveBtn').onclick=saveProject;
$('#reset').onclick=reset;
$('#closeS').onclick=$('#scrim').onclick=()=>sheet(false);
$('#renderBtn').onclick=()=>go(true);
$('#applyText').onclick=()=>buildTextCanvas(true);
$('#txtIn').addEventListener('input',()=>{if(st.sourceKind==='text'&&live)buildTextCanvas(true)});
$('#txtFont').addEventListener('change',()=>{if(st.sourceKind==='text')buildTextCanvas(true)});
$('#live').onchange=e=>{live=e.target.checked;$('#renderBtn').hidden=live;if(live)go(true);else ready()};
$('#csel').addEventListener('input',e=>{const s=SETS.find(x=>x[0]===e.target.value);if(s)$('#set').value=s[2];go()});
$('#set').addEventListener('input',()=>{syncSelect();go()});
$('#title').addEventListener('input',()=>{setDirty(true);scheduleHist()});
$$('#insp input[type=range],#insp input[type=color],#inv,#rev,#dither').forEach(e=>e.addEventListener('input',()=>go()));
$('#empty').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target===$('#empty'))pick()});
document.addEventListener('keydown',e=>{
 const m=e.ctrlKey||e.metaKey,ed=e.target.matches('input[type=text],textarea,input[type=color],select');
 if(e.key==='Escape'){menu('#expMenu',false);menu('#projMenu',false);sheet(false)}
 else if(m&&e.key.toLowerCase()==='o'){e.preventDefault();pick()}
 else if(m&&e.key.toLowerCase()==='s'){e.preventDefault();saveProject()}
 else if(m&&e.key.toLowerCase()==='z'&&!ed){e.preventDefault();e.shiftKey?redo():undo()}
 else if(m&&e.key.toLowerCase()==='y'&&!ed){e.preventDefault();redo()}
 else if(m&&e.key.toLowerCase()==='c'&&!ed&&!getSelection().toString()&&out){e.preventDefault();exp('copy')}
 else if(!m&&!ed){if(e.key==='+'||e.key==='=')zoom('in');else if(e.key==='-')zoom('out');else if(e.key==='0')zoom('fit')}
});

syncSelect();renderProjList();pushHist();setDirty(false);ready();
