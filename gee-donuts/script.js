gsap.registerPlugin(Draggable);
const $=s=>document.querySelector(s), rp=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
// [nama, harga, glaze, topping, warna topping, keterangan]
const M=[
['Gee Original Glaze',15000,'#f3bd68','shine','#fff','Glaze klasik mengkilap'],
['Strawberry Crush',18000,'#ff7bac','sprinkle','#fff','Stroberi + sprinkles'],
['Choco Bomb',18000,'#5a2f22','balls','#b9793f','Cokelat + choco pearls'],
['Matcha Cloud',20000,'#9cbf5f','drizzle','#fffbe8','Matcha + susu putih'],
['Tiramisu Dream',22000,'#e8cfa8','dust','#6b3f28','Krim kopi + bubuk kakao'],
['Biscoff Caramel',22000,'#c9823c','crumb','#7d4318','Karamel + remah biskuit'],
['Blueberry Cheesecake',20000,'#fff0c9','berry','#4b4aa8','Keju + blueberry'],
['Salted Caramel Pop',19000,'#e29a2d','pop','#fff6d0','Karamel asin + popcorn']];

// Foto asli (opsional): isi 8 alamat gambar PNG transparan sesuai urutan menu
const FOTO=[];
M.push(['Red Velvet Crunch',21000,'','','','Red velvet + susu putih']);M.push(['Oreo Cookies Cream',20000,'','','','Krim putih + remah oreo']);M.push(['Almond Cheese',23000,'','','','Keju + irisan almond']);M.push(['Choco Peanut',19000,'','','','Cokelat + kacang cincang']);M.push(['Rainbow Sprinkle',17000,'','','','Vanila + meses warna']);M.push(['Taro Dream',20000,'','','','Taro + drizzle putih']);M.push(['Lemon Zest',19000,'','','','Lemon segar + parutan kulit']);M.push(['Cotton Candy',21000,'','','','Glaze biru + mutiara gula']);
let seed=1;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const hash=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5;return n-Math.floor(n)};
function noise(x,y){const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g);return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v}
const GL=[[235,170,70],[240,105,150],[70,36,22],[132,165,70],[214,178,132],[190,112,42],[150,105,180],[205,125,30],[150,22,40],[238,230,214],[240,214,140],[78,40,22],[242,236,228],[170,132,200],[245,208,70],[140,200,232]];
const cache=[];
function render3d(i){
 const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d'),im=x.createImageData(240,240);seed=i*97+11;
 for(let py=0;py<240;py++)for(let px=0;px<240;px++){
  const dx=px-120,dy=py-120,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx),u=(r-70+noise(a*3,i)*3)/43;
  if(Math.abs(u)>=1)continue;
  const h=Math.sqrt(1-u*u),g=noise(px/5,py/5)-.5,f=noise(px/2,py/2)-.5;
  const w=Math.sin(a*7+i)*.07+(noise(a*5+9,i)-.5)*.22, gl=u<.66+w&&u>-.74-w;
  let nx=u*dx/r+(gl?g*.12:g*.45),ny=u*dy/r+(gl?g*.12:f*.45),nz=h;const l=Math.hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l;
  const dif=Math.max(0,-.45*nx-.6*ny+.66*nz), sp=Math.max(0,-.25*nx-.33*ny+.91*nz);
  let col=gl?GL[i]:(u>.73&&u<.9?[232,182,112]:[186,112,45]);
  if(gl&&i==0)col=[222+g*60,146+g*60,55+g*30];
  const k=.42+.72*dif+(gl?f*.04:f*.3), spec=gl?Math.pow(sp,45)*(i==3||i==4?90:210)+Math.pow(sp,8)*25:Math.pow(sp,12)*30, p=(py*240+px)*4;
  for(let n=0;n<3;n++)im.data[p+n]=col[n]*k+spec;
  im.data[p+3]=Math.min(1,(1-Math.abs(u))*43)*255;
 }
 x.putImageData(im,0,0);
 const at=()=>{const a=rnd()*6.283,r=48+rnd()*44;return[120+r*Math.cos(a),120+r*Math.sin(a)]};
 const shadow=()=>{x.shadowColor='#1a080399';x.shadowBlur=4;x.shadowOffsetX=2;x.shadowOffsetY=3};
 const ball=(px,py,r,a,b)=>{const g=x.createRadialGradient(px-r*.4,py-r*.4,r*.1,px,py,r);g.addColorStop(0,a);g.addColorStop(1,b);shadow();x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
 const chunk=(n,r,cols)=>{for(let k=0;k<n;k++){const[px,py]=at();shadow();x.fillStyle=cols[k%cols.length];x.beginPath();for(let j=0;j<6;j++){const q=r*(.6+rnd()*.7);x.lineTo(px+q*Math.cos(j),py+q*Math.sin(j))}x.fill()}};
 const drizzle=(col,w)=>{x.lineCap=x.lineJoin='round';const path=o=>{x.beginPath();for(let k=0;k<13;k++)x.quadraticCurveTo(30+k*15-7,120+(k%2?-1:1)*40-o,30+k*15,120+(k%2?1:-1)*(62-Math.abs(k-6)*5)-o);x.stroke()};x.save();x.beginPath();x.arc(120,120,104,0,7);x.arc(120,120,37,0,7,true);x.clip();shadow();x.strokeStyle=col;x.lineWidth=w;path(0);x.shadowColor='transparent';x.strokeStyle='#ffffff66';x.lineWidth=w/4;path(1.5);x.restore()};
 const line=(n,col,w,len)=>{x.lineCap='round';for(let k=0;k<n;k++){const[px,py]=at(),a=rnd()*3.14,ex=px+Math.cos(a)*len,ey=py+Math.sin(a)*len;shadow();x.strokeStyle=col[k%col.length];x.lineWidth=w;x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke()}};
 if(i==1){for(let k=0;k<13;k++){const[px,py]=at();ball(px,py,7+rnd()*4,'#ff6b6b','#a80f25');x.shadowColor='transparent';x.fillStyle='#ffd9a0';for(let j=0;j<4;j++)x.fillRect(px-5+rnd()*9,py-5+rnd()*9,1.5,2)}}
 if(i==2)line(150,['#2a120b','#4c2416','#754026'],3.4,8);
 if(i==3||i==4){if(i==4)drizzle('#fff0d5',8);for(let k=0;k<900;k++){const[px,py]=at();x.fillStyle=i==3?['#4f7027','#7c9c3c','#b9cf73'][k%3]:['#4a2413','#7a4424'][k%2];x.fillRect(px,py,1+rnd()*2,1+rnd()*2)}}
 if(i==5){drizzle('#8f480c',7);chunk(70,5,['#b66a28','#d99a50','#8a4a18'])}
 if(i==6){chunk(45,4,['#f4ddae','#e3bd7c']);for(let k=0;k<12;k++){const[px,py]=at();ball(px,py,8+rnd()*3,'#8d92c9','#1d1b45');ball(px,py,2,'#1d1b45','#0d0c22')}}
 if(i==7){drizzle('#7a3705',5);for(let k=0;k<13;k++){const[px,py]=at();for(let j=0;j<4;j++)ball(px+rnd()*12-6,py+rnd()*12-6,5+rnd()*3,'#fff6d8','#c98a2b')}}
 if(i==8){chunk(150,3.5,['#a30f2a','#7d0a1f','#c92b42']);drizzle('#fff6e8',5)}
 if(i==9){chunk(50,7,['#1c1310','#2e211c','#120c0a']);chunk(20,2.5,['#fff'])}
 if(i==10)for(let k=0;k<45;k++){const[px,py]=at();shadow();x.fillStyle=k%3?'#f6dfae':'#d9a866';x.beginPath();x.ellipse(px,py,9,4.5,rnd()*3,0,7);x.fill()}
 if(i==11){chunk(90,4.5,['#e0b06a','#c58a45','#f0cd8c']);drizzle('#fff0d5',4)}
 if(i==12)line(110,['#ff4f7b','#ffd23f','#35b6e8','#59c36a','#a96bd6'],4,7);
 if(i==13)drizzle('#fbf4ff',6);
 if(i==14){drizzle('#fffdf0',6);line(70,['#e59b00','#9bbb22'],1.8,5)}
 if(i==15){drizzle('#ff8fbd',5);for(let k=0;k<28;k++){const[px,py]=at();ball(px,py,3.5,'#ffffff',k%2?'#d9a3bd':'#b9b9c9')}}
 return c;
}
const art=i=>cache[i]||(cache[i]=render3d(i));
const src=i=>FOTO[i]||(src[i]||(src[i]=art(i).toDataURL()));
const donut=i=>`<img src="${src(i)}" alt="${M[i][0]}" draggable="false">`;

