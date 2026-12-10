const $=id=>document.getElementById(id),G='01<>/#%&*+=?{}',RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* hero particles */
const cv=$('c'),cx=cv.getContext('2d'),COL=['#cfe9ff','#b8dcff','#e6e2d0','#ffd9a0','#ffc46b','#ffad45'];
let W,H,P=[],GR=[],mx=-999,my=-999,sz=2,D=Math.min(devicePixelRatio||1,2),tt;
async function build(){
  try{await document.fonts.load('120px "Archivo Black"')}catch(e){}
  const r=cv.parentElement.getBoundingClientRect();W=r.width;H=r.height;
  cv.width=W*D;cv.height=H*D;cv.style.width=W+'px';cv.style.height=H+'px';cx.setTransform(D,0,0,D,0,0);
  const o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d'),fs=Math.min(W*(W<600?.18:.2),H*.19);
  g.font=fs+'px "Archivo Black",Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
  g.fillText('VISHWA',W/2,H*.56);g.fillText('TEJA',W/2,H*.56+fs*.95);
  const s=W>900?6:4,d=g.getImageData(0,0,W,H).data,T=[];sz=W>900?2.4:1.9;
  for(let y=0;y<H;y+=s)for(let x=0;x<W;x+=s)if(d[((y|0)*(W|0)+(x|0))*4+3]>128)T.push([x,y]);
  const old=P;P=T.map((t,i)=>{const p=old[i]||{x:Math.random()*W,y:Math.random()*H,vx:0,vy:0};p.tx=t[0];p.ty=t[1];p.b=Math.min(5,Math.floor(t[0]/W*6));if(RM){p.x=p.tx;p.y=p.ty}return p});
  GR=COL.map((_,b)=>P.filter(p=>p.b===b));
}
function tick(now){
  cx.globalCompositeOperation='source-over';cx.fillStyle='rgba(5,6,10,.28)';cx.clearRect(0,0,W,H);
  cx.globalCompositeOperation='lighter';const t=now/1000;
  for(const p of P){const dx=p.x-mx,dy=p.y-my,dd=Math.hypot(dx,dy);
    if(dd<110&&dd>0){const f=(110-dd)/110*5;p.vx+=dx/dd*f;p.vy+=dy/dd*f}
    p.vx=(p.vx+(p.tx-p.x)*.04)*.87;p.vy=(p.vy+(p.ty-p.y)*.04)*.87;p.x+=p.vx;p.y+=p.vy}
  GR.forEach((a,b)=>{cx.fillStyle=COL[b];for(const p of a)cx.fillRect(p.x+Math.sin(t*2+p.tx)*.4,p.y,sz,sz)});
  const f=Math.floor(now/41.67),pd=n=>String(n).padStart(2,'0');
  $('tc').textContent='00:'+pd(Math.floor(f/1440)%60)+':'+pd(Math.floor(f/24)%60)+':'+pd(f%24);
  requestAnimationFrame(tick);
}
build().then(()=>requestAnimationFrame(tick));
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(build,250)});
const hero=$('hero'),setP=(x,y)=>{const r=cv.getBoundingClientRect();mx=x-r.left;my=y-r.top};
hero.addEventListener('mousemove',e=>setP(e.clientX,e.clientY));hero.addEventListener('mouseleave',()=>{mx=my=-999});
['touchstart','touchmove'].forEach(n=>hero.addEventListener(n,e=>{setP(e.touches[0].clientX,e.touches[0].clientY);clearTimeout(tt)},{passive:true}));
hero.addEventListener('touchend',()=>{tt=setTimeout(()=>{mx=my=-999},500)});
hero.addEventListener('click',()=>P.forEach(p=>{p.vx+=(Math.random()-.5)*50;p.vy+=(Math.random()-.5)*50}));
addEventListener('mousemove',e=>{$('rg').style.left=e.clientX+'px';$('rg').style.top=e.clientY+'px';$('sp').style.setProperty('--mx',e.clientX+'px');$('sp').style.setProperty('--my',e.clientY+'px')});
/* marquee */
const row=['ZENVEGO','NAGAR 360','PROJECT-SHIELD','VISAS','ECG MACHINE'].map(t=>'<span>'+t+'</span><span>✺</span>').join('');$('m').innerHTML=row+row+row+row;
/* generated visuals */
$('v1').innerHTML=['LOW','MEDIUM','HIGH','CRITICAL'].map((l,i)=>'<div><i style="height:'+(25+i*22)+'%;animation-delay:'+i+'s"></i>'+l+'</div>').join('');
$('v2').innerHTML=Array.from({length:30},(_,i)=>'<i style="animation-delay:-'+((i*137%100)/50)+'s;animation-duration:'+(.7+(i*53%60)/50)+'s"></i>').join('');
/* scramble + reveal */
function scr(el){const t=el.dataset.t||(el.dataset.t=el.lastChild.textContent),n=el.lastChild;let k=0;const iv=setInterval(()=>{n.textContent=[...t].map((c,i)=>c===' '?' ':i<k?c:G[Math.random()*G.length|0]).join('');k+=.8;if(k>=t.length){n.textContent=t;clearInterval(iv)}},28)}
function rev(){document.querySelectorAll('.rv:not(.in),[data-s]:not(.in)').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.9){el.classList.add('in');if(el.dataset.s!==undefined&&!RM)scr(el)}})}setInterval(rev,400);
rev();
/* scroll: progress + parallax */
const pxs=[...document.querySelectorAll('.px')];let tk=false;
function sc(){tk=false;const h=document.documentElement;$('pg').style.width=scrollY/(h.scrollHeight-innerHeight)*100+'%';
  if(!RM)pxs.forEach(p=>{const r=p.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;p.style.transform='translate3d(0,'+(((r.top+r.height/2)/innerHeight-.5)*-50)+'px,0)'})}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
