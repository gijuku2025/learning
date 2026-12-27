/* Geography mural behind Independent Study.
   Loaded by <script src="doodles.js"></script> before </body>. */
(()=>{
const K="#071e3d",B="#1256e8",G="#0b8f62",Y="#ffd83d",R="#e8364f",O="#ff8a1f";
/* p: drawn line, f: flat rough block, t: word */
const p=(d,c=K,w=3,f="none")=>`<path class="ln" pathLength="1" d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const f=(d,c,o=.85)=>`<path class="fl" d="${d}" fill="${c}" opacity="${o}"/>`;
const t=(x,y,s,c=K,z=22)=>`<text class="fl" x="${x}" y="${y}" font-size="${z}" fill="${c}">${s}</text>`;

/* [left %, top %, width, viewBox w, viewBox h, drawing, class] */
const ART=[
 /* centrepiece: lopsided globe and continents */
 [14,30,"min(72vw,640px)",300,280,
  f("M30 50L180 22L196 170L48 190Z",B,.5)+f("M150 110L278 96L262 236L140 222Z",Y,.7)+
  p("M150 30C224 26 268 82 260 148C254 218 200 256 138 250C74 244 34 196 40 130C46 68 90 34 164 34",K,5)+
  p("M148 32C96 80 98 196 140 250M156 32C208 84 204 196 142 249M43 118C100 140 200 120 259 128M58 190C110 208 190 200 244 186",K,2)+
  p("M70 76L98 62L126 70L118 92L134 104L108 116L100 142L82 128L86 108L64 98Z",K,3,G)+
  p("M118 150L140 146L156 164L146 186L132 214L124 190L110 170Z",K,3,O)+
  p("M172 70L206 62L244 90L232 112L206 104L214 134L190 150L176 122L188 100L168 94Z",K,3,G)+
  p("M218 188L242 180L252 196L232 208Z",K,3,R)+
  t(96,272,"EQUATOR",K,26)+p("M92 264L212 258",R,5)+t(246,44,"地球",R,28)+p("M236 34C240 8 306 12 298 38C292 60 238 58 240 36",K,2)+
  p("M62 192L60 230M70 190L71 214",B,5)+p("M20 232L52 214M22 244L60 222M28 252L56 236",K,1.5),"centre"],
 /* mountain cross-section and volcano */
 [-3,70,"min(36vw,280px)",200,160,
  f("M8 74L150 62L162 150L16 156Z",O,.6)+p("M6 146L50 66L68 82L96 34L112 44L130 36L194 146Z",K,4,"#fff")+
  p("M34 108Q90 92 172 110M20 128Q100 112 184 130",G,4)+p("M108 46L116 90L104 108L122 146",R,7)+t(14,44,"山",R,34)+p("M54 30L90 22",K,2)+t(132,86,"3776m",K,14)+
  `<g class="puff">${p("M108 30C92 26 96 6 114 14C120-2 146 4 138 18C154 24 140 40 126 32C122 40 108 38 108 30",K,3,"#fff")}</g>`],
 /* climate symbols */
 [80,30,"min(22vw,170px)",120,200,
  f("M14 18L104 8L110 190L20 184Z",Y,.55)+p("M60 16C76 14 84 30 76 42C66 56 42 48 46 32C48 22 54 18 66 18M60 4V9M86 30H100M22 30H36M80 50L90 60M40 50L30 60",O,4)+
  p("M32 96C16 92 24 74 40 80C42 64 72 64 74 80C92 72 102 96 82 98Z",K,3,"#fff")+p("M40 106L34 118M58 106L52 120M76 106L70 118",B,5)+
  p("M62 132V168M46 141L78 159M78 141L46 159",B)+p("M24 196V176Q12 176 14 164M24 184Q36 184 34 170M10 197L52 194",G,5)+t(72,192,"気候",K,18)],
 /* compass */
 [1,31,"min(17vw,125px)",120,120,
  `<g class="spin">${p("M60 20C85 18 103 38 101 62C99 86 80 101 57 99C34 97 19 80 20 58C22 37 37 22 64 21",K,4,"#fff")+p("M60 6L70 52L60 60L50 51Z",K,3,R)+p("M60 114L51 68L60 60L69 69Z",K,3,B)+p("M8 61L51 58M112 59L70 62",O,5)}</g>`+t(76,18,"北")],
 /* wind arrows and latitude lines */
 [68,68,"min(36vw,280px)",200,150,
  f("M22 26L188 14L180 118L34 130Z",G,.5)+p("M12 34Q100 22 190 30M8 70Q100 60 192 66M14 106Q100 98 186 102",K,2)+
  p("M24 52C70 30 110 74 168 44M150 40L170 43L160 60",R,6)+p("M176 88C130 68 90 112 30 88M48 82L28 87L38 105",B,6)+
  t(150,126,"35°N",K,18)+t(22,22,"かぜ",B,18)+t(60,144,"SOUTH?",K,18)+p("M56 140L132 135",R,4)],
 /* sea */
 [30,88,"min(40vw,320px)",220,80,
  f("M6 28L214 14L206 74L14 70Z",B,.75)+p("M8 30Q24 8 42 30T78 30T114 28T150 28T186 26T214 22","#fff",5)+p("M20 56Q34 40 50 56T82 54T114 54",K)+t(150,62,"海",Y,34)+p("M142 50C144 22 196 24 190 52C186 76 140 74 143 50","#fff",2)],
 /* scratches, drips, red block */
 [83,55,"min(17vw,130px)",100,130,
  f("M16 14L88 6L92 62L22 70Z",R,.75)+p("M34 64V108M56 62V90M76 62V122",R,5)+p("M8 84L40 116M16 80L50 112M24 76L58 106",K,2)+t(30,48,"川","#fff",36)]
];

const css=document.createElement("style");
css.textContent=`
#mural{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
#mural svg,.scrawl{position:absolute;overflow:visible;stroke-linecap:round;stroke-linejoin:round;font:700 16px "Zen Kaku Gothic New",sans-serif}
#mural .art{height:auto;opacity:.38;transition:opacity .4s}
#mural .centre{opacity:.1}
#mural.home .art{opacity:.95}#mural.home .centre{opacity:.75}
#mural.draw .ln{stroke-dasharray:1;animation:draw 1.8s ease-out both}
#mural.draw .fl{animation:show .8s 1.4s both}
#mural.draw path.ln:not([fill=none]){animation:draw 1.8s ease-out both,fill 1s 1.2s both}
#mural .spin{transform-origin:60px 60px;animation:spin 40s linear infinite}
#mural .puff{animation:puff 4s ease-out infinite}
#mural .plane{left:0;top:42%;width:90px;height:90px;animation:fly 34s linear infinite}
.grid button:disabled{opacity:1;color:#8494ab}
.scrawl{position:fixed;width:90px;height:90px;pointer-events:none;z-index:1;animation:pop 1.6s forwards}
@media(min-width:700px){main{padding-left:76px;padding-right:76px}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes fill{from{fill-opacity:0}}
@keyframes show{from{opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes puff{0%{transform:translateY(8px);opacity:0}30%{opacity:1}100%{transform:translateY(-24px);opacity:0}}
@keyframes fly{0%{transform:translate(-200px,80px)}60%,100%{transform:translate(110vw,-140px)}}
@keyframes pop{0%{opacity:0;scale:.4}15%{opacity:1;scale:1.1}70%{opacity:1;scale:1}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){#mural *,#mural svg{animation:none!important}#mural .plane{display:none}.scrawl{animation-name:show;animation-direction:reverse;scale:1}}`;

const box=document.createElement("div");
box.id="mural";box.ariaHidden="true";box.className="draw";
box.innerHTML=ART.map(([x,y,w,vw,vh,body,c=""])=>`<svg class="art ${c}" viewBox="0 0 ${vw} ${vh}" style="left:${x}%;top:${y}%;width:${w}">${body}</svg>`).join("")+
 `<svg class="art plane" viewBox="0 0 120 120"><path d="M-70 92C-45 72-20 92 12 68" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="6 12"/><path d="M20 62L108 34L76 94L60 72Z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M60 72L108 34M60 72L58 92L68 82" fill="none" stroke="${K}" stroke-width="3"/></svg>`;
document.head.append(css);document.body.append(box);
setTimeout(()=>box.classList.remove("draw"),3200);

/* bold on the chapter page, faded everywhere else */
const app=document.getElementById("app");
const onHome=()=>!!app.querySelector("header");
const sync=()=>box.classList.toggle("home",onHome());
new MutationObserver(sync).observe(app,{childList:true});sync();

/* tap an empty patch of wall on the chapter page */
const MARKS=[
 p("M45 8L55 34L84 34L61 52L71 82L45 64L19 80L29 52L8 33L36 34Z",K,4,Y),
 p("M10 70C30 20 60 80 78 22M60 26L79 19L84 40",R,7),
 ...[["森",G],["空",B],["島",O],["湖",B]].map(([k,c])=>t(20,62,k,c,52)+p("M46 6C86 4 92 80 46 82C4 84 2 12 56 9",K,3))
];
let n=Math.random()*MARKS.length|0;
document.addEventListener("click",e=>{
 if(!onHome()||!e.target.matches("html,body,#app,main,.grid,.row"))return;
 const s=document.createElement("div");
 s.innerHTML=`<svg class="scrawl" viewBox="0 0 90 90" style="left:${e.clientX-45}px;top:${e.clientY-45}px">${MARKS[n++%MARKS.length]}</svg>`;
 const m=s.firstChild;document.body.append(m);setTimeout(()=>m.remove(),1600);
});
/* iPad Safari only sends taps to the document from elements with a click handler */
app.style.minHeight="100vh";app.onclick=()=>{};
})();
