import math, random, os
from PIL import Image, ImageDraw, ImageFont
KIT='/home/claude/work/kit/full'
FB='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
FR='/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
def font(sz,b=True): return ImageFont.truetype(FB if b else FR, sz, index=1)  # index 1 = KR
CH={'doc':'doctor_E08','robo':'jupanbot_E07','fly':'fruitfly_E07','asst':'haru_E01','sia':'sia_E01','moa':'moa_E01','x1':'x1_E13','x2':'x2_E13','x3':'x3_E13'}
ALT={'doc':'doctor_E07','robo':'jupanbot_E16','fly':'fruitfly_E08','asst':'haru_E19','sia':'sia_E19','moa':'moa_E19','x1':'x1_E16','x2':'x2_E16','x3':'x3_E16'}
_cache={}
def char(k,h,alt=False):
    key=(k,h,alt)
    if key in _cache: return _cache[key]
    im=Image.open(f'{KIT}/{(ALT if alt else CH)[k]}.png').convert('RGBA')
    w=int(im.width*h/im.height)
    out=im.resize((w,h),Image.NEAREST)
    _cache[key]=out; return out
MINT=(110,231,170);PINK=(255,140,180);YEL=(255,214,90);BLUE=(120,180,255);WHITE=(235,245,240)
def board_chart(kind, w, h, seed=3):
    """작은 해상도로 그린 뒤 확대 → 픽셀 느낌"""
    S=4 if w>=300 else 2; cw,ch=w//S,h//S
    im=Image.new('RGB',(cw,ch),(36,69,58)); d=ImageDraw.Draw(im)
    r=random.Random(seed)
    base=ch-6
    d.line([(4,base),(cw-4,base)],fill=WHITE)
    def bars(vals,col=MINT,hi=None):
        n=len(vals);bw=(cw-12)/n
        for i,v in enumerate(vals):
            x0=int(6+i*bw)+1;x1=max(int(6+(i+1)*bw)-1,x0);y=int(base-v*(base-8))
            d.rectangle([x0,y,x1,base-1],fill=(PINK if hi==i else col))
    def curve(f,col=MINT,shade=None):
        pts=[]
        for x in range(6,cw-6):
            t=(x-6)/(cw-12); y=base-f(t)*(base-10); pts.append((x,y))
            if shade and shade(t): d.line([(x,y),(x,base-1)],fill=PINK)
        d.line(pts,fill=col,width=1)
    nd=lambda t,m=0.5,s=0.15: math.exp(-0.5*((t-m)/s)**2)
    if kind in('means','norm'):
        vals=[nd((i+0.5)/14) for i in range(14)];bars(vals)
    elif kind=='skew':
        vals=[(x/3)*math.exp(-x/3)/0.37 for x in [i*1.3+0.6 for i in range(14)]];bars(vals,hi=None)
        d.line([(int(6+3.2*(cw-12)/14),8),(int(6+3.2*(cw-12)/14),base)],fill=YEL)
        d.line([(int(6+4.4*(cw-12)/14),8),(int(6+4.4*(cw-12)/14),base)],fill=PINK)
    elif kind in('scatter','scatter2'):
        for i in range(36):
            x=r.random(); y=0.8*x+0.2*r.random() if kind=='scatter' else 0.6*x+0.4*r.random()
            px=int(8+x*(cw-16));py=int(base-4-y*(base-12));d.rectangle([px,py,px+1,py+1],fill=MINT)
        d.line([(8,base-6),(cw-8,10)],fill=PINK)
    elif kind=='candle':
        p=base-18
        for i in range(13):
            o=p;c=p+r.randint(-7,5);hi_=min(o,c)-r.randint(1,4);lo=max(o,c)+r.randint(1,4)
            x=8+i*((cw-16)//13); col=MINT if c<o else PINK
            d.line([(x+1,hi_),(x+1,lo)],fill=col);d.rectangle([x,min(o,c),x+2,max(o,c)],fill=col);p=c
    elif kind=='walk':
        for k,col in enumerate([MINT,PINK,YEL]):
            y=0.5;pts=[]
            for x in range(6,cw-6):
                n=x-5;y=0.5+(r.random()-0.5)*1.6/math.sqrt(n);pts.append((x,base-y*(base-10)))
            d.line(pts,fill=col)
        d.line([(6,base-0.5*(base-10)),(cw-6,base-0.5*(base-10))],fill=WHITE)
    elif kind=='bayes':
        bars([0.03,0.12,0.38,0.85],hi=3)
    elif kind=='pmf':
        vals=[math.comb(10,k)*0.3**k*0.7**(10-k)/0.27 for k in range(11)];bars(vals,hi=None)
    elif kind=='unif':
        curve(lambda t:0.55 if 0.15<t<0.85 else 0.0,shade=lambda t:0.35<t<0.55)
    elif kind=='ci':
        for i in range(10):
            y=10+i*((base-14)//10);c=0.5+(r.random()-0.5)*0.35;wd=0.18
            col=PINK if abs(c-0.5)>wd else MINT
            d.line([(int(6+(c-wd)*(cw-12)),y),(int(6+(c+wd)*(cw-12)),y)],fill=col,width=1)
        x=int(6+0.5*(cw-12));d.line([(x,6),(x,base)],fill=YEL)
    elif kind=='tdist':
        curve(lambda t:nd(t,0.5,0.13),col=WHITE);curve(lambda t:0.8*(1+((t-0.5)/0.12)**2/2)**-1.5,col=MINT,shade=lambda t:abs(t-0.5)>0.28)
    elif kind=='chi':
        curve(lambda t:(t*6)**1.5*math.exp(-t*6/2)/2.0,shade=lambda t:0.62<t)
    elif kind=='test':
        curve(lambda t:nd(t,0.4,0.12),shade=lambda t:t>0.62);curve(lambda t:nd(t,0.72,0.12),col=YEL)
    elif kind=='groups':
        for g,(m,col) in enumerate([(0.4,MINT),(0.7,PINK),(0.55,YEL)]):
            cx=int(cw*(0.22+0.28*g))
            for i in range(10):
                y=int(base-4-(m+(r.random()-0.5)*0.35)*(base-12));x=cx+r.randint(-6,6);d.rectangle([x,y,x+1,y+1],fill=col)
            y=int(base-4-m*(base-12));d.line([(cx-9,y),(cx+9,y)],fill=WHITE)
    elif kind=='bars':
        bars([0.95,0.6,0.42,0.33,0.3,0.27])
    elif kind=='line':
        y=0.2;pts=[]
        for x in range(6,cw-6):
            y=max(0.05,min(0.95,y+0.004+(r.random()-0.5)*0.05));pts.append((x,base-y*(base-10)))
        d.line(pts,fill=YEL)
    elif kind=='box':
        cy=base//2+2;d.rectangle([int(cw*0.3),cy-8,int(cw*0.62),cy+8],outline=WHITE);d.line([(int(cw*0.45),cy-8),(int(cw*0.45),cy+8)],fill=YEL)
        d.line([(int(cw*0.12),cy),(int(cw*0.3),cy)],fill=WHITE);d.line([(int(cw*0.62),cy),(int(cw*0.82),cy)],fill=WHITE);d.rectangle([int(cw*0.9),cy-1,int(cw*0.9)+2,cy+1],fill=PINK)
    else:
        bars([0.3,0.6,0.9,0.6,0.3])
    return im.resize((cw*S,ch*S),Image.NEAREST)
def pixel_bg(W,H):
    bg=Image.new('RGB',(W,H),(255,255,255));d=ImageDraw.Draw(bg)
    c=16
    for y in range(0,H,c):
        for x in range(0,W,c):
            if (x//c+y//c)%2==0 and x>W*0.42: d.rectangle([x,y,x+c-1,y+c-1],fill=(247,248,252))
    pal=[(116,69,207),(200,64,127),(201,58,58),(15,132,148),(17,138,90),(168,111,0)]
    for x in range(0,W,12):
        d.rectangle([x,0,x+11,7],fill=pal[(x//12)%len(pal)]);d.rectangle([x,H-8,x+11,H-1],fill=pal[(x//12+3)%len(pal)])
    return bg
def wrap_text(d,txt,fnt,maxw):
    words=txt.split(' ');lines=[];cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=fnt)<=maxw: cur=t
        else:
            if cur: lines.append(cur)
            cur=w
    if cur: lines.append(cur)
    return lines
def place_row(im,imgs,x0,x1,base,mingap):
    avail=x1-x0;total=sum(c.width for c in imgs)
    if total+mingap*(len(imgs)-1)>avail:
        f=(avail-mingap*(len(imgs)-1))/total
        imgs=[c.resize((max(1,int(c.width*f)),max(1,int(c.height*f))),Image.NEAREST) for c in imgs];total=sum(c.width for c in imgs)
    gap=(avail-total)/(len(imgs)-1)
    # 해설·수강생·조교 묶음 사이를 조금 더 띄움
    cx=x0
    for c in imgs:
        im.alpha_composite(c,(int(cx),base-c.height));cx+=c.width+gap
def make(W,H,tag,title,kw,chart,cast,seed=3,students=('asst','sia','moa'),tas=('x1','x2','x3')):
    im=pixel_bg(W,H).convert('RGBA');d=ImageDraw.Draw(im)
    sc=H/500
    L=int(56*sc); textw=int(W*0.44)
    y=int(64*sc)
    d.text((L,y),tag,font=font(int(24*sc)),fill=(17,138,90)); y+=int(46*sc)
    tf=font(int(52*sc))
    for i,line in enumerate(title):
        f=tf if i==0 else font(int(36*sc))
        for ln in wrap_text(d,line,f,textw):
            d.text((L,y),ln,font=f,fill=(31,34,51) if i==0 else (93,72,160)); y+=int((66 if i==0 else 50)*sc)
    y+=int(8*sc)
    for ln in wrap_text(d,kw,font(int(21*sc),False),textw):
        d.text((L,y),ln,font=font(int(21*sc),False),fill=(168,111,0)); y+=int(30*sc)
    # 칠판
    bx0=int(W*0.52);by0=int(30*sc);bw=int(W*0.45);bh=int(H*0.46)
    d.rounded_rectangle([bx0-10,by0-10,bx0+bw+10,by0+bh+10],radius=int(10*sc),fill=(138,90,43))
    d.rectangle([bx0-10,by0+bh+4,bx0+bw+10,by0+bh+10],fill=(110,70,33))
    ch=board_chart(chart,bw,bh,seed)
    im.paste(ch,(bx0,by0))
    # 등장인물: 해설 셋(큰), 수강생 셋, 조교 셋(작은) — 아래쪽 전체 폭
    base=H-int(10*sc)
    big=int(H*0.40); mid=int(H*0.33); sml=int(H*0.26)
    row=[(k,big,k in cast) for k in ['doc','robo','fly']]+[(k,mid,k in cast) for k in students]+[(k,sml,k in cast) for k in tas]
    place_row(im,[char(k,h,feat) for k,h,feat in row],L,W-int(20*sc),base,int(18*sc))
    # 역할 띠
    f=font(int(15*sc),False)
    return im.convert('RGB')
def make_chapter(W,H,tag,title,kw,charts,seed=1):
    """장 표지: 칠판 여러 장(세부 편 수만큼) + 전원"""
    im=pixel_bg(W,H).convert('RGBA');d=ImageDraw.Draw(im);sc=H/500
    L=int(56*sc);y=int(60*sc);textw=int(W*0.42)
    d.text((L,y),tag,font=font(int(24*sc)),fill=(17,138,90));y+=int(46*sc)
    for i,line in enumerate(title):
        f=font(int(56*sc)) if i==0 else font(int(32*sc))
        for ln in wrap_text(d,line,f,textw):
            d.text((L,y),ln,font=f,fill=(31,34,51) if i==0 else (93,72,160));y+=int((70 if i==0 else 46)*sc)
    y+=int(6*sc)
    for ln in wrap_text(d,kw,font(int(20*sc),False),textw):
        d.text((L,y),ln,font=font(int(20*sc),False),fill=(168,111,0));y+=int(28*sc)
    n=len(charts);cols=min(n,6 if n>8 else 4);rows=math.ceil(n/cols)
    gx0=int(W*0.50);gw=int(W*0.47);gh=int(H*0.46);cw=(gw-(cols-1)*14)//cols;chh=(gh-(rows-1)*12)//rows
    for i,(kind,label) in enumerate(charts):
        r_,c_=divmod(i,cols);x0=gx0+c_*(cw+14);y0=int(24*sc)+r_*(chh+12)
        d.rounded_rectangle([x0-5,y0-5,x0+cw+5,y0+chh+5],radius=6,fill=(138,90,43))
        im.paste(board_chart(kind,cw,chh,seed+i),(x0,y0))
        d.rectangle([x0,y0,x0+int(d.textlength(label,font=font(int(13*sc)))+10),y0+int(20*sc)],fill=(255,214,90))
        d.text((x0+5,y0+1),label,font=font(int(13*sc)),fill=(31,34,51))
    base=H-int(10*sc);big=int(H*0.38);mid=int(H*0.31);sml=int(H*0.24)
    row=[('doc',big),('robo',big),('fly',big),('asst',mid),('sia',mid),('moa',mid),('x1',sml),('x2',sml),('x3',sml)]
    place_row(im,[char(k,h) for k,h in row],L,W-int(20*sc),base,int(18*sc))
    return im.convert('RGB')
if __name__=='__main__':
    im=make(1600,500,'우연의 과학통계학 · 1장 · 1.2',['자료의 정리와 분포','중심 · 흩어짐 · 모양'],'자료의 종류 · 평균 · 중앙값 · 분산 · 변동계수 · 왜도','skew',['doc','sia','x2'])
    im.save('/tmp/cover_test.png')
    make(1200,630,'우연의 과학통계학 · 1장 · 1.2',['자료의 정리와 분포','중심 · 흩어짐 · 모양'],'자료의 종류 · 평균 · 중앙값 · 분산 · 변동계수 · 왜도','skew',['doc','sia','x2']).save('/tmp/og_test.png')
    make_chapter(1600,500,'우연의 과학통계학 · 1장',['통계학의 기초','자료를 모으고 정리하고 읽는 법'],'표본과 통계량 · 분포의 특성 · 상관과 인과 · 데이터 시각화',[('means','1.1'),('skew','1.2'),('scatter','1.3'),('candle','1.4')]).save('/tmp/chap_test.png')
