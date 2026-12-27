/* Shiba companion, drawn from the pose sheets. Needs shiba-sprites.webp beside it. */
(()=>{
const COLS=8,ROWS=6,IDLE=0;
/* [frame number, milliseconds] */
const seq=(frames,ms)=>frames.map(f=>[f,ms]);
const ACT={
 blink:[[1,130]],
 wag:seq([28,29,30,31,32,33,34],130),
 tilt:[[11,100],[12,110],[13,130],[15,900],[16,130],[17,110],[18,100]],
 stretch:[[3,200],[4,200],[5,220],[6,700],[7,900],[8,220],[9,220],[10,200]],
 happy:[[36,450],[37,250],[38,650],[37,180],[39,450],[40,200]],
 doze:[[20,700],[21,800]],
 wake:[[25,300],[26,500]]
};
const css=document.createElement("style");
css.textContent=`
#shiba{position:fixed;z-index:4;top:calc(env(safe-area-inset-top,0px) + 4px);right:6px;width:clamp(92px,15vw,140px);aspect-ratio:280/320;padding:0;border:0;border-radius:0;background:transparent;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#shiba i{display:block;width:100%;height:100%;background:url(shiba-sprites.webp) 0 0/800% 600% no-repeat;transform-origin:50% 100%;animation:breathe 3.6s ease-in-out infinite;filter:drop-shadow(0 3px 3px rgba(7,30,61,.3))}
#shiba.asleep i{animation-duration:5.5s}
#shiba b{position:absolute;left:0;top:14%;color:#1256e8;font:800 22px sans-serif;text-shadow:0 0 4px #fff;opacity:0}
#shiba.asleep b{animation:zz 3s ease-out infinite}
@keyframes breathe{50%{transform:scale(1.012,1.028)}}
@keyframes zz{30%{opacity:1}100%{opacity:0;transform:translate(-12px,-26px)}}
@media(prefers-reduced-motion:reduce){#shiba i,#shiba.asleep b{animation:none}#shiba.asleep b{opacity:1}}`;
const dog=document.createElement("button"),pic=document.createElement("i"),z=document.createElement("b");
dog.id="shiba";dog.type="button";dog.ariaLabel="Shiba dog";z.textContent="Zz";dog.append(pic,z);
const calm=matchMedia("(prefers-reduced-motion: reduce)");
const show=f=>pic.style.backgroundPosition=`${f%COLS/(COLS-1)*100}% ${Math.floor(f/COLS)/(ROWS-1)*100}%`;
let timer,busy=false,asleep=false,touched=Date.now();
function play(name,done){
 clearTimeout(timer);busy=true;let i=0;const s=ACT[name];
 (function step(){
  if(i<s.length){show(s[i][0]);timer=setTimeout(step,s[i++][1]);return}
  busy=false;done?done():rest();
 })();
}
function rest(){show(IDLE);timer=setTimeout(idle,2500+Math.random()*3500)}
function idle(){
 if(Date.now()-touched>45000)return play("doze",()=>{asleep=true;busy=false;dog.classList.add("asleep");show(22);snore()});
 const r=Math.random();
 if(calm.matches||r<.7)return play("blink");
 play(r<.82?"wag":r<.92?"tilt":"stretch");
}
function snore(){let n=0;const f=[22,23,24,23];(function step(){show(f[n++%4]);timer=setTimeout(step,1400)})()}
dog.onclick=()=>{
 touched=Date.now();
 if(asleep){asleep=false;dog.classList.remove("asleep");return play("wake")}
 if(!busy)play("happy");else play("wag");
};
/* any study activity keeps the dog awake */
document.addEventListener("pointerdown",()=>touched=Date.now(),{passive:true});
const img=new Image();
img.onload=()=>{document.head.append(css);document.body.append(dog);rest()};
img.src="shiba-sprites.webp";
})();
