/* ASCII Studio: all processing happens locally in the browser. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ---------- icons ---------- */
const IC={
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 type:'<path d="M3 19 8 5l5 14M5 14h6M15 19l3-8 3 8M16 17h4"/>',
 sliders:'<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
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
 bolt:'<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>'
};
$$('i[data-ic]').forEach(e=>{e.outerHTML=`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[e.dataset.ic]}</svg>`});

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
 Ice:['#1d4ed8','#38bdf8','#bae6fd','#ffffff']
};
const PRE={
 'Classic':{set:'classic',mode:'mono',bg:'#0B1020'},
 'Terminal':{set:'classic',mode:'single',c1:'#43C59E',bg:'#050A08'},
 'Gold print':{set:'detailed',mode:'grad',pal:'Gold',bg:'#0B1020'},
 'Binary':{set:'bits',mode:'single',c1:'#43C59E',bg:'#050A08'},
 'Blocks':{set:'blocks',mode:'grad',pal:'Aurora',bg:'#0B1020'},
 'Ink on paper':{set:'classic',mode:'single',c1:'#172033',bg:'#F7F5EF'},
 'Photo color':{set:'detailed',mode:'orig',bg:'#0B1020'}
};
const DEF={cols:120,asp:2,br:0,ct:30};
const CW=8.4; /* character cell width in CSS px at 100% zoom */

/* ---------- state ---------- */
const st={mode:'grad',pal:'Aurora',ar:'auto',zoom:1,fit:true,view:'preview'};
let src=null,out=null,raf=0,live=true,ft=0;
const cv=$('#cv'),ctx=cv.getContext('2d'),pre=$('#pre');
const off=document.createElement('canvas'),octx=off.getContext('2d',{willReadFrequently:true});
octx.imageSmoothingQuality='high';
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=c=>(0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgb=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
const ramp=(s,t)=>{s=s.map(hex);const x=t*(s.length-1),i=Math.min(s.length-2,x|0);return mix(s[i],s[i+1],x-i)};

/* ---------- build UI ---------- */
$('#csel').innerHTML=SETS.map(s=>`<option value="${s[0]}">${s[1]}</option>`).join('')+'<option value="custom">Custom</option>';
$('#pals').innerHTML=Object.entries(PALS).map(([n,s])=>`<button class="pal" data-p="${n}" title="${n}" aria-label="${n} gradient" style="background:linear-gradient(90deg,${s})"></button>`).join('');
$('#presets').innerHTML=Object.keys(PRE).map(n=>`<button class="chip" data-pre="${n}">${n}</button>`).join('');

/* ---------- status ---------- */
function stat(k,m){$('#dot').className='dot '+k;$('#state').textContent=m}
function ready(){src?stat('ok','Ready'):stat('','Add an image to begin')}
function flash(m,bad){stat(bad?'err':'ok',m);clearTimeout(ft);ft=setTimeout(ready,2000)}

/* ---------- settings sync ---------- */
function syncSelect(){const v=$('#set').value,m=SETS.find(s=>s[2]===v);$('#csel').value=m?m[0]:'custom'}
function sync(){
 ['cols','asp','br','ct'].forEach(k=>$('#'+k+'O').textContent=$('#'+k).value);
 $$('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===st.mode));
 $$('#ars button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ar===st.ar));
 $$('#pals .pal').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===st.pal));
 $$('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.view));
 $$('[data-for]').forEach(r=>r.hidden=!r.dataset.for.split(' ').includes(st.mode));
}
function go(force){
 sync();
 if(!live&&!force){if(src)stat('busy','Settings changed. Press Render now.');return}
 if(!raf)raf=requestAnimationFrame(render);
}

/* ---------- render engine ---------- */
function render(){
 raf=0;sync();
 if(!src){ready();return}
 stat('busy','Rendering…');
 const cols=+$('#cols').value,asp=+$('#asp').value,br=+$('#br').value/100,ct=+$('#ct').value/100,inv=$('#inv').checked;
 let set=Array.from($('#set').value||' .:-=+*#%@');if($('#rev').checked)set.reverse();
 const n=set.length,bgc=$('#bg').value,darkBg=lum(hex(bgc))<.5;
 const sw=src.width,sh=src.height,ar=st.ar==='auto'?sw/sh:+st.ar;
 let cw_=sw,ch_=sh;if(sw/sh>ar)cw_=sh*ar;else ch_=sw/ar;
 const rows=Math.max(1,Math.round(cols/ar/asp));
 off.width=cols;off.height=rows;octx.fillStyle=bgc;octx.fillRect(0,0,cols,rows);
 octx.drawImage(src,(sw-cw_)/2,(sh-ch_)/2,cw_,ch_,0,0,cols,rows);
 const d=octx.getImageData(0,0,cols,rows).data;
 const c1=hex($('#c1').value),c2=hex($('#c2').value),mono=darkBg?'#F7F5EF':'#0B1020';
 const W=cols*CW,ch=CW*asp,sc=Math.min(2,16000/W);
 cv.width=Math.round(W*sc);cv.height=Math.round(rows*ch*sc);
 ctx.setTransform(sc,0,0,sc,0,0);ctx.fillStyle=bgc;ctx.fillRect(0,0,W,rows*ch);
 ctx.font='14px '+getComputedStyle(document.body).getPropertyValue('--mono');
 ctx.textAlign='center';ctx.textBaseline='middle';
 const lines=[];
 for(let y=0;y<rows;y++){let line='';
  for(let x=0;x<cols;x++){
   const i=(y*cols+x)*4,r=d[i],g=d[i+1],b=d[i+2];
   const l=Math.min(1,Math.max(0,(lum([r,g,b])-.5)*(1+ct)+.5+br));
   let t=darkBg?l:1-l;if(inv)t=1-t;
   const c=set[Math.round(t*(n-1))];line+=c;
   if(c===' ')continue;
   ctx.fillStyle=st.mode==='mono'?mono:st.mode==='single'?rgb(c1):st.mode==='two'?rgb(mix(c1,c2,l)):st.mode==='orig'?`rgb(${r},${g},${b})`:rgb(ramp(PALS[st.pal],l));
   ctx.fillText(c,x*CW+CW/2,y*ch+ch/2);
  }
  lines.push(line.replace(/\s+$/,''));
 }
 out={text:lines.join('\n'),cols,rows,W,H:rows*ch,asp,bg:bgc,fg:mono};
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
['dragenter','dragover'].forEach(t=>$('#screen').addEventListener(t,e=>{e.preventDefault();$('#empty').classList.add('drag')}));
['dragleave','drop'].forEach(t=>$('#screen').addEventListener(t,e=>{e.preventDefault();$('#empty').classList.remove('drag')}));
$('#screen').addEventListener('drop',e=>fromFile(e.dataTransfer.files[0]));
addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])][0];if(f)fromFile(f)});