let ac;
function plop(){try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(90,t+.14);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)}catch(e){}}

let size=3, box=[], tween, timer;
const show=id=>{if(timer)timer.kill();document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id==id));gsap.from('#'+id,{y:25,opacity:0,duration:.4});scrollTo(0,0)};
const toast=m=>{$('#toast').textContent=m;gsap.killTweensOf('#toast');gsap.fromTo('#toast',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.3,ease:'back.out(3)'});gsap.to('#toast',{opacity:0,delay:1.8})};
const cols=n=>`repeat(${n==4?2:3},1fr)`;
const sum=()=>box.reduce((a,i)=>a+(i==null?0:M[i][1]),0);
const filled=()=>box.filter(i=>i!=null);

function add(i,at){
 if(filled().length>=size){toast('Box sudah penuh!');gsap.fromTo('#box',{x:-10},{x:0,duration:.5,ease:'elastic.out(1,.2)'});return}
 if(at==null||box[at]!=null)at=box.indexOf(null);
 box[at]=i;render(at);plop();
}
function remove(at){box[at]=null;render();toast('Donat dikembalikan ke etalase')}

// drag memakai “bayangan” donat yang mengikuti jari/kursor
function drag(el,i,onTap,onDrop){
 const g=$('#ghost');
 const move=d=>gsap.set(g,{x:d.pointerX-scrollX-55,y:d.pointerY-scrollY-55});
 return Draggable.create(document.createElement('div'),{trigger:el,type:'x,y',minimumMovement:6,
  onDragStart(){g.innerHTML=donut(i);g.style.display='block';move(this);gsap.fromTo(g,{scale:.8,rotation:0},{scale:1.15,rotation:8,duration:.2})},
  onDrag(){move(this)},
  onDragEnd(){g.style.display='none';const e=this.pointerEvent,p=e.changedTouches?e.changedTouches[0]:e,hit=document.elementFromPoint(p.clientX,p.clientY);onDrop(hit)},
  onClick:onTap})[0];
}

