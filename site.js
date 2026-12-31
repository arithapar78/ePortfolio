{
document.documentElement.classList.add('js');
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];

/* Landing: throw the ball, or press Shoot */
const cv=$('#hoop');
if(cv){
  const g=cv.getContext('2d'),grab=$('#grab'),out=$('#made'),G=1900,OR='#f57a1f',INK='#1d1512';
  let W,H,R,hx,hy,rw,b,raf=0,last=0,made=0,net=0,held=false,sure=false,scored=false,trail=[];
  const home=()=>{b={x:W>1000?W*.58:W>700?W*.42:W*.2,y:H-R,vx:0,vy:0,a:.5};sure=scored=false};
  const place=()=>{grab.style.cssText=`left:${b.x-R-6}px;top:${b.y-R-6}px;width:${2*R+12}px;height:${2*R+12}px`};
  const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=r.width*d;cv.height=r.height*d;g.setTransform(d,0,0,d,0,0);W=r.width;H=r.height;
    const big=W>700;R=big?Math.min(58,H*.105):30;rw=R*1.5;hx=big?W-rw-Math.max(70,W*.075):W-rw-44;hy=big?H*.42:H*.56;home()};
  const line=(...p)=>{g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke()};
  const draw=()=>{
    g.clearRect(0,0,W,H);g.lineCap='round';g.lineJoin='round';
    const bx=hx+rw+12,bh=R*3.1;
    g.strokeStyle=INK;g.lineWidth=8;line([bx+6,hy-R*.6],[W+10,hy-R*.6]);
    g.fillStyle='#fff';g.lineWidth=5;g.fillRect(bx,hy-bh+R*.5,12,bh);g.strokeRect(bx,hy-bh+R*.5,12,bh);
    g.lineWidth=2.5;const nh=R*1.7+net*R*.5,t=.62-net*.1;
    for(let k=0;k<=5;k++){const u=-1+k*.4;g.beginPath();g.moveTo(hx+u*rw,hy);g.quadraticCurveTo(hx+u*rw*.8,hy+nh*.5,hx+Math.max(-1,Math.min(1,u+.2))*rw*t,hy+nh);g.moveTo(hx+u*rw,hy);g.quadraticCurveTo(hx+u*rw*.8,hy+nh*.5,hx+Math.max(-1,Math.min(1,u-.2))*rw*t,hy+nh);g.stroke()}
    g.fillStyle='rgba(29,21,18,.14)';g.beginPath();g.ellipse(b.x,H-3,R*Math.max(.3,1-(H-b.y)/H),5,0,0,7);g.fill();
    g.save();g.translate(b.x,b.y);g.rotate(b.a);g.fillStyle=OR;g.strokeStyle=INK;g.lineWidth=Math.max(3,R*.075);
    g.beginPath();g.arc(0,0,R,0,7);g.fill();g.save();g.clip();line([-R,0],[R,0]);line([0,-R],[0,R]);
    g.beginPath();g.arc(-R*1.25,0,R*.95,-1.2,1.2);g.stroke();g.beginPath();g.arc(R*1.25,0,R*.95,1.94,4.34);g.stroke();g.restore();g.beginPath();g.arc(0,0,R,0,7);g.stroke();g.restore();
    g.strokeStyle='#b53f00';g.lineWidth=8;line([hx-rw,hy],[bx,hy]);
  };
  const hit=(px,py,rad)=>{const dx=b.x-px,dy=b.y-py,d=Math.hypot(dx,dy)||1,m=R+rad;if(d>=m)return;const nx=dx/d,ny=dy/d,v=b.vx*nx+b.vy*ny;b.x=px+nx*m;b.y=py+ny*m;if(v<0){b.vx-=1.6*v*nx;b.vy-=1.6*v*ny}};
  const step=dt=>{
    const y0=b.y;b.vy+=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/R;
    if(!sure){hit(hx-rw,hy,4);hit(hx+rw,hy,4)}
    const bx=hx+rw+12,top=hy-R*2.6,low=hy+R*.5;if(b.y>top&&b.y<low&&b.x+R>bx&&b.x<bx+R){b.x=bx-R;b.vx=-Math.abs(b.vx)*.6}
    if(y0<hy&&b.y>=hy&&Math.abs(b.x-hx)<rw*.8&&!scored){scored=true;net=1;b.vx*=.15;b.vy*=.55;made++;out.textContent=made===1?'1 made':made+' made'}
    if(b.y>H-R){b.y=H-R;if(b.vy>0)b.vy*=-.62;b.vx*=.9;if(Math.abs(b.vy)<70)b.vy=0}
    if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)*.6}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx)*.6}
    net=Math.max(0,net-dt*3)};
  const tick=t=>{const dt=Math.min(.033,(t-last)/1000||.016);last=t;if(!held)for(let k=0;k<4;k++)step(dt/4);
    if(!held&&!b.vy&&Math.abs(b.vx)<30&&b.y>=H-R-1){home();draw();place();raf=0;return}
    draw();if(!held)place();raf=requestAnimationFrame(tick)};
  const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
  $('#shoot').addEventListener('click',()=>{if(raf)return;home();const top=Math.max(R,hy-H*.34),up=Math.sqrt(2*G*(b.y-top)),T=up/G+Math.sqrt(2*(hy-top)/G);b.vy=-up;b.vx=(hx-b.x)/T;sure=true;run()});
  const pos=e=>{const r=cv.getBoundingClientRect();return[Math.max(R,Math.min(W-R,e.clientX-r.left)),Math.max(-R,Math.min(H-R,e.clientY-r.top))]};
  grab.addEventListener('pointerdown',e=>{grab.setPointerCapture(e.pointerId);held=true;sure=scored=false;trail=[];run()});
  grab.addEventListener('pointermove',e=>{if(!held)return;[b.x,b.y]=pos(e);trail.push([b.x,b.y,e.timeStamp]);trail=trail.filter(q=>e.timeStamp-q[2]<90)});
  const drop=()=>{if(!held)return;held=false;b.vx=b.vy=0;if(trail.length>1){const p=trail[0],q=trail.at(-1),d=Math.max(.016,(q[2]-p[2])/1000),c=v=>Math.max(-2200,Math.min(2200,v));b.vx=c((q[0]-p[0])/d);b.vy=c((q[1]-p[1])/d)}run()};
  grab.addEventListener('pointerup',drop);grab.addEventListener('pointercancel',drop);
  const go=()=>{cancelAnimationFrame(raf);raf=0;held=false;size();draw();place()};
  addEventListener('resize',()=>{const r=cv.getBoundingClientRect();if(r.width!==W||r.height!==H)go()});document.fonts?.ready.then(go);go();
}

