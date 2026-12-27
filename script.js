const $=s=>document.querySelector(s);
// snow
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
function resz(){W=cv.width=innerWidth;H=cv.height=innerHeight}
resz();addEventListener('resize',resz);
for(let i=0;i<(innerWidth<600?60:120);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.8+.8,v:Math.random()*.9+.35,s:Math.random()*6});
(function f(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.88)';for(const o of fl){o.y+=o.v;o.s+=.015;o.x+=Math.sin(o.s)*.6;if(o.y>H+5){o.y=-5;o.x=Math.random()*W}cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}requestAnimationFrame(f)})();
// music
const audio=$('#bgm');let mute=false;
$('#mu').onclick=()=>{mute=!mute;audio.muted=mute;document.body.classList.toggle('mute',mute)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if($('#gate').classList.contains('gone'))audio.play().catch(()=>{})});
$('#open').onclick=()=>{$('#gate').classList.add('gone');audio.volume=.5;audio.play().catch(()=>{});onOpen()};
function burst(x,y,ch='✦'){for(let k=0;k<9;k++){const s=document.createElement('span');s.className='bt';s.textContent=ch;s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,r=40+Math.random()*55;s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');document.body.append(s);setTimeout(()=>s.remove(),900)}}
// clock
const hm=()=>new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
$('#tm').textContent=hm();
$('#dt').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
// chat
const M=$('#msgs'),C=$('#chips'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
function el(c,h){const d=document.createElement('div');d.className=c;d.innerHTML=h;return d}
const down=()=>M.scrollTo({top:M.scrollHeight,behavior:'smooth'});
async function say(h,o={}){const t=el('b ty','<i></i><i></i><i></i>');M.append(t);down();$('#stt').textContent='typing…';
 await sleep((o.wait||500)+Math.min(h.length*9,1300));t.remove();$('#stt').textContent='online';
 M.append(el('b '+(o.cls||''),h+(o.cls=='st'?'':`<span class="tm2">${hm()}</span>`)));down()}
function me(t){M.append(el('me',t));down()}
function chips(l){C.innerHTML='';l.forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=async()=>{C.innerHTML='';me(t);await f()};C.append(b)});down()}
const tree=lit=>`<svg viewBox="0 0 200 240" width="${lit?190:130}"><g fill="#2f8a4e" stroke="#1d5c34" stroke-width="3" stroke-linejoin="round"><path d="M100 24 L146 98 L54 98Z"/><path d="M100 62 L160 150 L40 150Z"/><path d="M100 110 L176 210 L24 210Z"/></g><rect x="88" y="210" width="24" height="24" rx="3" fill="#8a5a34"/><path d="M100 2l5 13 13 1-10 8 4 13-12-7-12 7 4-13-10-8 13-1z" fill="#f2c14e"/>${[[100,76],[78,126],[124,130],[62,180],[108,174],[146,188],[86,92],[134,160]].map(p=>`<circle class="bulb" cx="${p[0]}" cy="${p[1]}" r="7"/>`).join('')}</svg>`;
const done={l:0,g:0,t:0};
async function onOpen(){await sleep(500);await say('Hello sweetest lady in the world!');
 await say('Shhh, keep this between us, okay? I’m your Secret Santa this Christmas.');
 await say('The real present was way too huge to fit down the chimney, so I made this little surprise for you. Hope you love it and guess who I am HoHoHo!');
 await say(tree(0),{cls:'st'});menu()}
function menu(){const o=[];if(!done.l)o.push(['What’s the present?',letter]);if(!done.g)o.push(['Play a game 🎁',game]);if(!done.t)o.push(['Light up the tree ✨',lights]);o.length?chips(o):finale()}
async function letter(){done.l=1;await say('Okay, here it is…');
 await say(`<p>A little note from your Secret Santa to you,</p>
<p>Even though we haven’t had the chance to know each other really well, I wanted to tuck a little reminder into this gift before the year ends.</p>
<p>I know 2026 hasn’t always been the easiest ride, and it takes a lot of quiet strength to keep going. On the days you felt like it wasn’t enough, I hope you know I’m genuinely proud of you for making it this far. You really did wonderfully.</p>
<p>As we step into 2027, I hope it brings you lighter days, unexpected happiness, good health, and peace of mind. May all your hard work pay off in ways you never even imagined, and may you always find reasons to smile.</p>
<p>I hope this little gift brightens your day. Happy holidays and cheers to an amazing year ahead!</p>
<p>Warmly,<br>Your Secret Santa</p>`,{cls:'hw',wait:900});
 await say('Next, I’ve got a game for you and a Christmas tree to light up');menu()}
const IT=[['🎁',1],['🎁',1],['🔔',2],['⭐',3]];
function play(){return new Promise(res=>{const d=el('b gm',`<div class="hd"><span>Catch the presents!</span><span><b id="tl">20</b>s · <b id="sk">0</b> pts</span></div><div id="field"></div><button class="go">Start</button>`);M.append(d);down();
 const f=d.querySelector('#field'),go=d.querySelector('.go');let sc=0,tl=20,t1,t2;
 const drop=()=>{const[e,p]=IT[Math.floor(Math.random()*IT.length)],b=document.createElement('button');b.className='g';b.textContent=e;b.style.left=Math.random()*Math.max(10,f.clientWidth-54)+'px';b.style.setProperty('--h',f.clientHeight+60+'px');b.style.animationDuration=(2+Math.random()*1.8)+'s';
  b.onpointerdown=ev=>{sc+=p;d.querySelector('#sk').textContent=sc;burst(ev.clientX,ev.clientY,'+'+p);b.remove()};b.onanimationend=()=>b.remove();f.append(b)};
 go.onclick=()=>{go.style.display='none';t1=setInterval(()=>{d.querySelector('#tl').textContent=--tl;if(tl<=0){clearInterval(t1);clearInterval(t2);f.innerHTML='';res(sc)}},1000);t2=setInterval(drop,550);drop()}})}
async function game(){done.g=1;await say('Ready? Tap the falling presents, you’ve got 20 seconds!');const s=await play();
 await say(s>=30?`${s} points!! wow, you’re so good at this 🎉`:s>=15?`${s} points, nicely done! 🎉`:`${s} points. hehe, that’s okay, what matters is you had fun`);menu()}
async function lights(){done.t=1;await say('The tree’s still dark. Help me light it up, try tapping the ornaments');
 await new Promise(res=>{const d=el('b st',tree(1));M.append(d);down();let n=0;d.querySelectorAll('.bulb').forEach(b=>b.onclick=ev=>{if(b.classList.contains('on'))return;b.classList.add('on');burst(ev.clientX,ev.clientY);if(++n==8)setTimeout(res,500)})});
 await say('All lit up ✨ pretty, isn’t it');menu()}
async function finale(){await say('Everything’s unlocked now…');await say('Once again: Merry Christmas and Happy New Year, my dear ❤️');
 chips([['Thank you, Secret Santa! 🥰',async()=>{await say('hehe you’re very welcome, my dear')}]])}
