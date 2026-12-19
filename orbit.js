(()=>{
const c=document.querySelector('#globe'),g=c.getContext('2d'),m=matchMedia('(prefers-reduced-motion: reduce)'),pi=Math.PI,ta=pi*2,{sin,cos}=Math;
let w,h,R,seed=42,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),dx=0,dy=0,a=0,b=0,t=0,last=0;
const stars=Array.from({length:330},()=>[rand(),rand(),rand()]);
const nodes=Array.from({length:46},()=>[rand()*ta,rand()*2-1,rand()]);
const circle=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,ta);g.fill()};
const bright=(x,y,r,col)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'#306aff00');g.fillStyle=gr;circle(x,y,r)};
function resize(){w=c.clientWidth;h=c.clientHeight;const d=Math.min(devicePixelRatio,2);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);R=Math.min(w*.317,h*.377);draw()}
function draw(){
g.clearRect(0,0,w,h);g.save();g.translate(w*.52,h*.5);
for(let [x,y,z] of stars){g.fillStyle='rgba(153,193,255,'+z*.75+')';circle((x-.5)*w*.96,(y-.5)*h*.93,z*.85+.18)}
g.rotate(-.36+b*.12);g.scale(R,R);bright(0,0,1.43,'#143de5ac');
function rings(front){
 for(let j=0;j<3;j++){
 let rx=1.36+j*.09,ry=.34+j*.085,z=t*(.72+j*.15)+j*2+.57;
 g.save();g.rotate(j*.105-.085);g.beginPath();g.ellipse(0,0,rx,ry,0,front?0:pi,front?pi:ta);
 g.strokeStyle=['#a1ceff96','#6ba5ff72','#76b2ff59'][j];g.lineWidth=.004;g.stroke();
 if((sin(z)>0)===front){let x=rx*cos(z),y=ry*sin(z);bright(x,y,.115,'#468fff');g.fillStyle='white';circle(x,y,.018)}g.restore()
 }}
rings(false);
let gr=g.createRadialGradient(-.26,-.32,.19,0,0,1);gr.addColorStop(0,'#0c1a47');gr.addColorStop(.75,'#071334');gr.addColorStop(.94,'#102d7a');gr.addColorStop(1,'#315eff');g.fillStyle=gr;circle(0,0,1);
g.save();g.rotate(.75+a*.38);g.globalCompositeOperation='lighter';
const ang=t*.32+a,tilt=.34+b*.4,C=cos(tilt),S=sin(tilt);
function point(l,v){let r=Math.sqrt(1-v*v),z=r*sin(l+ang);return [r*cos(l+ang),C*v-S*z,S*v+C*z]}
for(let k=1;k<82;k++){
 let v=sin((k/82-.5)*pi),u=Math.sqrt(1-v*v),n=Math.floor(184*u+10);
 for(let i=0;i<n;i++){
 let l=i*ta/n,[x,y,z]=point(l,v);
 if(z<-.03)continue;
 let wave=sin(v*10+3.1*cos(l*3+v*2)+1.2*sin(5*l-v*6));
 let e=wave*.5+.5,rr=(.0028+.0037*e)*(.78+u*.3);
 g.fillStyle=e>.86?'#84cfff':e>.55?'#4487f4':'#244788';g.fillRect(x-rr,y-rr,rr*2,rr*2)
 }}
let points=nodes.map(([l,v])=>point(l,v));for(let i=0;i<points.length;i++){
 let [x,y,z]=points[i];if(z<0)continue;
 for(let j=0;j<i;j++){let [p,q,f]=points[j];if(f<0||Math.hypot(p-x,q-y,z-f)>.7)continue;g.strokeStyle='#6fb8ff52';g.lineWidth=.0028;g.beginPath();g.moveTo(x,y);g.lineTo(p,q);g.stroke()}
 bright(x,y,.064,'#438eff');g.fillStyle='#cdf6ff';circle(x,y,.007+nodes[i][2]*.008)}
g.restore();g.strokeStyle='#8cc6ff';g.lineWidth=.005;g.beginPath();g.arc(0,0,1,0,ta);g.stroke();rings(true);g.restore()
}
c.onpointermove=e=>{if(!m.matches){dx=e.offsetX/w-.5;dy=e.offsetY/h-.5}};c.onpointerleave=()=>dx=dy=0;
function frame(now){if(now-last>34&&innerHeight>c.getBoundingClientRect().top&&c.getBoundingClientRect().bottom>0&&!m.matches){t+=Math.min(.06,(now-last)/1000);last=now;a+=(dx-a)*.09;b+=(dy-b)*.09;draw()}requestAnimationFrame(frame)}
new ResizeObserver(resize).observe(c);resize();requestAnimationFrame(frame)})();