/* Debate: pick a tournament on the ladder */
const det=$('#detail');
if(det){
  const D=JSON.parse($('#events').textContent),btn=$$('.ladder button');
  const show=i=>{const e=D[i];btn.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));det.textContent='';
    const l=document.createElement('div'),add=(p,t,x,c)=>{const n=document.createElement(t);n.textContent=x;if(c)n.className=c;p.append(n);return n};
    add(l,'time',e.date);add(l,'h3',e.result);add(l,'p',e.text);
    if(e.rounds){const u=add(l,'ul','','strip');u.setAttribute('aria-label','Rounds in order');e.rounds.forEach(r=>add(u,'li',r,(r.includes('L')?'l ':'')+(r.length>1?'e':'')));add(l,'p',e.note)}
    det.append(l);
    if(e.img){const m=document.createElement('img');m.src='img/'+e.img;m.alt=e.alt;det.append(m)}};
  btn.forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(D.length-1);
}

/* Build: project explorer */
const tabs=$$('.list button');
if(tabs.length){
  const open=(id,push)=>{const t=tabs.find(b=>b.dataset.id===id)||tabs[0];
    tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#p-'+b.dataset.id).hidden=!on});
    if(push)history.replaceState(null,'','#'+t.dataset.id)};
  tabs.forEach((b,i)=>{b.addEventListener('click',()=>open(b.dataset.id,1));
    b.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const n=tabs[(i+d+tabs.length)%tabs.length];open(n.dataset.id,1);n.focus()})});
  addEventListener('hashchange',()=>open(location.hash.slice(1)));open(location.hash.slice(1));
}

/* EcoPrompt idea: cross out words the AI does not need */
const box=$('#prompt');
if(box){
  const fill=/\b(?:hi there|hello|hi|hey|could you|can you|would you|please|kindly|just|very|really|basically|actually|i would like you to|i want you to|thank you so much|thank you|thanks)\b[!,.]*/gi;
  const words=s=>(s.match(/[\p{L}\p{N}'’]+/gu)||[]).length;
  const draw=()=>{const s=box.value,c=$('#cut');c.textContent='';let i=0,cut=0;
    for(const m of s.matchAll(fill)){c.append(s.slice(i,m.index));const x=document.createElement('s');x.textContent=m[0];c.append(x);cut+=words(m[0]);i=m.index+m[0].length}
    c.append(s.slice(i));const n=words(s);$('#tally').textContent=n?`${n} words down to ${n-cut}`:'Type a prompt to see what gets crossed out'};
  box.addEventListener('input',draw);draw();
}
}
