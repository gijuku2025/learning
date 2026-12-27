/* Hand-scrawled geography doodles behind Independent Study.
   Add <script src="doodles.js"></script> before </body>. Delete that line to remove. */
(()=>{
const K="#071e3d",B="#1256e8",G="#0b8f62",Y="#ffd83d",R="#e8364f",O="#ff8a1f";
const p=(d,c=K,f="none",w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}"/>`;
const t=(x,y,s,c=K,z=24)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}">${s}</text>`;
/* [left %, top %, width px, motion, drawing] : drawings use a 120×120 box */
const D=[
 /* globe */
 [-1,27,130,"boil",p("M14 20L102 12L110 98L20 108Z","none",Y,0)+p("M60 14C92 12 110 36 106 64C102 94 78 108 54 104C26 100 12 78 15 52C19 28 36 15 66 16")+p("M58 16C36 40 38 84 58 104M62 15C86 36 84 82 60 104M16 56C44 66 80 50 106 60",B)+t(20,119,"EQUATOR",K,18)+p("M18 113L104 110",R)],
 /* compass */
 [90,24,110,"spin",p("M60 20C85 18 103 38 101 62C99 86 80 101 57 99C34 97 19 80 20 58C22 37 37 22 64 21")+p("M60 6L70 52L60 60L50 51Z",K,R)+p("M60 114L51 68L60 60L69 69Z",K,B)+p("M8 61L51 51M112 58L70 69",O,"none",6)+t(74,20,"北")],
 /* volcano */
 [-1,66,140,"boil",p("M8 108L44 48L56 56L66 44L76 52L112 106Z",K,O)+p("M46 52L52 74L60 58L66 82L74 54",R,"none",6)+p("M10 112L114 110")+t(84,44,"山",R,28)+`<g class="puff">${p("M58 34C46 30 50 16 62 20C66 8 84 12 80 24C92 28 82 40 70 34C68 42 56 42 58 34")}</g>`],
 /* sun */
 [89,50,105,"spin",p("M60 36C76 34 88 48 85 63C82 80 66 88 52 83C37 78 32 62 38 49C43 39 52 35 66 37",K,Y)+p("M60 24V6M84 34L100 20M95 60L115 62M85 86L98 100M58 96L60 115M36 86L20 101M25 60L5 57M36 36L22 21",O,"none",5)],
 /* waves */
 [88,78,140,"drift",p("M4 40Q18 20 32 40T60 40T88 38T116 40",B,"none",6)+p("M10 66Q24 48 38 66T66 64T94 66T114 62",B)+p("M2 90Q18 74 32 90T62 90T92 88",G)+t(46,116,"海",B,26)],
 /* island */
 [42,87,120,"sway",p("M12 100C30 76 86 74 108 100Z",K,Y)+p("M58 82C62 66 60 48 68 34","#8a4b12","none",7)+p("M68 34C54 18 38 24 30 38C44 32 56 32 68 34C62 14 78 6 92 12C80 16 72 24 68 34C86 22 102 32 104 48C92 36 80 34 68 34",K,G,3)+p("M4 108Q20 100 34 108T66 108T98 108T116 106",B)],
 /* arrows */
 [1,48,90,"drift",p("M16 40L96 34M80 20L100 34L82 50",R,"none",6)+p("M104 84L24 88M40 72L20 88L42 102",B,"none",6)+t(46,68,"東西")]
];
const css=document.createElement("style");
css.textContent=`
#doodles{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
#doodles svg{position:absolute;overflow:visible;stroke-linecap:round;stroke-linejoin:round;font-family:"Zen Kaku Gothic New",sans-serif;font-weight:700;opacity:.8}
#doodles .boil{animation:boil .9s steps(1) infinite}
#doodles .spin{animation:spin 40s linear infinite}
#doodles .drift{animation:drift 7s ease-in-out infinite alternate}
#doodles .sway{transform-origin:50% 100%;animation:sway 5s ease-in-out infinite alternate}
#doodles .puff{animation:puff 3.5s ease-out infinite}
#doodles .plane{left:0;top:38%;animation:fly 32s linear infinite}
@keyframes boil{33%{transform:translate(1px,-1px) rotate(.8deg)}66%{transform:translate(-1px,1px) rotate(-.8deg)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes drift{to{transform:translateX(12px)}}
@keyframes sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
@keyframes puff{from{transform:translateY(8px);opacity:0}30%{opacity:1}to{transform:translateY(-22px);opacity:0}}
@keyframes fly{from{transform:translate(-200px,80px)}to{transform:translate(110vw,-120px)}}
@media(min-width:700px){main{padding-left:76px;padding-right:76px}}
@media(max-width:699px){#doodles svg{scale:.7;opacity:.5}}
@media(prefers-reduced-motion:reduce){#doodles *,#doodles svg{animation:none!important}#doodles .plane{display:none}}`;
const svg=(w,body,cls,style="")=>`<svg class="${cls}" viewBox="0 0 120 120" width="${w}" height="${w}" style="${style}">${body}</svg>`;
const plane=p("M20 62L108 34L76 94L60 72Z",K,"#fff")+p("M60 72L108 34M60 72L58 92L68 82")+p("M-70 92C-45 72 -20 92 12 68",R,"none",4).replace("/>",' stroke-dasharray="6 12"/>');
const box=document.createElement("div");
box.id="doodles";box.ariaHidden="true";
box.innerHTML=D.map(([x,y,w,m,body])=>svg(w,body,m,`left:${x}%;top:${y}%`)).join("")+svg(90,plane,"plane");
document.head.append(css);document.body.append(box);
})();
