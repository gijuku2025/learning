/* Still murals behind Independent Study.
   mural-home.jpg = chapter page, mural-study.jpg = all other screens. */
(()=>{
const css=document.createElement("style");
css.textContent=`
body{background:#f6f0e1}
#mural{position:fixed;inset:0;z-index:-1;pointer-events:none;background:url(mural-study.jpg) center bottom/100% auto no-repeat;opacity:.7}
.panel{background:rgba(255,255,255,.6)}
#mural.ch1{background-image:url(mural-ch1.jpg);opacity:.6}
#mural.home{background-image:url(mural-home.jpg);opacity:1}
/* chapter screens fill the whole screen; the chapter page keeps its full picture */
#mural:not(.home){background-position:center;background-size:cover}
/* soften the top edge of the picture, mostly seen when the iPad is upright */
@media(orientation:portrait){#mural.home{-webkit-mask-image:linear-gradient(transparent calc(100% - 56.2vw),#000 calc(100% - 44vw));mask-image:linear-gradient(transparent calc(100% - 56.2vw),#000 calc(100% - 44vw))}}
.top{background:transparent}
.grid button:disabled{opacity:1;color:#8494ab}`;
const box=document.createElement("div");
box.id="mural";box.ariaHidden="true";
document.head.append(css);document.body.append(box);
const app=document.getElementById("app");
const sync=()=>{
 box.classList.toggle("home",!!app.querySelector("header"));
 box.classList.toggle("ch1",!!C&&ch===0); /* C and ch come from index.html */
};
new MutationObserver(sync).observe(app,{childList:true});sync();
})();
