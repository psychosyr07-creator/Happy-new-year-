const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
const intro = document.getElementById('intro');
const messageWrap = document.querySelector('.message-wrap');
const message = document.getElementById('message');
const label = document.getElementById('smallLabel');
const counter = document.getElementById('counter');
const startBtn = document.getElementById('startBtn');
const replayBtn = document.getElementById('replayBtn');
let w, h, dpr, particles = [], rockets = [], running = false, raf = 0, timers = [];

const wishes = [
  ['A NEW YEAR WISH', 'HAPPY NEW YEAR 2027'],
  ['MY FIRST PROMISE', 'I want every new year to begin with you. ❤️'],
  ['A LITTLE TRUTH', 'You make even my ordinary days feel magical.'],
  ['MY FAVOURITE PERSON', 'In every lifetime, I would still choose you.'],
  ['A WISH FOR US', 'May our love grow brighter than every firework.'],
  ['JUST FOR YOU', 'Your smile is my favourite kind of sunshine.'],
  ['FOREVER & ALWAYS', 'No matter where life takes us, my heart is with you.'],
  ['ONE LAST SKY-WIDE MESSAGE', 'I LOVE YOU, MERI JAAN. FOREVER YOURS. ❤️']
];
const colors = ['#ff8fc8','#ffe6a7','#a9d7ff','#d6a7ff','#ffffff','#ffb58f'];
function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',resize);resize();
function burst(x,y,color){for(let i=0;i<85;i++){let a=Math.random()*Math.PI*2,s=1.2+Math.random()*4.2;particles.push({x,y,px:x,py:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:65+Math.random()*35,max:100,color,size:1+Math.random()*1.8})}}
function launch(x,y,color){rockets.push({x:Math.random()*w*.8+w*.1,y:h+10,target:y,color,vy:-7-Math.random()*2})}
function frame(){ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
  rockets=rockets.filter(r=>{r.y+=r.vy;r.vy*=.985;if(r.y<=r.target){burst(r.x,r.y,r.color);return false}ctx.fillStyle=r.color;ctx.shadowBlur=12;ctx.shadowColor=r.color;ctx.beginPath();ctx.arc(r.x,r.y,2,0,Math.PI*2);ctx.fill();return true});
  particles=particles.filter(p=>p.life>0);for(const p of particles){p.px=p.x;p.py=p.y;p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy=p.vy*.985+.018;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.strokeStyle=p.color;ctx.lineWidth=p.size;ctx.shadowBlur=9;ctx.shadowColor=p.color;ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke()}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0;if(running)raf=requestAnimationFrame(frame)}
function skyShot(index){const [tag,text]=wishes[index];label.textContent=tag;message.textContent=text;counter.textContent=`A sky full of love · ${index+1} / ${wishes.length}`;messageWrap.classList.add('show');let x=w*(.2+Math.random()*.6), y=h*(.17+Math.random()*.25);launch(x,y,colors[index%colors.length]);setTimeout(()=>burst(x,y,colors[index%colors.length]),850);if(index===0){setTimeout(()=>{launch(w*.25,h*.28,'#ff8fc8');launch(w*.75,h*.25,'#ffe6a7')},1200)}}
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function play(){clearTimers();cancelAnimationFrame(raf);particles=[];rockets=[];running=true;frame();intro.classList.add('hide');replayBtn.hidden=true;messageWrap.classList.remove('show');wishes.forEach((_,i)=>timers.push(setTimeout(()=>skyShot(i),i===0?500:4600*i+500)));timers.push(setTimeout(()=>{replayBtn.hidden=false;counter.textContent='A new year. A forever kind of love. ❤️'},wishes.length*4600+900))}
startBtn.addEventListener('click',play);replayBtn.addEventListener('click',play);
