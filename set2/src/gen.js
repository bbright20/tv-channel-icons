const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const icon={1:'moon-stars',2:'rocket',3:'plane',4:'baby-carriage',5:'burger',6:'radioactive',7:'flame',8:'flask',9:'flag',10:'ghost-2',11:'eye',12:'cactus',13:'ufo',14:'fingerprint',15:'mood-crazy-happy',16:'bowl-spoon',17:'armchair',18:'tank',19:'sword',20:'camera-selfie',21:'spy',22:'home-heart',30:'wand',31:'bolt',32:'skull',33:'robot',34:'flower',40:'bomb',41:'microphone-2',42:'pumpkin-scary',43:'planet',44:'heart-rate-monitor',45:'urgent',46:'hearts',47:'balloon',48:'palette',49:'mountain',50:'medal',51:'book',52:'movie',53:'masks-theater',54:'fish',55:'device-tv-old',60:'burger',61:'horse-toy',62:'sunglasses',63:'building-skyscraper',64:'map-search',65:'phone',66:'car',67:'karate',68:'diamond',69:'spider',70:'steering-wheel',71:'crown',80:'sparkles',81:'building-castle',82:'shield',83:'hammer',84:'infinity'};
icon[60]='star';
const ch=fs.readFileSync('channel-list.txt','utf8').trim().split('\n').map(l=>{const m=l.match(/^(\d+) - ([^:]+):/);return {n:+m[1],name:m[2]}});
const svg=n=>fs.readFileSync(`node_modules/@tabler/icons/icons/outline/${n}.svg`,'utf8').replace(/<svg[^>]*>/,'').replace('</svg>','');
const font=fs.readFileSync('node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2').toString('base64');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:300,height:200},deviceScaleFactor:2.5});
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
for(const [i,c] of ch.entries()){const ov={7:355,10:275,12:28,21:225,32:350,42:15,46:330,61:205,80:195,81:265,82:0,84:285};const h=ov[c.n]??Math.round((i*137.508)%360);const ic=svg(icon[c.n]);
const html=`<html><head><style>@font-face{font-family:B;src:url(data:font/woff2;base64,${font})}
html,body{margin:0;background:transparent}
.c{position:relative;width:300px;height:200px;border-radius:26px;overflow:hidden;background:linear-gradient(135deg,hsl(${h},72%,50%),hsl(${(h+35)%360},78%,24%));box-shadow:inset 0 0 0 3px rgba(255,255,255,.18)}
.bg{position:absolute;right:-34px;bottom:-40px;width:190px;height:190px;transform:rotate(-14deg);opacity:.16}
.bg svg,.fg svg{width:100%;height:100%;stroke:#fff;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.fg{position:absolute;left:20px;top:18px;width:46px;height:46px;padding:9px;border-radius:50%;background:rgba(0,0,0,.25)}
.fg svg{stroke-width:2}
.num{position:absolute;right:18px;top:20px;font:30px B;color:rgba(255,255,255,.85);letter-spacing:1px}
.name{position:absolute;left:20px;right:20px;bottom:14px;height:100px;display:flex;align-items:flex-end}
.t{width:100%;font-family:B;color:#fff;line-height:.92;text-shadow:0 3px 0 rgba(0,0,0,.28);letter-spacing:.5px}
</style></head><body><div class=c><div class=bg><svg viewBox="0 0 24 24">${ic}</svg></div><div class=fg><svg viewBox="0 0 24 24">${ic}</svg></div><div class=num>${c.n}</div><div class=name><div class=t id=t>${c.name.toUpperCase()}</div></div></div>
<script>window.fit=()=>{let t=document.getElementById('t'),s=64;t.style.fontSize=s+'px';while((t.scrollWidth>260||t.offsetHeight>100)&&s>20){s-=2;t.style.fontSize=s+'px'}}</script></body></html>`;
await p.setContent(html);await p.evaluate(async()=>{await document.fonts.ready;fit()});await p.waitForTimeout(30);
await p.locator('.c').screenshot({path:path.join(out,`c${String(c.n).padStart(2,'0')}-wide.png`),omitBackground:true});}
await b.close();})();
