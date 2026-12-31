{
document.documentElement.classList.add('js');
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];

/* Landing: handwriting on the debate side turns into circuit traces on the building side */
const cv=$('#wire');
if(cv){
  const g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=9;
  let W,H,L,S,B0,B1,tall,mx=-999,my=-999,raf=0;
  const steps=Array.from({length:N},(_,i)=>[.1+.055*((i*5)%7),(i-(N-1)/2)*.13+((i*7)%5-2)*.05,.5+.055*((i*4)%7),(((i*3)%7)-3)*.16,.86+.02*((i*3)%6)]);
  const size=()=>{
    const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
    cv.width=r.width*d;cv.height=r.height*d;g.setTransform(d,0,0,d,0,0);W=r.width;H=r.height;
    tall=W<=700;
    if(tall){L=H;S=H*.52;B0=W*.7;B1=W*.95}
    else{L=W;S=W/2;const n=$('.home h1').getBoundingClientRect().bottom-r.top,k=$('.door').getBoundingClientRect().top-r.top;B0=n+(k-n)*.2;B1=n+(k-n)*.8}
  };
  const base=i=>B0+(B1-B0)*i/(N-1);
  const P=(x,y)=>tall?[y,x]:[x,y];
  const bend=(x,y)=>{const[a,b]=P(x,y),d=Math.hypot(a-mx,b-my);if(d>150)return y;const f=(1-d/150)**2*34,o=(tall?a-mx:b-my);return y+(o<0?-f:f)};
  const inkY=(i,x,t)=>{const u=x/S,a=(B1-B0)*.42*Math.sin(Math.PI*Math.min(1,u*1.02))**.8*(1-u*.35);
    return base(i)+a*(Math.sin(u*7+i*.9+t*.35)*.6+Math.sin(u*17-i*1.7-t*.5)*.28+Math.sin(u*31+i*2.3)*.1)};
  const trace=i=>{const w=L-S,h=B1-B0,s=steps[i],y0=base(i),c=v=>Math.max(B0-h*.06,Math.min(B1+h*.1,v)),y1=c(y0+s[1]*h),y2=c(y1+s[3]*h),x1=S+s[0]*w,x2=S+s[2]*w;
    return[[S,y0],[x1,y0],[x1+Math.abs(y1-y0),y1],[Math.max(x2,x1+Math.abs(y1-y0)+8),y1],[Math.max(x2,x1+Math.abs(y1-y0)+8)+Math.abs(y2-y1),y2],[S+s[4]*w,y2]]};
  const at=(pts,x)=>{for(let k=1;k<pts.length;k++)if(x<=pts[k][0]){const[a,b]=pts[k-1],[c,d]=pts[k];return b+(d-b)*(x-a)/((c-a)||1)}return pts.at(-1)[1]};
  const frame=ms=>{
    const t=ms/1000;g.clearRect(0,0,W,H);g.lineJoin='round';g.lineCap='round';
    for(let i=0;i<N;i++){
      g.strokeStyle=i===4?'#d8232f':'#1b36c9';g.lineWidth=i===4?3:2;g.beginPath();
      for(let x=-4;x<=S;x+=5)g.lineTo(...P(x,bend(x,inkY(i,Math.max(0,x),t))));
      g.lineTo(...P(S,base(i)));g.stroke();
      const p=trace(i),e=p.at(-1);g.strokeStyle=i===4?'#ffe94a':'#a9b9ff';g.lineWidth=i===4?3:2;g.beginPath();p.forEach(q=>g.lineTo(...P(...q)));g.stroke();
      const[a,b]=P(...e);g.fillStyle='#1b36c9';g.beginPath();g.arc(a,b,6,0,7);g.fill();g.stroke();
      const x=((t*.09+i*.37)%1)*e[0],y=x<S?bend(x,inkY(i,x,t)):at(p,x),[c,d]=P(x,y);
      g.fillStyle=x<S?'#10163a':'#ffe94a';if(x<S){g.beginPath();g.arc(c,d,5,0,7);g.fill()}else g.fillRect(c-5,d-5,10,10);
    }
    if(!still)raf=requestAnimationFrame(frame)};
  const go=()=>{cancelAnimationFrame(raf);size();frame(still?4000:performance.now())};
  addEventListener('resize',go);document.fonts?.ready.then(go);go();
  addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});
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
