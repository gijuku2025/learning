/* Shiba companion: add <script src="shiba.js"></script> before </body> */
(()=>{
const O="#f29a35",K="#cf6f1f",H="#ffc873",C="#fff6e6",D="#3b1f14",S=`stroke="${D}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const E=(x,y,rx,ry,f,x2="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${x2}/>`;
const P=(d,f="none",x="")=>`<path d="${d}" fill="${f}" ${S} ${x}/>`;
const N='fill="none" stroke-linecap="round"';
const eye=x=>`${E(x,74,11,13,D)}${E(x,79,7,6,"#8a4a22")}${E(x,73,5,7,"#1c0d07")}${E(x+4,68,4,4.5,"#fff")}${E(x-4,80,2,2,"#fff")}`;
const head=`<g class="head">
<g class="earL">${P("M54 66Q40 26 54 6Q82 16 96 40Z",O)}<path d="M58 52Q51 30 58 19Q73 27 82 41Z" fill="#ff9d8a"/><path d="M62 50L62 34L74 45Z" fill="${C}"/></g>
<g>${P("M146 66Q160 26 146 6Q118 16 104 40Z",O)}<path d="M142 52Q149 30 142 19Q127 27 118 41Z" fill="#ff9d8a"/><path d="M138 50L138 34L126 45Z" fill="${C}"/></g>
${P("M100 32C142 32 160 54 159 80L172 92L158 95L164 108L147 107C136 118 120 122 100 122S64 118 53 107L36 108L42 95L28 92L41 80C40 54 58 32 100 32Z",O)}
<path d="M144 50Q160 72 154 96Q146 110 124 117Q146 96 144 50Z" fill="${K}"/>
<path d="M60 54Q70 40 90 37" stroke="${H}" stroke-width="7" ${N}/>
<path d="M43 92C54 78 76 90 88 76Q100 62 112 76C124 90 146 78 157 92C148 110 126 119 100 119S52 110 43 92Z" fill="${C}"/>
${E(78,54,8,5,C)}${E(122,54,8,5,C)}
${E(58,92,9,5,"#ff8f7a",'opacity=".7"')}${E(142,92,9,5,"#ff8f7a",'opacity=".7"')}
<g class="open"><g class="eyes">${eye(77)}${eye(123)}</g></g>
<g class="joy">${P("M66 78Q77 62 88 78")}${P("M112 78Q123 62 134 78")}</g>
<g class="shut">${P("M66 74Q77 84 88 74")}${P("M112 74Q123 84 134 74")}</g>
${P("M90 87Q100 82 110 87Q108 95 100 97Q92 95 90 87Z",D)}${E(96,87,3,1.8,"#fff")}
${P("M84 100Q92 108 100 98Q108 108 116 100")}
<g class="tongue">${P("M93 104Q92 118 100 118T107 104Q100 100 93 104Z","#ff6f86")}</g>
<g class="mouth">${E(100,108,9,11,D)}</g></g>`;
const bandana=`<g>${P("M62 108Q100 126 138 108Q130 140 100 168Q70 140 62 108Z","#1256e8")}<circle cx="100" cy="139" r="13" fill="none" stroke="#fff" stroke-width="2.5"/><text x="100" y="144.5" text-anchor="middle" font-size="16" font-weight="700" font-family="'Zen Kaku Gothic New','Hiragino Sans',sans-serif" fill="#fff">ゆ</text></g>`;
const svg=`<svg viewBox="0 0 200 190" aria-hidden="true">
${E(100,180,70,7,"#071e3d22")}
<g class="sit">
<g class="tail">${P("M136 164C192 172 200 106 162 102C136 100 134 134 156 134C170 138 162 156 136 144Z",O)}<path d="M162 110C182 112 188 132 178 148" stroke="${C}" stroke-width="10" ${N}/></g>
<g class="body">${P("M100 100C68 100 56 140 58 162Q60 180 76 180H124Q140 180 142 162C144 140 132 100 100 100Z",O)}
<path d="M126 124Q142 152 134 174L122 178Q134 152 126 124Z" fill="${K}"/>${E(100,148,24,30,C)}
${P("M70 158Q52 160 58 180")}${P("M130 158Q148 160 142 180")}
${E(83,176,16,11,C,S)}${E(117,176,16,11,C,S)}${P("M78 180V185M88 180V185M112 180V185M122 180V185")}</g>${bandana}${head}</g>
<g class="bow">
<g class="tail">${P("M160 90C146 46 200 40 194 72C190 94 168 86 176 70Q166 66 172 90Z",O)}</g>
${P("M66 128C100 124 126 82 164 82Q194 94 180 126L184 180H160L152 140C130 140 108 168 78 168Z",O)}
<path d="M178 100Q188 116 178 132L182 176H172L168 126Z" fill="${K}"/>
${P("M80 150L30 168Q10 184 36 184H58L104 162Z",C)}${E(171,179,16,8,C,S)}
<g transform="translate(-2 62) scale(.82)">${bandana}${head}</g></g>
</svg>`;
const css=`
#shiba{position:fixed;right:max(6px,env(safe-area-inset-right));top:max(6px,env(safe-area-inset-top));z-index:4;width:var(--dw);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
:root{--dw:clamp(120px,18vw,165px)}
@media(min-width:600px){main{padding-right:max(16px,calc(var(--dw) + 12px - max(0px,(100vw - 832px)/2)))}header{padding-right:calc(var(--dw) + 20px)}}
#shiba button{all:unset;display:block;width:100%;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#shiba button:focus-visible{outline:3px solid #ffd83d;border-radius:20px}
#shiba svg{display:block;width:100%;overflow:visible}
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
box.innerHTML=`<span class="say" role="status" lang="ja"></span><button type="button" class="dog" aria-label="Pet the Shiba">${svg}</button><span class="z" aria-hidden="true">Z z</span>`;
document.body.append(box);
const q=s=>box.querySelector(s),dog=q(".dog"),say=q(".say");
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
