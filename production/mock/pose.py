# -*- coding: utf-8 -*-
"""스마트폰 거치 자세 그림 — 표정 라이브러리의 하루 뒷모습(H00_canon_back)에 책상·모니터·스마트폰을 도트로 그려 합친다."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
SPR=os.environ.get('HARU_BACK','../../../fruitfly-lab-expressions/images/hair/haru/H00_canon_back.png')
W,H=600,330   # 배경 도트 해상도(2배로 키워 1200×660)
INK=(28,24,48)
im=Image.new('RGB',(W,H),(214,220,240)); d=ImageDraw.Draw(im); d.fontmode='1'
def poly(p,f,o=INK,w=1): d.polygon(p,fill=f); d.line(p+[p[0]],fill=o,width=w)
# 벽·창문·책장
for y in range(H): d.line([(0,y),(W,y)],fill=(216-y//14,222-y//16,242-y//22))
for y in range(0,H,2):
    for x in range((y//2)%2,W,24): d.point((x,y),fill=(206,212,234))
d.rectangle((36,16,170,112),fill=(250,250,255),outline=INK); 
for a,b in ((42,100),(106,164)):
    d.rectangle((a,22,b,106),fill=(150,204,240),outline=(120,130,170))
    d.polygon([(a+6,100),(a+34,28),(a+44,28),(a+16,100)],fill=(184,224,248))
d.rectangle((30,112,176,118),fill=(190,196,220),outline=INK)
# 책상 (가까운 모서리가 왼쪽 위 → 오른쪽 아래)
poly([(300,196),(372,158),(W+20,186),(W+20,262)],(196,146,104))
poly([(300,196),(W+20,262),(W+20,278),(300,210)],(148,100,70))
for k in range(5): d.line([(330+k*30,190-k*5),(W,222-k*9+k*2)],fill=(184,134,94))
poly([(318,212),(328,213),(328,H),(318,H)],(120,80,58)); 
def q(P,u,v):
    (ax,ay),(bx,by),(cx,cy),(dx,dy)=P
    return (round((1-v)*((1-u)*ax+u*bx)+v*((1-u)*dx+u*cx)),round((1-v)*((1-u)*ay+u*by)+v*((1-u)*dy+u*cy)))
def rect(P,u0,v0,u1,v1,f,o=None):
    p=[q(P,u0,v0),q(P,u1,v0),q(P,u1,v1),q(P,u0,v1)]; d.polygon(p,fill=f)
    if o: d.line(p+[p[0]],fill=o)
# 모니터
poly([(436,190),(472,186),(502,196),(464,203)],(70,72,96)); poly([(462,150),(474,150),(476,194),(464,194)],(90,92,118))
M=[(396,56),(560,36),(560,176),(396,162)]
poly([(396,56),(402,52),(566,32),(560,36)],(96,98,126)); poly([(560,36),(566,32),(566,172),(560,176)],(50,52,74))
poly(M,(62,64,88)); S=[(402,61),(554,43),(554,168),(402,156)]; poly(S,(250,251,255))
rect(S,0,0,1,.13,(64,104,196)); rect(S,.04,.04,.4,.09,(230,238,255)); rect(S,.78,.035,.96,.1,(255,214,110))
rect(S,.06,.2,.9,.25,(70,76,110)); rect(S,.06,.29,.66,.34,(70,76,110))
for i in range(4):
    v=.42+i*.125; c=(214,232,255) if i==1 else (240,242,250); rect(S,.06,v,.94,v+.095,c,(150,160,200)); rect(S,.09,v+.03,.13,v+.065,(64,104,196) if i==1 else (180,188,214)); rect(S,.18,v+.035,.62+.07*(i%3),v+.06,(120,128,160))
# 키보드·마우스·필기 노트·계산기
poly([(372,186),(392,177),(462,186),(444,196)],(236,238,248)); 
for k in range(3): d.line([(378+k*5,185-k*2),(446+k*5,194-k*2)],fill=(170,176,200))
poly([(330,190),(350,179),(374,182),(356,194)],(255,250,230)); d.line([(338,189),(354,181)],fill=(120,150,210)); d.line([(343,190),(360,182)],fill=(120,150,210)); d.line([(348,191),(366,183)],fill=(120,150,210))
poly([(520,206),(534,199),(554,203),(541,211)],(80,84,110)); d.point([(530,205),(535,206),(540,207),(535,203),(540,204),(545,205)],fill=(255,214,110))
big=im.resize((W*2,H*2),Image.NEAREST); d=ImageDraw.Draw(big)
# 하루 — 원본 도트 그대로
sp=Image.open(SPR).convert('RGBA'); sp=sp.crop(sp.getbbox()); X,Y=480,108
sx,sy=X,Y; big.paste(sp,(sx,sy),sp)
def P2(p,f,w=4): d.polygon(p,fill=f); d.line(p+[p[0],p[1]],fill=INK,width=w)
# 키보드로 뻗은 오른팔
P2([(666,356),(690,340),(710,350),(726,378),(800,363),(806,391),(722,424),(694,424),(674,404)],(240,238,246)); d.polygon([(690,412),(722,412),(802,382),(804,389),(722,421),(695,421)],fill=(200,194,220))
P2([(800,362),(824,358),(846,366),(848,378),(826,388),(806,392)],(250,208,184)); d.line([(822,374),(846,372)],fill=(206,140,122),width=3)
# 의자 등받이
def rr(b,r,f,w=4): d.rounded_rectangle(b,r,fill=f,outline=INK,width=w)
rr((462,452,742,700),34,(74,84,140)); rr((482,472,722,700),24,(98,110,176)); 
for k in range(5): d.line([(500,500+k*34),(704,500+k*34)],fill=(82,94,156),width=4)
d.rectangle((736,520,790,540),fill=(60,64,96),outline=INK,width=4)
scene=big.copy()
# 앞쪽 스마트폰: 화면에 같은 장면이 비친다
def leg(a,b,w): d.line([a,b],fill=INK,width=w+8); d.line([a,b],fill=(96,100,130),width=w)
leg((226,560),(120,690),10); leg((226,560),(332,690),10); leg((226,470),(226,690),12)
rr((186,540,266,572),8,(70,74,104))
rr((36,300,416,540),26,(34,36,56),5); x0,y0,x1,y1=62,316,390,524
view=scene.crop((250,40,1190,636)).resize((x1-x0,y1-y0),Image.LANCZOS); big.paste(view,(x0,y0)); d.rectangle((x0,y0,x1,y1),outline=(90,94,130),width=2)
d.ellipse((45,412,55,422),fill=(110,116,150)); d.rounded_rectangle((70,324,138,346),6,fill=(20,22,36)); d.ellipse((77,330,87,340),fill=(255,84,84))
rr((190,526,262,552),6,(120,126,160))
F=lambda n:ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',n,index=1)
d.text((93,325),'촬영 중',font=F(13),fill=(255,255,255))
def tag(x,y,t,c):
    f=F(23); w=d.textlength(t,font=f); d.rounded_rectangle((x,y,x+w+28,y+44),8,fill=(255,255,255),outline=INK,width=3); d.rectangle((x+3,y+8,x+9,y+36),fill=c); d.text((x+17,y+5),t,font=f,fill=INK)
tag(74,242,'스마트폰은 가로로 거치',(255,120,170)); tag(440,40,'대각선 뒤쪽에서 본 응시자',(90,140,255)); tag(890,20,'시험 보는 PC 모니터',(240,180,60))
out=sys.argv[1] if len(sys.argv)>1 else '../../mock/assets/pose_phone.webp'; big.save(out,quality=92,method=6)