let slotDrags=[];
function render(pop){
 slotDrags.forEach(d=>d.kill());slotDrags=[];
 const b=$('#box');b.style.gridTemplateColumns=cols(size);b.innerHTML='';
 box.forEach((i,n)=>{
  const s=document.createElement('div');s.className='slot';s.dataset.n=n;b.append(s);
  if(i==null){s.textContent=n+1;return}
  const d=document.createElement('div');d.className='d';d.innerHTML=donut(i);d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','Hapus '+M[i][0]);s.append(d);
  d.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();remove(n)}};
  slotDrags.push(drag(d,i,()=>remove(n),hit=>{
   const t=hit&&hit.closest('#box .slot');
   if(t){const m=+t.dataset.n;[box[n],box[m]]=[box[m],box[n]];render(m)}
   else if(!(hit&&hit.closest('#box')))remove(n);
  }));
  if(n===pop)gsap.from(d,{y:-90,scale:1.3,duration:.6,ease:'bounce.out'});
 });
 const c=filled().length;
 $('#count').textContent=`${c} dari ${size} donat`+(c<size?`, tambah ${size-c} lagi`:', siap dibungkus!');
 $('#pay').disabled=c<size;
 const o={v:+($('#total').dataset.v||0)};
 if(tween)tween.kill();
 tween=gsap.to(o,{v:sum(),duration:.4,onUpdate(){$('#total').dataset.v=o.v;$('#total').textContent=rp(o.v)}});
}

function choose(n){size=n;box=Array(n).fill(null);show('s2');render()}

[[3,'Cemilan sore sendiri'],[4,'Pas buat berdua'],[6,'Pesta kecil bareng teman']].forEach(([n,txt])=>{
 const b=document.createElement('button');b.className='size';
 b.innerHTML=`<div class="mini" style="grid-template-columns:${cols(n)}">${'<i></i>'.repeat(n)}</div><b>Box isi ${n}</b><span>${txt}</span>`;
 b.onclick=()=>choose(n);$('#sizes').append(b);
});

