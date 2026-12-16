import sys,re,importlib,os
sys.path.insert(0,'.')
from covers import make, make_chapter
from PIL import Image
REPO='/home/claude/statistics_note'
PAGES={}
for m in ['content_ch01','content_ch02','content_ch03','content_ch04','content_ch05']:
    PAGES.update(importlib.import_module(m).P)
CHN={'ch01':'1장','ch02':'2장','ch03':'3장','ch04':'4장','ch05':'5장'}
for i,(page,cfg) in enumerate(PAGES.items()):
    ch,name=page.split('/')
    t=open(f'{REPO}/{page}.html',encoding='utf8').read()
    num=re.search(r'"num": "([^"]+)"',t) or re.search(r'우연의 과학통계학 · ([0-9.a-z]+)</span>',t)
    num=num.group(1) if num else ''
    og=re.search(r'<meta property="og:image" content="[^"]*/assets/([^"]+)"',t).group(1)
    thumb=og.replace('og_','thumb_')
    c=cfg['cover']; tag=f'우연의 과학통계학 · {CHN[ch]} · {num}'
    make(1600,500,tag,c['title'],c['kw'],c['chart'],c['cast'],seed=i+3).save(f'{REPO}/{ch}/assets/cover_{name}.webp','WEBP',quality=88)
    o=make(1200,630,tag,c['title'],c['kw'],c['chart'],c['cast'],seed=i+3); o.save(f'{REPO}/{ch}/assets/{og}')
    o.resize((600,315),Image.LANCZOS).save(f'{REPO}/{ch}/assets/{thumb}')
    print(page,num,og,thumb)
