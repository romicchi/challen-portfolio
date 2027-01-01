// Site-wide CSS: colors, and every animation. It is added to each page in app/+html.tsx.
// Bone, ink, navy and neon green come from the masked skull artwork. The other four colors are its spray paint.
export const css = `
:root{--bg:#0c0c10;--panel:#15151f;--line:#2c2c3a;--text:#edede8;--muted:#b3b4ba;--accent:#9be82f;--edge:#6b6c7c;--bone:#d6d6d1;--mask:#171724;--neon:#9be82f;
--lime:#9be82f;--coral:#ff6b5e;--violet:#9d80ff;--sun:#ffc42e;--sky:#3fbcff;--pop:cubic-bezier(.2,1.35,.4,1);--out:cubic-bezier(.2,.8,.2,1);color-scheme:dark}
:root[data-theme=light]{--bg:#dededa;--panel:#ebebe7;--line:#b9b9b4;--text:#12121c;--muted:#43444d;--accent:#2c6409;--edge:#7b7c84;--bone:#f2f2ee;color-scheme:light}
body{background:var(--bg)}
#nav-button{display:none}
a:focus-visible,button:focus-visible,[role=button]:focus-visible,[role=link]:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
button{font:inherit}

/* Shapes behind the portrait and the page titles */
.shards{position:absolute;inset:0;pointer-events:none}
.shard{position:absolute;transition:left .8s var(--pop),top .8s var(--pop),width .8s var(--pop),rotate .8s var(--pop);translate:calc(var(--mx,0)*var(--d)*1px) calc(var(--my,0)*var(--d)*1px)}
.shard>i{display:block;width:100%;aspect-ratio:1;transition:background-color .5s}
#portrait img{translate:calc(var(--mx,0)*-7px) calc(var(--my,0)*-3px)}
#shuffle{position:absolute;inset:0;background:none;border:0;padding:0;cursor:pointer}

/* Links and buttons */
[data-btn]{transition:transform .25s var(--pop),background-color .2s}
[data-btn]:active{transform:scale(.96)!important}
[data-nav]{background:linear-gradient(var(--c),var(--c)) 0 calc(100% - 5px)/0 3px no-repeat;transition:background-size .3s var(--out),color .2s}
[data-nav=on]{background-size:100% 3px}

/* Project covers: a screenshot resting on its own color */
.plate{position:relative;overflow:hidden;aspect-ratio:1.55;border-radius:4px;background:var(--c)}
.plate>div{position:absolute;left:9%;top:13%;width:100%;rotate:-4deg;transform-origin:0 100%;transition:rotate .5s var(--pop),translate .5s var(--pop),scale .5s var(--pop);box-shadow:0 0 0 3px #12121c;border-radius:4px;overflow:hidden}

/* Tags */
[data-tag]{transition:background-color .2s,transform .3s var(--pop)}
@media(hover:hover){
[data-btn]:hover{transform:translateY(-3px) rotate(-1.5deg)}
[data-nav]:hover{background-size:100% 3px;color:var(--text)!important}
a:hover .plate>div,.plate:hover>div{rotate:0deg;translate:-4% -7%;scale:.93}
[data-tag]:hover{background-color:var(--c)!important;transform:translateY(-3px) rotate(-2deg)}
[data-tag]:hover *{color:#12121c!important}
}

/* The report that went from 30 minutes to 2 */
.bars{display:flex;gap:clamp(2px,.5vw,6px);height:120px;align-items:flex-end}
.bars i{flex:1;height:100%;background:#12121c;transform-origin:50% 100%;transition:transform .45s var(--out),opacity .45s;border-radius:2px}
.bars i.gone{transform:scaleY(.06);opacity:.35}
#again{background:none;border:2px solid #12121c;border-radius:4px;min-height:44px;padding:0 18px;color:#12121c;font:16px HankenGrotesk_600SemiBold;cursor:pointer}
#again:hover{background:#12121c;color:#9be82f}

/* Scroll progress under the header */
#progress{position:absolute;left:0;right:0;bottom:-3px;height:4px;transform-origin:0 50%;transform:scaleX(var(--p,0));background:linear-gradient(90deg,var(--coral) 20%,var(--sun) 20% 40%,var(--lime) 40% 60%,var(--sky) 60% 80%,var(--violet) 80%)}
#wipe{position:fixed;inset:0;z-index:9;pointer-events:none;overflow:hidden;display:none}

@media(prefers-reduced-motion:no-preference){
.shard>i{animation:fly .9s var(--pop) backwards;animation-delay:calc(var(--i)*70ms)}
@keyframes fly{from{opacity:0;transform:translate(var(--fx),var(--fy)) rotate(140deg) scale(.2)}}
[data-word]{display:inline-block;animation:word .7s var(--pop) backwards;animation-delay:calc(var(--i)*55ms)}
@keyframes word{from{opacity:0;transform:translateY(.7em) rotate(6deg)}}
#portrait img{animation:rise .8s var(--out) .1s backwards}
@keyframes rise{from{transform:translateY(40%)}}
.js [data-in=no] [data-tag]{opacity:0;transform:scale(.4) rotate(-14deg)}
[data-in=yes] [data-tag]{animation:tag .5s var(--pop) backwards;animation-delay:calc(var(--i)*45ms)}
@keyframes tag{from{opacity:0;transform:scale(.4) rotate(-14deg)}}
.js [data-in=no] .plate>div{translate:0 90%;rotate:12deg}
[data-in=yes] .plate>div{transition-duration:.75s}
#wipe{display:block}
#wipe i{position:absolute;top:0;bottom:0;left:-20%;width:150%;transform:skewX(-14deg);animation:wipe .6s cubic-bezier(.6,0,.2,1) forwards}
#wipe i+i{animation-delay:.07s;z-index:-1}
@keyframes wipe{to{transform:translateX(115%) skewX(-14deg)}}
}
@media(prefers-reduced-motion:reduce){.shard,.shard>i,.plate>div,[data-btn],[data-tag],[data-nav],.bars i{transition:none!important}.shard,#portrait img{translate:none}}

@media(max-width:820px){#nav-wide{display:none}#nav-button{display:flex}
#title-shards{opacity:0}#page-title{padding-right:24px!important}}
@media(min-width:821px) and (max-width:1100px){#portrait{width:390px!important}#portrait-img{width:340px!important;left:25px!important;top:120px!important}#title-shards{opacity:0}#page-title{padding-right:48px!important}}
@media(min-width:821px){#nav-small,[data-only=phone]{display:none!important}}

/* Phone layout. Below 820px the home page opens on the portrait, and the headline and both buttons fit on the first screen. */
@media(max-width:820px){
[data-only=wide]{display:none!important}

/* Header: one line, with touch targets of at least 44px */
#header-row{min-height:56px!important;padding-right:8px!important}
#header-row>a{line-height:44px!important}
#theme-button,#nav-button{border-color:transparent!important;min-width:44px;min-height:44px!important}
#nav-small a{line-height:48px!important;font-size:18px!important}

/* First screen: the portrait gives up height on short phones so that the buttons stay in view */
#home{padding-top:0!important;gap:44px!important}
#hero,#closing,#report-panel{margin-left:-20px;margin-right:-20px;border-radius:0!important}
#hero-top{flex-direction:column!important}
#portrait{order:-1;width:100%!important;height:clamp(232px,calc(100svh - 336px),min(90vw,400px))!important}
#portrait .shards{left:50%;right:auto;top:-8%;bottom:auto;width:min(124vw,560px);height:min(117vw,528px);margin-left:max(-62vw,-280px)}
#portrait-img{--w:min(103vw,458px);width:var(--w)!important;left:50%!important;top:2px!important;margin-left:calc(var(--w)*-.508)}
#hero-copy{flex:none!important;gap:12px!important;margin-top:-36px;padding:54px 20px 0!important;background:var(--mask);clip-path:polygon(0 36px,50% 0,100% 36px,100% 100%,0 100%)}
#hero-copy h1{color:#f2f2ee!important;font-size:clamp(29px,9.4vw,44px)!important;line-height:1.06!important}
#hero-foot{margin-top:0!important;padding:18px 20px 22px!important;clip-path:none!important}
#hero-foot>[data-only]{max-width:100%}
#closing{padding:72px 20px 8px!important;clip-path:polygon(0 36px,50% 0,100% 36px,100% 100%,0 100%)}
[data-cta]{width:100%;max-width:480px;flex-wrap:nowrap!important;gap:10px!important}
[data-cta]>*{flex:1 1 0!important;align-items:center;padding-left:6px!important;padding-right:6px!important;min-height:50px!important}
[data-cta]>*+*{flex-grow:1.35!important}

/* Sections sit straight on the background instead of in boxes */
[data-panel]{background-color:transparent!important;border-radius:0!important;padding:0!important}
[data-panel] h2{font-size:28px!important;line-height:32px!important}
[data-panel=about] *{color:var(--muted)!important}
[data-panel=about] h2{color:var(--text)!important}
[data-panel=about] a{color:var(--accent)!important}
#exp-about{display:contents!important}
#skills{order:1}#about{order:2}#closing{order:3}

/* The report panel: the number beside its bars */
#report-panel{padding:32px 20px 30px!important}
#report{display:grid!important;grid-template-columns:auto 1fr;gap:20px!important;align-items:end}
#report>div:first-child{display:contents!important}
#report-number{min-width:0!important}
#report-number>*{font-size:104px!important}
#report-text{grid-column:1/-1;grid-row:2;max-width:none!important}
#report .bars{grid-column:2;grid-row:1;height:80px;gap:2px}
#again{grid-column:1/-1;grid-row:3;justify-self:start;min-height:46px}

#footer{padding-top:32px!important}
#footer[data-home=yes]{background:var(--mask)}
#footer[data-home=yes] *{color:#c9cad0!important}
}
`;