M.forEach((m,i)=>{
 const e=document.createElement('div');e.className='item';
 e.innerHTML=`<div class="d">${donut(i)}</div><strong>${m[0]}</strong><small>${m[5]}</small><span class="price">${rp(m[1])}</span><br><button>Tambah</button>`;
 $('#shelf').append(e);
 e.querySelector('button').onclick=()=>add(i);
 drag(e.querySelector('.d'),i,()=>add(i),hit=>{if(hit&&hit.closest('#box')){const s=hit.closest('.slot');add(i,s?+s.dataset.n:null)}});
});

$('#prev').onclick=()=>$('#shelf').scrollLeft-=300;
$('#next').onclick=()=>$('#shelf').scrollLeft+=300;
$('#reset').onclick=()=>{box=Array(size).fill(null);render()};
document.querySelectorAll('.change').forEach(b=>b.onclick=()=>{box=[];show('s1')});
$('#back').onclick=()=>{show('s2');render()};

$('#pay').onclick=()=>{
 show('s3');$('#counting').hidden=false;$('#done').hidden=true;
 const o={v:0};let run=0;$('#calc').textContent=rp(0);
 timer=gsap.timeline({onComplete:receipt});
 box.forEach(i=>{run+=M[i][1];timer.call(()=>$('#calcName').textContent='+ '+M[i][0]).to(o,{v:run,duration:.45,onUpdate:()=>$('#calc').textContent=rp(o.v)}).fromTo('#calc',{scale:1.1},{scale:1,duration:.15})});
 timer.to({},{duration:.5});
};
// GANTI dengan nomor WhatsApp toko, format 62812xxxxxxx
const WA='628XXXXXXXXXX';
let no='', waktu='';
const pad=(a,b,n=32)=>a+' '.repeat(Math.max(1,n-a.length-b.length))+b;
function lines(){
 const q={};box.forEach(i=>q[i]=(q[i]||0)+1);
 return ['No    : '+no,'Waktu : '+waktu,'Nama  : '+($('#nama').value.trim()||'-'),'--------------------------------',
 ...Object.entries(q).flatMap(([i,n])=>[M[i][0],pad(`  ${n} x ${rp(M[i][1])}`,rp(n*M[i][1]))]),
 '--------------------------------',pad('Box',`isi ${size}`),pad('TOTAL',rp(sum())),'Catatan: '+($('#note').value.trim()||'-')];
}
function paint(){
 const r=$('#receipt');
 r.innerHTML=`<h3>Gee Donut’s</h3><p style="text-align:center">Small donuts. Big happiness.</p><hr><div id="txt" style="white-space:pre-wrap"></div><div class="box" style="grid-template-columns:${cols(size)}">${box.map(i=>`<div class="slot"><div class="d">${donut(i)}</div></div>`).join('')}</div><p style="text-align:center">Terima kasih, Boxed with Love ♥</p>`;
 update();
}
function update(){
 $('#txt').textContent=lines().join('\n');
 $('#wa').href='https://wa.me/'+(/^\d+$/.test(WA)?WA:'')+'?text='+encodeURIComponent('Halo Gee Donut’s, aku mau pesan:\n```\n'+lines().join('\n')+'\n```');
}
function receipt(){
 no='GD-'+String(Math.floor(Math.random()*1e5)).padStart(5,'0');waktu=new Date().toLocaleString('id-ID',{dateStyle:'short',timeStyle:'short'});
 $('#counting').hidden=true;$('#done').hidden=false;paint();plop();
 gsap.fromTo('#receipt',{yPercent:-100},{yPercent:0,duration:2,ease:'steps(24)',clearProps:'transform'});
}
$('#nama').oninput=$('#note').oninput=update;
$('#wa').onclick=e=>{if(!$('#nama').value.trim()){e.preventDefault();toast('Isi nama pemesan dulu ya');$('#nama').focus()}};