/* ---------- export ---------- */
const fname=()=>$('#title').value.trim().replace(/[^\w\- ]+/g,'').replace(/\s+/g,'-').toLowerCase()||'ascii-art';
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
async function exp(k){
 if(raf){cancelAnimationFrame(raf);render()}
 if(!out)return flash('Add an image first',1);
 if(k==='copy'){
  try{await navigator.clipboard.writeText(out.text)}
  catch{const t=document.createElement('textarea');t.value=out.text;document.body.append(t);t.select();document.execCommand('copy');t.remove()}
  flash('Copied to clipboard');
 }else if(k==='txt'){dl(new Blob([out.text],{type:'text/plain;charset=utf-8'}),fname()+'.txt');flash('Saved .txt')}
 else cv.toBlob(b=>{dl(b,fname()+'.png');flash('Saved .png')});
}
function menu(o){$('#expMenu').hidden=!o;$('#expBtn').setAttribute('aria-expanded',o)}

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
 st.mode=p.mode;if(p.pal)st.pal=p.pal;if(p.c1)$('#c1').value=p.c1;$('#bg').value=p.bg;$('#rev').checked=false;
 go(true);flash('Preset: '+n);
}
function reset(){
 Object.entries(DEF).forEach(([k,v])=>$('#'+k).value=v);
 $('#inv').checked=false;$('#rev').checked=false;st.ar='auto';go(true);
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const t=e.target.closest('button');
 if(!e.target.closest('.menu'))menu(false);
 if(!t)return;
 const d=t.dataset;
 if(d.mode){st.mode=d.mode;go()}
 else if(d.p){st.pal=d.p;go()}
 else if(d.ar){st.ar=d.ar;go()}
 else if(d.pre)applyPre(d.pre);
 else if(d.bg){$('#bg').value=d.bg;go()}
 else if(d.v){st.view=d.v;view()}
 else if(d.z)zoom(d.z);
 else if(d.x){menu(false);exp(d.x)}
 else if(d.s)openSec(d.s);
});
$('#expBtn').onclick=e=>{e.stopPropagation();menu($('#expMenu').hidden)};
$('#reset').onclick=reset;
$('#closeS').onclick=$('#scrim').onclick=()=>sheet(false);
$('#renderBtn').onclick=()=>go(true);
$('#live').onchange=e=>{live=e.target.checked;$('#renderBtn').hidden=live;if(live)go(true)};
$('#csel').addEventListener('input',e=>{const s=SETS.find(x=>x[0]===e.target.value);if(s)$('#set').value=s[2];go()});
$('#set').addEventListener('input',()=>{syncSelect();go()});
$$('#insp input[type=range],#insp input[type=color],#inv,#rev').forEach(e=>e.addEventListener('input',()=>go()));
$('#empty').addEventListener('keydown',e=>{if(e.key==='Enter')pick()});
document.addEventListener('keydown',e=>{
 const m=e.ctrlKey||e.metaKey,ed=e.target.matches('input[type=text],input[type=color],select');
 if(e.key==='Escape'){menu(false);sheet(false)}
 else if(m&&e.key.toLowerCase()==='o'){e.preventDefault();pick()}
 else if(m&&e.key.toLowerCase()==='c'&&!ed&&!getSelection().toString()&&out){e.preventDefault();exp('copy')}
 else if(!m&&!ed){if(e.key==='+'||e.key==='=')zoom('in');else if(e.key==='-')zoom('out');else if(e.key==='0')zoom('fit')}
});

syncSelect();sync();ready();
