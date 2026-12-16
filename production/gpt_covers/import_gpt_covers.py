"""GPT 표지(out/*.png, 1536×1024)를 사이트 표지·공유 그림으로 바꾼다.
cover_<편>.webp 1600×900, og_*.png 1200×630, thumb_*.png 600×315 (가운데 기준 자르기)"""
import sys, os, re, glob
from PIL import Image
OUT=sys.argv[1]; REPO=os.path.join(os.path.dirname(__file__),'..','..')
def fit(im,W,H,cy=0.45):
    r=W/H; w,h=im.size
    if w/h>r: nw=int(h*r); x=(w-nw)//2; im=im.crop((x,0,x+nw,h))
    else:
        nh=int(w/r); y=int((h-nh)*cy); im=im.crop((0,y,w,y+nh))
    return im.resize((W,H),Image.LANCZOS)
def load(k):
    im=Image.open(os.path.join(OUT,k+'.png')).convert('RGB')
    if k=='cover_3-4_two_sample_tests': im=im.crop((0,151,1536,921))   # 위아래 흰 띠 제거
    return im
pages={}
for f in glob.glob(os.path.join(REPO,'ch0*','*.html')):
    if re.search(r'\.(en|zh|ja|uz|ru|vi)\.html$',f) or f.endswith('index.html'): continue
    t=open(f,encoding='utf8').read(); m=re.search(r'<meta property="og:image" content="[^"]*/assets/([^"]+)"',t)
    if m: pages[os.path.basename(f)[:-5]]=(os.path.dirname(f),m.group(1))
n=0
for k in sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(OUT,'cover_*.png'))):
    im=load(k); name=k[6:]
    if name=='series':
        d=REPO; cov=os.path.join(d,'assets','cover_series.webp'); og=os.path.join(d,'assets','og_series.png'); th=os.path.join(d,'assets','thumb_series.png')
    elif re.fullmatch(r'ch0\d',name):
        d=os.path.join(REPO,name,'assets'); cov=os.path.join(d,f'cover_{name}.webp'); og=os.path.join(d,f'og_{name}.png'); th=os.path.join(d,f'thumb_{name}.png')
    else:
        dd,ogn=pages[name]; d=os.path.join(dd,'assets'); cov=os.path.join(d,f'cover_{name}.webp'); og=os.path.join(d,ogn); th=os.path.join(d,ogn.replace('og_','thumb_'))
    os.makedirs(os.path.dirname(cov),exist_ok=True)
    fit(im,1600,900).save(cov,'WEBP',quality=86)
    o=fit(im,1200,630); o.save(og); o.resize((600,315),Image.LANCZOS).save(th); n+=1
print('imported',n)
