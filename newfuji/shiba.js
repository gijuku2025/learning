/* Shiba companion: add <script src="shiba.js"></script> before </body> */
(()=>{
const O="#f29c39",C="#fff1da",D="#321a0e",S=`stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const E=(x,y,rx,ry,f,a="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
const P=(d,f="none",a="")=>`<path d="${d}" fill="${f}" ${S} ${a}/>`;
const head=`<g class="head">
<g class="ear">${P("M62 58Q50 26 58 6Q80 16 94 36Z",O)}<path d="M66 44L63 18L82 34Z" fill="${C}"/></g>
<g class="ear r">${P("M138 58Q150 26 142 6Q120 16 106 36Z",O)}<path d="M134 44L137 18L118 34Z" fill="${C}"/></g>
${P("M100 28C130 28 148 46 149 72Q160 86 146 90C138 108 120 116 100 116S62 108 54 90Q40 86 51 72C52 46 70 28 100 28Z",O)}
<g class="face"><path d="M57 88C68 78 82 86 90 73Q100 62 110 73C118 86 132 78 143 88C134 104 118 112 100 112S66 104 57 88Z" fill="${C}"/>
${E(80,52,7,4,C)}${E(120,52,7,4,C)}
<g class="open"><g class="eyes">${E(80,67,5,6.5,D)}${E(120,67,5,6.5,D)}${E(82,64,1.8,1.8,"#fff")}${E(122,64,1.8,1.8,"#fff")}</g></g>
<g class="joy">${P("M73 69Q80 60 87 69")}${P("M113 69Q120 60 127 69")}</g>
<g class="shut">${P("M73 67Q80 73 87 67")}${P("M113 67Q120 73 127 67")}</g>
<g class="mouth">${E(100,100,8,9,D)}</g>
<g class="tongue">${P("M93 97Q94 110 100 110T107 97Z","#f47b72")}</g>
${P("M90 81Q100 76 110 81Q107 90 100 91Q93 90 90 81Z",D)}${P("M100 91V95M84 93Q92 102 100 95Q108 102 116 93")}</g></g>`;
const scarf=`<g>${P("M68 108Q100 122 132 108Q126 132 100 158Q74 132 68 108Z","#0d55b5")}${P("M130 109L154 104Q150 114 138 117L150 128Q136 130 128 116Z","#0d55b5")}<circle cx="100" cy="133" r="12" fill="none" stroke="#fff" stroke-width="2.5"/><text x="100" y="138.5" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="'Zen Kaku Gothic New','Hiragino Sans',sans-serif">ゆ</text></g>`;
const svg=`<svg viewBox="0 0 200 215" aria-hidden="true">
<g class="sit">
<g class="tail">${P("M136 190C186 200 202 138 166 128C140 124 138 160 160 156C172 162 160 180 138 172Z",O)}<path d="M168 138Q188 150 176 174" fill="none" stroke="${C}" stroke-width="8" stroke-linecap="round"/></g>
<g class="body">${P("M76 100C74 132 50 150 52 184Q54 204 76 204H124Q146 204 148 184C150 150 126 132 124 100Z",O)}
<path d="M84 112Q100 122 116 112C122 140 110 162 110 180H90C90 162 78 140 84 112Z" fill="${C}"/>
${P("M78 150L79 198Q68 200 68 207Q80 213 93 207Q94 199 89 197L91 152",C)}${P("M122 150L121 198Q132 200 132 207Q120 213 107 207Q106 199 111 197L109 152",C)}</g>
${scarf}<g class="neck">${head}</g></g>
<g class="bow">
<g class="tail">${P("M160 112C142 76 188 58 190 90C190 112 170 108 176 94Q164 92 170 116Z",O)}</g>
${P("M68 152C102 150 128 108 164 108Q192 118 180 150L184 204H166L154 162C132 162 110 192 80 192Z",O)}
${P("M82 176L30 192Q12 208 36 208H60L104 188Z",C)}${E(174,204,14,6,C,S)}
<g transform="translate(-2 84) scale(.82)">${scarf}${head}</g></g></svg>`;
const css=`
:root{--dw:clamp(130px,19vw,180px)}
#shiba{position:fixed;right:env(safe-area-inset-right);top:env(safe-area-inset-top);z-index:4;width:var(--dw);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
@media(max-width:599px){#shiba{width:105px}}
@media(min-width:600px){main{padding-right:max(16px,calc(var(--dw) + 12px - max(0px,(100vw - 832px)/2)))}header{padding-right:calc(var(--dw) + 20px)}}
#shiba button{all:unset;display:block;width:100%;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#shiba svg{display:block;width:100%;overflow:visible;transform-origin:50% 100%}
#shiba .head,#shiba .ear,#shiba .tail,#shiba .body,#shiba .eyes{transform-box:fill-box;transform-origin:50% 90%;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
#shiba .face,#shiba .open,#shiba .neck{transition:transform .35s ease-out}
#shiba .eyes{transform-origin:center;transition:transform .08s}
#shiba .blink .eyes{transform:scaleY(.08)}
#shiba .tail{transform-origin:10% 90%;animation:sway 3s ease-in-out infinite alternate}
#shiba .body{animation:breathe 3.6s ease-in-out infinite}
#shiba .bow,#shiba .joy,#shiba .shut,#shiba .mouth{display:none}
#shiba .happy .tail,#shiba .stretch .tail{animation:sway .22s ease-in-out infinite alternate}
#shiba .happy svg{animation:hop .6s ease-in-out 2}
#shiba .stretch svg{animation:settle .5s ease-out}
#shiba .happy .open,#shiba .sleep .open,#shiba .yawn .open,#shiba .stretch .open,#shiba .yawn .tongue{display:none}
#shiba .happy .joy,#shiba .stretch .joy,#shiba .sleep .shut,#shiba .yawn .shut,#shiba .yawn .mouth{display:inline}
#shiba .stretch .sit{display:none}#shiba .stretch .bow{display:inline}
#shiba .tilt .sit .head{transform:rotate(14deg)}
#shiba .yawn .sit .head{transform:rotate(-8deg) translateY(-3px)}
#shiba .sleep .sit .head{transform:translateY(12px) rotate(9deg)}
#shiba .sleep .ear{transform:rotate(-14deg)}#shiba .sleep .ear.r{transform:rotate(14deg)}
#shiba .twitch .ear.r{animation:sway .14s 4 alternate}
#shiba .say{position:absolute;top:100%;right:25%;background:#fff;border:2px solid #071e3d;border-radius:14px 2px 14px 14px;padding:2px 12px;white-space:nowrap;font-weight:600}
#shiba .say:empty{display:none}
@keyframes breathe{50%{transform:scale(1.02,1.03)}}
@keyframes sway{from{transform:rotate(-6deg)}to{transform:rotate(10deg)}}
@keyframes hop{20%{transform:scale(1.07,.92)}55%{transform:translateY(-18px) scale(.96,1.04)}85%{transform:scale(1.05,.95)}}
@keyframes settle{0%{transform:scale(1.08,.86)}60%{transform:scale(.98,1.02)}}
@media(prefers-reduced-motion:reduce){#shiba *{animation:none!important;transition:none!important}}`;
document.head.append(Object.assign(document.createElement("style"),{textContent:css}));
const box=document.createElement("div");box.id="shiba";
box.innerHTML=`<button type="button" aria-label="Pet the Shiba">${svg}</button><span class="say" role="status" lang="ja"></span>`;
document.body.append(box);
const dog=box.querySelector("button"),say=box.querySelector(".say");
let state="",timer,sayT,last=Date.now(),taps=0;
const talk=t=>{say.textContent=t;clearTimeout(sayT);sayT=setTimeout(()=>say.textContent="",1800)};
const act=(s,ms)=>{clearTimeout(timer);dog.classList.remove("happy","tilt","stretch","yawn","sleep","twitch");void dog.offsetWidth;state=s;if(s)dog.classList.add(s);if(ms)timer=setTimeout(()=>act(""),ms)};
dog.onclick=()=>{
 last=Date.now();
 if(state=="sleep"){act("tilt",1500);return talk("あ！おきた！")}
 const [s,t,ms]=[["happy","わん！",1300],["tilt","なに？",1600],["stretch","のびー",2600],["happy","がんばって！",1300]][taps++%4];
 act(s,ms);talk(t);
};
const move=(sel,x,y)=>box.querySelectorAll(sel).forEach(e=>e.style.transform=`translate(${x}px,${y}px)`);
/* watching: eyes lead, face and head follow */
const notice=e=>{
 last=Date.now();
 if(state=="sleep"){if(!box.contains(e.target))act("yawn",1400);return}
 if(e.clientX==null)return;
 const r=dog.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height*.35,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/200),x=dx/d*k,y=dy/d*k;
 move(".open",x*3,y*2);move(".face",x*4,y*3);move(".neck",x*3,y*2);
};
["pointerdown","pointermove","keydown","scroll"].forEach(n=>addEventListener(n,notice,{passive:true}));
const blink=()=>{dog.classList.add("blink");setTimeout(()=>dog.classList.remove("blink"),130)};
(function blinking(){setTimeout(()=>{blink();if(Math.random()<.2)setTimeout(blink,280);blinking()},2000+Math.random()*4000)})();
(function antics(){setTimeout(()=>{
 if(!state&&!document.hidden){const [s,ms]=[["tilt",1500],["twitch",700],["stretch",2800],["yawn",1800],["happy",1300]][Math.random()*5|0];act(s,ms)}
 antics()},9000+Math.random()*12000)})();
setInterval(()=>{if(state!="sleep"&&Date.now()-last>40000){move(".neck,.face",0,0);act("sleep")}},2000);
})();