const MA='baddamvishwa445@gmail.com',AU={r:{s:'Hiring',p:['Stack: Python · Java · AI/ML · IoT · Web · Git &amp; GitHub.','Built end to end: an ECG machine with its own report software, an industrial risk AI, a voice-controlled pendrive assistant and a multi-app marketplace platform.','Hackathons, leadership and public speaking alongside the code.'],c:[['VIEW CODE','#gh'],['EMAIL FOR HIRING','m']]},i:{s:'Investment conversation',p:['ZENVEGO: a hyperlocal marketplace that brings fresh produce from home growers, small farmers and terrace gardeners to nearby customers.','Asset-light model: a middle app with no stock of its own, where sellers set their own price.','One platform, four apps (customer, seller, delivery, admin) on a shared backend, with a voice assistant planned in Telugu, Tamil, Hindi and English.'],c:[['SEE ZENVEGO','#work'],['START A CONVERSATION','m']]},e:{s:'Event invitation',p:['Founder who pitches, demos and speaks: public speaking is a core skill.','Projects worth putting on a stage: VISAS, the ECG machine and ZENVEGO.','Active in hackathons and innovation events.'],c:[['SEE THE REEL','#work'],['INVITE ME','m']]},s:{s:'Student collaboration',p:['Learning in public: Python, Java, full-stack, AI/ML and IoT.','Open to project collaboration and hackathon teams.','Advisor at Tech2adavance.'],c:[['CONNECT ON LINKEDIN','https://www.linkedin.com/in/baddam-vishwa-teja-reddy-1918b9385/'],['EMAIL ME','m']]}};
function pane(k){const a=AU[k],p=$('pane');p.innerHTML=a.p.map((t,i)=>'<p><i>0'+(i+1)+'</i><span>'+t+'</span></p>').join('')+a.c.map(([l,h])=>{const m=h==='m',u=m?'mailto:'+MA+'?subject='+encodeURIComponent(a.s):h;return '<a class="btn" href="'+u+'"'+(h[0]==='h'?' target="_blank" rel="noopener"':'')+'>'+l+'</a>'}).join('');p.classList.remove('sw');void p.offsetWidth;p.classList.add('sw')}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x===b));pane(b.dataset.k)});pane('r');
if(window.QRCode)[['q1','https://github.com/vishwa-2008/'],['q2','https://www.linkedin.com/in/baddam-vishwa-teja-reddy-1918b9385/']].forEach(([id,t])=>new QRCode($(id),{text:t,width:88,height:88,colorDark:'#05060a',colorLight:'#e9eef5'}));
/* extras: reuse the embedded images */
const S=[...document.querySelectorAll('img')].map(i=>i.src);S.forEach((s,i)=>document.documentElement.style.setProperty('--s'+i,'url('+s+')'));
const F=[[0,'cover','58% 20%'],[1,'cover','50% 20%'],[0,'320%','60% 18%'],[2,'cover','50% 50%'],[1,'300%','50% 22%'],[3,'cover','50% 50%'],[0,'220%','70% 75%'],[4,'cover','50% 30%']];
$('fs').innerHTML=[...F,...F].map((f,i)=>'<div class="fr" style="background-image:var(--s'+f[0]+');background-size:'+f[1]+';background-position:'+f[2]+'"><span>A'+(i%8+1)+' ▸ '+String(i%8*3+4).padStart(2,'0')+'</span></div>').join('');
const N=[['ZENVEGO','MARKET',200,60],['NAGAR 360','CITY',333,157],['SHIELD','INDUSTRY',282,313],['VISAS','PORTABLE AI',118,313],['ECG','BODY',67,157]];
$('map').innerHTML='<svg viewBox="0 0 400 380" role="img" aria-label="System map: five projects connected to one core">'+N.map(([n,s,x,y],i)=>{const p='M200 200L'+x+' '+y,ty=y<100?y-24:y+24;return '<path d="'+p+'" stroke="#9fd8ff" stroke-width="1" stroke-dasharray="3 5" fill="none" opacity=".55"><animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1s" repeatCount="indefinite"/></path><circle r="3.5" fill="#ffb347"><animateMotion dur="'+(2+i*.4)+'s" repeatCount="indefinite" path="'+p+'"/></circle><circle cx="'+x+'" cy="'+y+'" r="9" fill="#05060a" stroke="#ffb347" stroke-width="1.5"/><text x="'+x+'" y="'+ty+'" text-anchor="middle" font-size="10" fill="#e9eef5" font-family="JetBrains Mono,monospace" letter-spacing="1">'+n+'<tspan x="'+x+'" dy="11" font-size="7.5" fill="#7b8494">'+s+'</tspan></text>'}).join('')+'<circle cx="200" cy="200" r="30" fill="#05060a" stroke="#9fd8ff"/><circle cx="200" cy="200" r="38" fill="none" stroke="#ffb347" stroke-dasharray="6 6"><animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="12s" repeatCount="indefinite"/></circle><text x="200" y="204" text-anchor="middle" font-size="12" fill="#e9eef5" font-family="Archivo Black,sans-serif">VTR</text></svg>';
const bd=$('bd');if(matchMedia('(hover:hover)').matches){bd.addEventListener('mousemove',e=>{const r=bd.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;bd.style.transform='perspective(700px) rotateY('+x*24+'deg) rotateX('+-y*24+'deg)'});bd.addEventListener('mouseleave',()=>{bd.style.transform='perspective(700px)'})}
const dk=[...document.querySelectorAll('.dock a')],dsec=dk.map(a=>document.querySelector(a.getAttribute('href')));
addEventListener('scroll',()=>{let k=-1;dsec.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.5)k=i});dk.forEach((a,i)=>a.classList.toggle('on',i===k))},{passive:true});
/* tilt (pointer devices) */
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.card').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+x*6+'deg) rotateX('+-y*6+'deg)'});
  c.addEventListener('mouseleave',()=>{c.style.transform=''})});