const saver=window.claude&&window.claude.use?window.claude.use('downloads'):null;
$('#dl').onclick=async()=>{
 const t=lines().flatMap(l=>l.match(/.{1,32}/g)||['']),c=document.createElement('canvas'),W=640;c.width=W;c.height=220+t.length*30+Math.ceil(size/(size==4?2:3))*170+100;
 const x=c.getContext('2d');x.fillStyle='#fffdf7';x.fillRect(0,0,W,c.height);x.fillStyle='#4A2C2A';x.textAlign='center';
 x.font="900 60px 'Satoshi','Figtree',system-ui,sans-serif";x.fillText('Gee Donut’s',W/2,90);x.font="22px 'Courier Prime',monospace";x.fillText('Small donuts. Big happiness.',W/2,130);
 x.textAlign='left';t.forEach((l,n)=>x.fillText(l,108,190+n*30));
 const k=size==4?2:3,y=210+t.length*30,left=W/2-k*85;
 x.fillStyle='#f4b4ca';x.fillRect(left-12,y-12,k*170+24,Math.ceil(size/k)*170+24);
 for(let n=0;n<size;n++){const img=new Image();img.src=src(box[n]);await img.decode();x.drawImage(img,left+n%k*170,y+Math.floor(n/k)*170,170,170)}
 x.fillStyle='#4A2C2A';x.textAlign='center';x.fillText('Terima kasih, Boxed with Love ♥',W/2,c.height-35);
 const blob=await new Promise(r=>c.toBlob(r)),filename=`struk-${no}.png`;
 try{const d=saver&&await saver;if(d)await d.save({filename,data:blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click()}}catch(e){toast('Struk belum tersimpan, coba lagi')}
};

// tekstur kardus dan suasana toko
(()=>{
 const p=document.createElement('canvas');p.width=p.height=80;const q=p.getContext('2d');
 for(let k=0;k<700;k++){q.fillStyle=k%2?'#ffffff55':'#8a3d5522';q.fillRect(Math.random()*80,Math.random()*80,1.5,1.5)}
 document.documentElement.style.setProperty('--paper',`url(${p.toDataURL()})`);
 })();


(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const move=!calm&&window.Motion, fx=!calm&&window.anime;
const base=render;let wasFull=false;
render=function(pop){
 base(pop);
 const q={};box.forEach(i=>{if(i!=null)q[i]=(q[i]||0)+1});
 $('#cart').innerHTML=Object.entries(q).map(([i,n])=>`<li><span>${n}× ${M[i][0]}</span><span>${rp(n*M[i][1])}</span></li>`).join('')||'<li class="none">Keranjang masih kosong</li>';
 const full=box.every(i=>i!=null);
 if(full&&!wasFull&&fx)burst();
 wasFull=full;
 if(move&&pop!=null)Motion.animate('#s2 .register',{scale:[1.03,1]},{type:'spring',stiffness:400,damping:14});
};
// anime.js: hujan meses saat box penuh
function burst(){
 const r=$('#box').getBoundingClientRect(),bits=[...Array(36)].map((_,k)=>{const d=document.createElement('i');d.className='bit';d.style.cssText=`left:${r.x+r.width/2}px;top:${r.y+r.height/2}px;background:${['#ff7bac','#ffd23f','#6ec6e8','#8fce6a'][k%4]}`;document.body.append(d);return d});
 anime({targets:bits,translateX:()=>anime.random(-200,200),translateY:()=>anime.random(-180,160),rotate:()=>anime.random(-360,360),opacity:[1,0],duration:1100,easing:'easeOutCubic',complete:()=>bits.forEach(b=>b.remove())});
}
// anime.js: donat etalase muncul bergiliran
document.querySelectorAll('.size').forEach(b=>b.addEventListener('click',()=>{wasFull=false;if(fx)anime({targets:'#shelf .d',scale:[0,1],delay:anime.stagger(35),duration:600,easing:'easeOutBack'})}));
// Motion: pegas saat kartu disentuh
if(move){
 Motion.animate('.size',{opacity:[0,1],y:[30,0]},{delay:Motion.stagger(.12),type:'spring',bounce:.4});
 document.querySelectorAll('.item,.size').forEach(el=>{
  const to=v=>Motion.animate(el,{scale:v},{type:'spring',stiffness:350,damping:18});
  el.onpointerenter=()=>to(1.04);el.onpointerleave=()=>to(1);el.onpointerdown=()=>to(.96);el.onpointerup=()=>to(1.04);
 });
}
})();
