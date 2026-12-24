from playwright.sync_api import sync_playwright
import base64,io,sys,os
from PIL import Image,ImageDraw,ImageFilter
only=sys.argv[1].split(',') if len(sys.argv)>1 else None;os.makedirs('out',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1100,'height':1100});g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.goto('http://localhost:8140/icons.html');g.wait_for_function("document.title==='ok'",timeout=60000)
    for i in g.evaluate('IDS'):
        if only and i not in only:continue
        o=Image.open(io.BytesIO(base64.b64decode(g.evaluate('shot',i).split(',')[1]) if False else base64.b64decode(g.evaluate(f"shot('{i}')").split(',')[1]))).convert('RGBA')
        bb=o.getbbox()
        if bb[0]==0 or bb[1]==0 or bb[2]==1100 or bb[3]==1100:print('CLIPPED',i,bb)
        o=o.crop(bb);k=min(780/o.width,820/o.height);o=o.resize((round(o.width*k),round(o.height*k)),Image.LANCZOS)
        c=Image.new('RGBA',(960,960));w=o.width*.6;ImageDraw.Draw(c).ellipse((480-w/2,868,480+w/2,920),fill=(30,6,0,150));c=c.filter(ImageFilter.GaussianBlur(16));c.alpha_composite(o,((960-o.width)//2,896-o.height));c.resize((480,480),Image.LANCZOS).save(f'out/{i}.webp',quality=92,method=6)
    b.close()
if only:
  C=dict(hotel='#ff2d4b',emoji='#ffb020',cup='#ff9d00',guess='#ffd400');m=Image.new('RGB',(1060,1060),'#14101f')
  for n,i in enumerate(C):
    t=Image.new('RGB',(510,510),C[i]);q=Image.open(f'out/{i}.webp').convert('RGBA');t.paste(q,(15,15),q);m.paste(t,(13+(n%2)*524,13+(n//2)*524))
  m.save('../shots/Kaenks geaenderte Logos.png');sys.exit()
C=dict(x.split('=') for x in 'take=#ffb800 hotel=#ff2d4b draw=#ff7a3d wolf=#7c8cff vamp=#7c8cff five=#2ee6a6 esc=#29f0ff slf=#ff2d55 imp=#ff2d55 tod=#ff4fd8 bomb=#ff7a00 pan=#8f6bff who=#ffb020 never=#ff2d8f rather=#22d3ff lie=#ff2d55 emoji=#ffb020 guess=#ffd400 hot=#ff5a1f chain=#22d3ff wave=#22d3ff bolt=#ffd400 tabu=#00e08a cup=#ff9d00 party=#ff2d55 bid=#7c8cff boom=#1c1c2a'.split())
L=[i for i in C if os.path.exists(f'out/{i}.webp')]
m=Image.new('RGB',(1960,1640),'#14101f')
for n,i in enumerate(L):
    t=Image.new('RGB',(316,316),C[i]);a=Image.open(f'out/{i}.webp').convert('RGBA').resize((296,296),Image.LANCZOS);t.paste(a,(10,10),a);m.paste(t,((n%6)*326+4,(n//6)*326+4)) if n<30 else None
m.save('../shots/new.png')
