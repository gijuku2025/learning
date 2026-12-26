/* Shiba companion: add <script src="shiba.js"></script> before </body> */
(()=>{
const O="#d98a3d",C="#fff3df",D="#3a2418",S=`stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const E=(x,y,rx,ry,f,x2="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${x2}/>`;
const P=(d,f="none",x="")=>`<path d="${d}" fill="${f}" ${S} ${x}/>`;
const head=`<g class="head">
<g class="earL">${P("M58 62Q52 30 62 14Q80 24 90 42Z",O)}<path d="M64 48L64 26L80 40Z" fill="${C}"/></g>
<g>${P("M142 62Q148 30 138 14Q120 24 110 42Z",O)}<path d="M136 48L136 26L120 40Z" fill="${C}"/></g>
${P("M100 34C136 34 154 58 154 80C162 92 140 116 100 116S38 92 46 80C46 58 64 34 100 34Z",O)}
<path d="M50 88C62 80 76 84 86 76Q100 66 114 76C124 84 138 80 150 88C140 106 122 113 100 113S60 106 50 88Z" fill="${C}"/>
${E(78,55,6,4,C)}${E(122,55,6,4,C)}
<g class="open"><g class="eyes">${E(79,70,6,7,D)}${E(121,70,6,7,D)}${E(81,67,2,2,"#fff")}${E(123,67,2,2,"#fff")}</g></g>
<g class="joy">${P("M72 72Q79 63 86 72")}${P("M114 72Q121 63 128 72")}</g>
<g class="shut">${P("M72 70Q79 76 86 70")}${P("M114 70Q121 76 128 70")}</g>
${E(100,85,8,5.5,D)}${P("M86 96Q93 102 100 94Q107 102 114 96")}
<g class="tongue">${P("M93 100Q94 115 100 115T107 100Z","#f07f8d")}</g>
<g class="mouth">${E(100,102,8,10,D)}</g></g>`;
const bandana=`<g>${P("M62 108Q100 126 138 108Q130 140 100 168Q70 140 62 108Z","#1256e8")}<circle cx="100" cy="139" r="13" fill="none" stroke="#fff" stroke-width="2.5"/><text x="100" y="144.5" text-anchor="middle" font-size="16" font-weight="700" font-family="'Zen Kaku Gothic New','Hiragino Sans',sans-serif" fill="#fff">ゆ</text></g>`;
const svg=`<svg viewBox="0 0 200 190" aria-hidden="true">
${E(100,180,70,7,"#071e3d22")}
<g class="sit">
<g class="tail">${P("M140 160C188 160 192 108 158 108C140 108 142 132 160 128C170 134 162 148 138 144Z",O)}</g>
<g class="body">${P("M100 90C66 90 50 140 52 160Q54 178 74 178H126Q146 178 148 160C150 140 134 90 100 90Z",O)}
${E(100,138,25,35,C)}${P("M86 140V174M114 140V174")}
${E(84,174,14,8,C,S)}${E(116,174,14,8,C,S)}</g>${bandana}${head}</g>
<g class="bow">
<g class="tail">${P("M158 86C150 48 194 44 188 72C184 90 168 82 176 70",O,'style="stroke-width:3"')}</g>
${P("M70 128C100 122 130 84 164 82Q188 92 176 122L180 176H162L154 134C130 134 108 164 78 166Z",O)}
${P("M80 150L28 170Q14 180 34 180H56L100 160Z",C)}${E(171,176,13,6,C,S)}
<g transform="translate(-2 66) scale(.82)">${bandana}${head}</g></g>
</svg>`;
const css=`
#shiba{position:fixed;right:max(6px,env(safe-area-inset-right));top:max(6px,env(safe-area-inset-top));z-index:4;width:clamp(110px,22vw,170px)}
#shiba button{all:unset;display:block;width:100%;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#shiba button:focus-visible{outline:3px solid #ffd83d;border-radius:20px}
#shiba svg{display:block;width:100%;overflow:visible}
#shiba .x,#shibaBack{position:absolute;right:0;top:0;border-radius:50%;width:28px;height:28px;padding:0;line-height:1}
#shibaBack{position:fixed;top:max(8px,env(safe-area-inset-top));right:8px;width:42px;height:42px;font-size:22px;z-index:4}
#shiba .say{position:absolute;top:100%;right:30%;background:#fff;border:2px solid #071e3d;border-radius:14px 2px 14px 14px;padding:2px 12px;white-space:nowrap;font-weight:600}
#shiba .say:empty,#shiba .bow,#shiba .joy,#shiba .shut,#shiba .mouth{display:none}
#shiba .head,#shiba .tail,#shiba .body,#shiba .earL,#shiba .eyes{transform-box:fill-box;transform-origin:50% 90%;transition:transform .3s}
#shiba .eyes{transform-origin:center;transition:transform .08s}
#shiba .blink .eyes{transform:scaleY(.08)}
#shiba .tail{transform-origin:15% 85%}
#shiba .body{animation:breathe 3.6s ease-in-out infinite}
#shiba .happy .tail,#shiba .stretch .tail{animation:wag .25s ease-in-out infinite alternate}
#shiba .happy svg{animation:hop .5s 2}
#shiba .happy .open,#shiba .sleep .open,#shiba .yawn .open,#shiba .stretch .open,#shiba .yawn .tongue{display:none}
#shiba .happy .joy,#shiba .stretch .joy,#shiba .sleep .shut,#shiba .yawn .shut,#shiba .yawn .mouth{display:inline}
#shiba .stretch .sit{display:none}#shiba .stretch .bow{display:inline}
#shiba .tilt .sit .head{transform:rotate(14deg)}
#shiba .yawn .sit .head{transform:rotate(-7deg)}
#shiba .sleep .sit .head{transform:translateY(14px) rotate(9deg)}
#shiba .sleep .body{animation-duration:5.5s}
#shiba .ear .earL{animation:wag .15s 4 alternate}
#shiba .z{position:absolute;left:0;top:45%;font-weight:800;color:#1256e8;opacity:0;pointer-events:none}
#shiba .sleep~.z{animation:z 3s linear infinite}
@keyframes breathe{50%{transform:scale(1.02,1.035)}}
@keyframes wag{from{transform:rotate(-9deg)}to{transform:rotate(12deg)}}
@keyframes hop{40%{transform:translateY(-14px)}}
@keyframes z{15%{opacity:1}to{opacity:0;transform:translate(-14px,-40px) scale(1.7)}}
@media(prefers-reduced-motion:reduce){#shiba *{animation:none!important;transition:none!important}#shiba .sleep~.z{opacity:1}}`;
document.head.append(Object.assign(document.createElement("style"),{textContent:css}));
const box=document.createElement("div");box.id="shiba";
box.innerHTML=`<span class="say" role="status" lang="ja"></span><button type="button" class="dog" aria-label="Pet the Shiba">${svg}</button><span class="z" aria-hidden="true">Z z</span><button type="button" class="x" aria-label="Hide the dog">×</button>`;
const back=Object.assign(document.createElement("button"),{id:"shibaBack",type:"button",textContent:"🐕",ariaLabel:"Show the dog"});
document.body.append(box,back);
const q=s=>box.querySelector(s),dog=q(".dog"),say=q(".say"),x=q(".x");
const show=on=>{box.hidden=!on;back.hidden=on;try{localStorage.shiba=on?"":"off"}catch{}};
let off=false;try{off=localStorage.shiba=="off"}catch{}
show(!off);x.onclick=()=>show(false);back.onclick=()=>show(true);
let state="",timer,sayT,last=Date.now(),taps=0;
const talk=t=>{say.textContent=t;clearTimeout(sayT);sayT=setTimeout(()=>say.textContent="",1800)};
const act=(s,ms)=>{clearTimeout(timer);dog.classList.remove("happy","tilt","stretch","yawn","sleep","ear");void dog.offsetWidth;state=s;if(s)dog.classList.add(s);if(ms)timer=setTimeout(()=>act(""),ms)};
dog.onclick=()=>{
 last=Date.now();
 if(state=="sleep"){act("tilt",1500);return talk("あ！おきた！")}
 const [s,t,ms]=[["happy","わん！",1400],["tilt","なに？",1600],["stretch","のびー",2600],["happy","がんばって！",1600]][taps++%4];
 act(s,ms);talk(t);
};
const wake=e=>{last=Date.now();if(state=="sleep"&&!(e.target instanceof Node&&box.contains(e.target)))act("yawn",1400)};
["pointerdown","keydown","scroll","pointermove"].forEach(n=>addEventListener(n,wake,{passive:true}));
/* watching: eyes and head follow the pointer or finger */
const look=e=>{
 if(state=="sleep")return;
 const r=dog.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height*.35,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/150);
 box.querySelectorAll(".open").forEach(g=>g.setAttribute("transform",`translate(${dx/d*k*4} ${dy/d*k*3})`));
};
addEventListener("pointermove",look,{passive:true});addEventListener("pointerdown",look,{passive:true});
const blink=()=>{dog.classList.add("blink");setTimeout(()=>dog.classList.remove("blink"),130)};
(function blinking(){setTimeout(()=>{blink();if(Math.random()<.2)setTimeout(blink,280);blinking()},2000+Math.random()*4000)})();
(function antics(){setTimeout(()=>{
 if(!state&&!document.hidden){const [s,ms]=[["tilt",1500],["ear",700],["stretch",2800],["yawn",1800],["happy",1100]][Math.random()*5|0];act(s,ms)}
 antics()},9000+Math.random()*12000)})();
setInterval(()=>{if(state!="sleep"&&Date.now()-last>40000)act("sleep")},2000);
})();
