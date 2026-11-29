const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const SETS=[
 ['Classic',' .:-=+*#%@'],
 ['Detailed'," .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"],
 ['Blocks',' ░▒▓█'],
 ['0 and 1','01'],
 ['@ # $',' .$#@'],
 ['Dots',' ·•●'],
 ['Letters',' .oxOX&@']
];
const PALS={
 Aurora:['#4f46e5','#22d3ee','#a7f3d0','#fefce8'],
 Sunset:['#7c3aed','#f43f5e','#fb923c','#fde68a'],
 Matrix:['#15803d','#22c55e','#86efac','#f0fdf4'],
 Amber:['#92400e','#d97706','#fbbf24','#fffbeb'],
 Ice:['#1d4ed8','#38bdf8','#bae6fd','#ffffff']
};
let img=null,mode='grad',pal='Aurora',raf=0,text='';
const cv=$('#cv'),ctx=cv.getContext('2d'),off=document.createElement('canvas'),octx=off.getContext('2d',{willReadFrequently:true});
octx.imageSmoothingQuality='high';

const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=c=>(0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgb=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
function ramp(stops,t){const s=stops.map(hex),x=t*(s.length-1),i=Math.min(s.length-2,x|0);return mix(s[i],s[i+1],x-i)}

// UI building
SETS.forEach(([n,v],i)=>{const b=document.createElement('button');b.className='chip';b.textContent=n;b.dataset.v=v;b.onclick=()=>{$('#set').value=v;go()};$('#presets').append(b)});
Object.entries(PALS).forEach(([n,s])=>{const b=document.createElement('button');b.className='pal';b.title=n;b.setAttribute('aria-label',n+' palette');b.style.background=`linear-gradient(90deg,${s.join(',')})`;b.onclick=()=>{pal=n;go()};b.dataset.p=n;$('#pals').append(b)});
$$('#modes .chip').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;go()});
$$('[data-bg]').forEach(b=>b.onclick=()=>{$('#bg').value=b.dataset.bg;go()});
$$('input[type=range],input[type=color],#set,#inv').forEach(e=>e.addEventListener('input',go));

function go(){if(!raf)raf=requestAnimationFrame(render)}
function sync(){
 [['cols',''],['asp',''],['br',''],['ct','']].forEach(([id])=>$('#'+id+'O').textContent=$('#'+id).value);
 $$('#presets .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===$('#set').value));
 $$('#modes .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
 $$('#pals .pal').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===pal));
 $$('[data-for]').forEach(r=>r.hidden=!r.dataset.for.split(' ').includes(mode));
}

function render(){
 raf=0;sync();
 const bgc=$('#bg').value;$('#screen').style.background=bgc;
 $('#empty').style.color=lum(hex(bgc))<.5?'#b9c3d6':'#445';
 if(!img)return;
 const cols=+$('#cols').value,asp=+$('#asp').value,br=+$('#br').value/100,ct=+$('#ct').value/100,inv=$('#inv').checked;
 const set=Array.from($('#set').value||' .:-=+*#%@'),n=set.length;
 const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
 const rows=Math.max(1,Math.round(cols*ih/iw/asp));
 off.width=cols;off.height=rows;octx.fillStyle=bgc;octx.fillRect(0,0,cols,rows);octx.drawImage(img,0,0,cols,rows);
 const d=octx.getImageData(0,0,cols,rows).data;
 const darkBg=lum(hex(bgc))<.5,c1=hex($('#c1').value),c2=hex($('#c2').value);
 const fs=14,cw=fs*0.6,ch=cw*asp,sc=Math.min(2,16000/(cols*cw));
 cv.width=Math.round(cols*cw*sc);cv.height=Math.round(rows*ch*sc);cv.style.width=Math.round(cols*cw)+'px';
 ctx.setTransform(sc,0,0,sc,0,0);ctx.fillStyle=bgc;ctx.fillRect(0,0,cols*cw,rows*ch);
 ctx.font=fs+'px ui-monospace,Menlo,Consolas,monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 const lines=[];
 for(let y=0;y<rows;y++){let line='';
  for(let x=0;x<cols;x++){
   const i=(y*cols+x)*4,r=d[i],g=d[i+1],b=d[i+2];
   let l=lum([r,g,b]);l=Math.min(1,Math.max(0,(l-.5)*(1+ct)+.5+br));
   let t=darkBg?l:1-l;if(inv)t=1-t;
   const c=set[Math.round(t*(n-1))];line+=c;
   if(c===' ')continue;
   ctx.fillStyle=mode==='mono'?rgb(c1):mode==='orig'?`rgb(${r},${g},${b})`:mode==='two'?rgb(mix(c1,c2,l)):rgb(ramp(PALS[pal],l));
   ctx.fillText(c,x*cw+cw/2,y*ch+ch/2);
  }
  lines.push(line.replace(/\s+$/,''));
 }
 text=lines.join('\n');
}

// loading images
function use(el){img=el;$('#empty').hidden=true;go()}
function fromFile(f){if(!f||!f.type.startsWith('image/'))return say('Choose an image file');const i=new Image();i.onload=()=>use(i);i.src=URL.createObjectURL(f)}
$('#file').onchange=e=>fromFile(e.target.files[0]);
const em=$('#empty');
em.onclick=()=>$('#file').click();em.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#file').click()}};
['dragenter','dragover'].forEach(t=>$('#screen').addEventListener(t,e=>{e.preventDefault();em.classList.add('drag')}));
['dragleave','drop'].forEach(t=>$('#screen').addEventListener(t,e=>{e.preventDefault();em.classList.remove('drag')}));
$('#screen').addEventListener('drop',e=>fromFile(e.dataTransfer.files[0]));
addEventListener('paste',e=>{const f=[...e.clipboardData.files][0];if(f)fromFile(f)});
$('#sample').onclick=()=>{
 const c=document.createElement('canvas');c.width=c.height=480;const x=c.getContext('2d');
 let g=x.createLinearGradient(0,0,480,480);g.addColorStop(0,'#111');g.addColorStop(1,'#777');x.fillStyle=g;x.fillRect(0,0,480,480);
 g=x.createRadialGradient(190,170,10,240,240,170);g.addColorStop(0,'#fff');g.addColorStop(.6,'#888');g.addColorStop(1,'#222');
 x.fillStyle=g;x.beginPath();x.arc(240,240,170,0,7);x.fill();
 x.fillStyle='#000';x.font='bold 150px Georgia,serif';x.textAlign='center';x.fillText('Aa',240,290);
 use(c);
};

// output
let t0=0;function say(m){$('#msg').textContent=m;clearTimeout(t0);t0=setTimeout(()=>$('#msg').textContent='',2500)}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const need=()=>img?true:(say('Add a photo first'),false);
$('#copy').onclick=async()=>{if(!need())return;try{await navigator.clipboard.writeText(text)}catch{const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();document.execCommand('copy');t.remove()}say('Copied to clipboard')};
$('#txt').onclick=()=>{if(need()){save(new Blob([text],{type:'text/plain'}),'ascii-art.txt');say('Saved')}};
$('#png').onclick=()=>{if(need())cv.toBlob(b=>{save(b,'ascii-art.png');say('Saved')})};
render();
