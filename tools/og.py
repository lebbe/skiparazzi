# Draws the pictures that show up when someone shares the link: og.png and og-christmas.png.
# Run it after changing how the characters look: pip install playwright && playwright install chromium && python3 tools/og.py
import functools, http.server, pathlib, threading
from playwright.sync_api import sync_playwright

ROOT = str(pathlib.Path(__file__).resolve().parent.parent)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
JS = r"""async xmas => {
 await document.fonts.load('120px "Lilita One"'); const S = (await import('/js/skier.js')).default, Z = (await import('/js/paparazzo.js')).default, { shape, flat, put, line, oval, limb, INK } = await import('/js/art.js');
 document.getElementById('zz')?.remove(); const v = document.createElement('canvas'); v.id = 'zz'; v.width = 1200; v.height = 630; v.style = 'position:fixed;left:0;top:0;z-index:99'; document.body.append(v); const c = v.getContext('2d'); c.lineJoin = c.lineCap = 'round';
 const tree=(x,y,k,lit)=>put(c,x,y,k,0,()=>{flat(c,'M-14 0h28v-28h-28z','#7a3b2e');shape(c,'M0 -224L60 -124H36L80 -24H-80L-36 -124H-60Z','#17a08c',12);flat(c,'M0 -218L34 -164Q0 -142 -34 -164Z','#fff');if(lit){for(const [a,b,f] of [[-28,-140,'#ffe14d'],[14,-128,'#ff3fa4'],[-40,-50,'#ff7a1a'],[0,-68,'#c6ff2e'],[42,-46,'#ffe14d'],[-8,-34,'#ff3fa4']])oval(c,a,b,8,8,f,5);let d='';for(let i=0;i<10;i++){const r=i%2?11:27,a=i*Math.PI/5;d+=(i?'L':'M')+(r*Math.sin(a))+' '+(-228-r*Math.cos(a))}shape(c,d+'Z','#ffe14d',8)}});
 const text=(t,x,y,size,f,a=0,al='left')=>put(c,x,y,1,a,()=>{c.textAlign=al;c.font=size+'px "Lilita One",sans-serif';c.lineWidth=size*.21;c.strokeStyle=INK;c.strokeText(t,0,0);c.fillStyle=f;c.fillText(t,0,0)});
 const shade=(x,y,r)=>{c.fillStyle='#1c123526';c.beginPath();c.ellipse(x,y,r,r*.14,0,0,7);c.fill()};
 // powder thrown out of the turn, beside the outer ski
 const spray=(x,y,k)=>put(c,x,y,k,0,()=>{const q=[[-20,4,17],[-46,-4,22],[-76,-16,20],[-98,-36,14],[-60,-30,17],[-34,-20,16]];for(const [a,b,r] of q)oval(c,a,b,r,r,null,14);for(const [a,b,r] of q)oval(c,a,b,r,r,'#fff',0);line(c,'M-88 -8Q-50 20 -12 12','#cfdcf6',7);for(const [a,b,r] of [[-126,-54,8],[-104,-68,6],[-134,-28,5],[-78,-58,5]])oval(c,a,b,r,r,'#fff',7)});
 if(!xmas){
  c.fillStyle='#12c4c9';c.fillRect(0,0,1200,630);flat(c,'M0 330Q560 240 1200 350V630H0Z','#f7fbff');tree(88,420,1);tree(1150,430,.8);
  Z.draw(c,{...Z.POSES.snap,flash:1},1040,560,1.45,{line:4.4});
  shade(775,592,85);S.draw(c,{...S.STANCE.fly,heading:-24,hairUp:40,hairX:8,poleL:-30,poleR:24},775,512,390,{line:4.4,who:'him'});
  shade(420,532,100);S.draw(c,{...S.live({steer:.7,tuck:1,low:0}),hairX:-20,hairUp:22,mouth:'open',poleR:16},405,508,440,{line:4.4,who:'her'});spray(330,540,1);
  text('Skiparazzi',40,132,112,'#ee1c36',-3);return}
 const g=c.createLinearGradient(0,0,0,420);g.addColorStop(0,'#1b1a5e');g.addColorStop(1,'#4b5fc4');c.fillStyle=g;c.fillRect(0,0,1200,630);
 flat(c,'M0 400L150 250L290 390L450 230L640 400L820 260L980 390L1100 290L1200 380V630H0Z','#5f74d6');flat(c,'M150 250L186 288L150 278L118 284ZM450 230L494 276L450 262L414 268ZM820 260L858 296L820 286L786 292Z','#fff');
 flat(c,'M0 400Q560 330 1200 410V630H0Z','#f7fbff');flat(c,'M0 520Q400 470 760 540T1200 530V630H0Z','#dbe6fb');
 for(let i=0;i<64;i++){const x=(i*197+40)%1200,y=(i*131+20)%600;oval(c,x,y,3+i%4,3+i%4,'#ffffffcc',0)}
 tree(74,470,1.15,1);tree(1150,440,.85,1);
 S.star.hat=true;
 Z.draw(c,{...Z.POSES.snap,flash:1},1045,592,1.35,{line:4.4});
 // Santa, on skis
SANTA
 shade(280,556,85);S.draw(c,{...S.live({steer:.7,tuck:1,low:0}),hairX:-20,hairUp:22,mouth:'open',hairUp:8,poleL:-60,poleR:4},268,536,385,{line:4.4,who:'her'});spray(200,562,.8);
 shade(850,602,80);S.draw(c,{...S.STANCE.fly,heading:-24,hairUp:26,hairX:8,poleL:-22,poleR:8},850,540,360,{line:4.4,who:'him'});
 // a string of lights
 line(c,'M-10 18Q150 66 300 22T600 22T900 22T1210 18',INK,7);const f=['#ff3fa4','#ffe14d','#12c4c9','#c6ff2e','#ff7a1a'];for(let i=0;i<20;i++){const x=30+i*61,t=((x+10)%300)/300,y=22+(Math.floor((x+10)/300)%2?-1:1)*Math.sin(t*Math.PI)*16+12;oval(c,x,y,8,12,f[i%5],6)}
 text('Merry Christmas!',600,132,98,'#ee1c36',-1.5,'center');text('Skiparazzi',24,614,42,'#ffe14d',-3);
}"""
JS = JS.replace('SANTA', r""" put(c,585,596,1.06,0,()=>{
  c.fillStyle='#1c123522';c.beginPath();c.ellipse(0,2,170,16,0,0,7);c.fill();
  for(const s of [-1,1])put(c,s*40,-4,1,s*5,()=>{limb(c,[[-98,0],[96,0]],'#17803d',14,12);line(c,'M96 0Q116 -2 122 -16',INK,24);line(c,'M96 0Q116 -2 122 -16','#17803d',12)});
  shape(c,'M96 -250C160 -262 196 -190 178 -120C168 -84 110 -70 78 -92Z','#a8683a',12);line(c,'M108 -240Q140 -210 132 -150','#7f4a26',7);shape(c,'M96 -262C104 -290 134 -290 140 -262Z','#a8683a',11);shape(c,'M112 -286h34v-30h-34z','#12c4c9',9);line(c,'M129 -286v-30','#ffe14d',7); // the sack
  for(const s of [-1,1]){shape(c,`M${s*12} -70H${s*70}V-20H${s*12}Z`,'#d8182f',12);shape(c,`M${s*8} -34H${s*78}Q${s*88} 0 ${s*66} 2H${s*14}Q${s*4} -8 ${s*8} -34Z`,'#2a2338',11)}
  limb(c,[[88,-176],[136,-140],[108,-96]],'#d8182f',42,13);
  shape(c,'M-100 -66C-116 -150 -92 -222 0 -226C92 -222 116 -150 100 -66Q0 -46 -100 -66Z','#ee1c36',13);flat(c,'M100 -66C116 -150 92 -222 34 -224C74 -180 74 -110 60 -58Q82 -60 100 -66Z','#b20c35');
  shape(c,'M-108 -80Q0 -54 108 -80L106 -50Q0 -26 -106 -50Z','#fff',11);line(c,'M-101 -122Q0 -96 101 -122',INK,34);shape(c,'M-22 -128H22V-94H-22Z','#ffe14d',9);
  oval(c,104,-94,23,22,'#17803d',11);
  limb(c,[[-86,-180],[-142,-206],[-150,-268]],'#d8182f',42,13);line(c,'M-168 -270L-132 -266',INK,30);line(c,'M-168 -270L-132 -266','#fff',18);oval(c,-153,-296,25,25,'#17803d',11);
  put(c,0,-250,1,-3,()=>{ // face, beard, hat
   for(const s of [-1,1])oval(c,s*56,-4,11,14,'#f2b48c',9);oval(c,0,-10,56,54,'#f2b48c',12);
   shape(c,'M-58 -6C-84 40 -62 104 0 122C62 104 84 40 58 -6C46 20 26 22 0 18C-26 22 -46 20 -58 -6Z','#fff',12);line(c,'M-34 52Q-30 78 -14 92M34 52Q30 78 14 92M0 66V100','#c9d4ea',7);
   oval(c,0,36,18,15,'#7a1230',8);flat(c,'M-12 42Q0 34 12 42Q6 52 0 51Q-7 51 -12 42Z','#ff6f86');shape(c,'M0 14C-16 2 -40 10 -52 28C-34 38 -12 34 0 24C12 34 34 38 52 28C40 10 16 2 0 14Z','#fff',9);
   for(const s of [-1,1]){oval(c,s*22,-16,10,12,'#fff',6);oval(c,s*20,-14,5,6,INK,0);line(c,`M${s*10} -38Q${s*24} -46 ${s*36} -36`,'#fff',11);oval(c,s*40,4,10,7,'#ff8d92',0)}oval(c,0,2,15,13,'#ff7d6e',8);
   shape(c,'M-54 -42C-56 -92 -24 -132 16 -126C60 -120 98 -92 100 -40L80 -38C78 -58 66 -66 54 -42Z','#ee1c36',12);flat(c,'M54 -42C52 -76 36 -98 14 -106C24 -86 26 -60 22 -44Z','#b20c35');shape(c,'M-58 -58Q0 -78 58 -58Q72 -44 60 -30Q0 -50 -60 -30Q-72 -44 -58 -58Z','#fff',11);oval(c,90,-30,19,19,'#fff',11);
  })});""")
with sync_playwright() as p:
    g = p.chromium.launch().new_page(viewport={'width': 1200, 'height': 630}); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{srv.server_port}/?debug'); g.wait_for_timeout(500)
    for xmas, name in ((False, 'og.png'), (True, 'og-christmas.png')): g.evaluate(JS, xmas); g.wait_for_timeout(100); g.screenshot(path=f'{ROOT}/{name}')
