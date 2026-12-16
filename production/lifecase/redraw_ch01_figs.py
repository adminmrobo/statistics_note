"""1장 강의 그림을 직접 다시 그린다 (원본 그림을 복사하지 않음).
결과: ch01/assets/fig/<이름>.webp  — 이름은 강의 자료 쪽수_순번 (예: p022_018)"""
import os, io, math
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import patches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Circle, Ellipse, Rectangle, Polygon, Arc
from PIL import Image
plt.rcParams.update({'font.family':'Noto Sans CJK KR','axes.unicode_minus':False,'font.size':12,
  'axes.spines.top':False,'axes.spines.right':False,'axes.edgecolor':'#5f6479','axes.labelcolor':'#1f2233',
  'xtick.color':'#5f6479','ytick.color':'#5f6479','axes.titleweight':'bold','axes.titlesize':14,'figure.facecolor':'white'})
OUT=os.path.join(os.path.dirname(__file__),'..','..','ch01','assets','fig')
os.makedirs(OUT,exist_ok=True)
BLUE='#2a63c9';RED='#c93a3a';GREEN='#118a5a';AMB='#a86f00';PUR='#7445cf';PINK='#c8407f';TEAL='#0f8494';INK='#1f2233';MUT='#5f6479'
rng=np.random.default_rng(2026)
def save(fig,name):
    b=io.BytesIO();fig.savefig(b,format='png',dpi=150,bbox_inches='tight',facecolor='white');plt.close(fig)
    im=Image.open(b).convert('RGB')
    if im.width>1400: im=im.resize((1400,int(im.height*1400/im.width)),Image.LANCZOS)
    im.save(os.path.join(OUT,name+'.webp'),'WEBP',quality=88);print(name,im.size)
def blank(w=9,h=5):
    fig,ax=plt.subplots(figsize=(w,h));ax.set_xlim(0,100);ax.set_ylim(0,100*h/w);ax.axis('off');ax.set_aspect('equal');return fig,ax
def box(ax,x,y,w,h,txt,fc='#fff',ec=BLUE,fs=14,round_=True,tc=INK):
    ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle='round,pad=0.4,rounding_size=2' if round_ else 'square,pad=0.2',fc=fc,ec=ec,lw=2))
    ax.text(x+w/2,y+h/2,txt,ha='center',va='center',fontsize=fs,color=tc)
def arrow(ax,a,b,col=MUT,rad=0,ls='-',lw=2):
    ax.add_patch(FancyArrowPatch(a,b,arrowstyle='-|>',mutation_scale=16,color=col,lw=lw,linestyle=ls,connectionstyle=f'arc3,rad={rad}'))

# ---------- 1.1 표본과 통계량 ----------
def p006_003():
    fig,ax=blank(9,5)
    ax.text(50,53,'모집단과 표본',ha='center',fontsize=18,weight='bold',color=INK)
    ax.add_patch(Ellipse((25,24),36,40,fc='#eef3fd',ec=BLUE,lw=2.5))
    ax.add_patch(Ellipse((25,24),18,22,fc='none',ec=BLUE,lw=1.5,ls='--'))
    ax.text(25,46,'모집단 (population)',ha='center',fontsize=12,color=BLUE,weight='bold')
    ax.text(9,28,'모평균 μ',fontsize=11,color=BLUE);ax.text(9,19,'모분산 σ²',fontsize=11,color=BLUE)
    ax.add_patch(Circle((80,24),11,fc='#fdf0f0',ec=RED,lw=2.5))
    ax.text(80,38,'표본 (sample)',ha='center',fontsize=12,color=RED,weight='bold')
    ax.text(80,27,'표본평균 x̄',ha='center',fontsize=11,color=RED);ax.text(80,20,'표본분산 s²',ha='center',fontsize=11,color=RED)
    arrow(ax,(44,26),(68,26),INK);ax.text(56,29,'표본 추출\n(sampling)',ha='center',fontsize=11)
    arrow(ax,(76,12),(22,4),GREEN,rad=-0.25,ls='--');ax.text(50,1,'추정',ha='center',fontsize=12,color=GREEN,weight='bold')
    save(fig,'p006_003')
def p006_004():
    fig,ax=blank(9,5.2)
    ax.text(50,54,'표집 (sampling) — 12개 중 4개를 고른다',ha='center',fontsize=16,weight='bold')
    pal={'k':'#3d4a5c','w':'#ffffff','g':'#c9ced9'}
    kinds=['w','k','g','k','g','k','k','k','g','w','k','w']
    pos=[(8+ (i%4)*11, 40-(i//4)*14) for i in range(12)]
    ax.add_patch(FancyBboxPatch((3,8),46,42,boxstyle='round,pad=0.5,rounding_size=3',fc='#f6f7fb',ec=MUT,lw=1.5))
    ax.text(26,4,'모집단 (12개)',ha='center',fontsize=12,color=MUT)
    pick=[1,4,7,9]
    for i,(x,y) in enumerate(pos):
        ax.add_patch(Circle((x,y+3),3,fc=pal[kinds[i]],ec=INK,lw=1.2))
        ax.add_patch(Rectangle((x-3.2,y-4.5),6.4,4.5,fc=pal[kinds[i]],ec=INK,lw=1.2))
        ax.text(x,y-2.2,str(i+1),ha='center',va='center',fontsize=9,color='white' if kinds[i]=='k' else INK)
        if i in pick: ax.add_patch(Rectangle((x-4.5,y-6),9,13,fc='none',ec=RED,lw=2))
    ax.add_patch(FancyBboxPatch((66,14),28,30,boxstyle='round,pad=0.5,rounding_size=3',fc='#fdf0f0',ec=RED,lw=1.5))
    ax.text(80,10,'표본 (4개)',ha='center',fontsize=12,color=RED)
    for k,i in enumerate(pick):
        x=72+(k%2)*16;y=36-(k//2)*15
        ax.add_patch(Circle((x,y+3),3,fc=pal[kinds[i]],ec=INK,lw=1.2));ax.add_patch(Rectangle((x-3.2,y-4.5),6.4,4.5,fc=pal[kinds[i]],ec=INK,lw=1.2))
        ax.text(x,y-2.2,str(i+1),ha='center',va='center',fontsize=9,color='white' if kinds[i]=='k' else INK)
    arrow(ax,(51,29),(64,29),RED);ax.text(57.5,32,'무작위로\n고르기',ha='center',fontsize=10,color=RED)
    save(fig,'p006_004')
def p007_005():
    fig,ax=blank(9,5)
    box(ax,6,38,22,10,'모집단\n(population)',ec=TEAL)
    box(ax,72,38,22,10,'표본\n(sample)',ec=TEAL)
    box(ax,6,6,22,10,'모수\n(parameter)',ec=PUR,fc='#f5f0ff')
    box(ax,72,6,22,10,'표본통계량\n(statistic)',ec=PUR,fc='#f5f0ff')
    arrow(ax,(29,44),(71,44),AMB);ax.text(50,47,'표본추출',ha='center',fontsize=12,color=AMB,weight='bold')
    arrow(ax,(17,37),(17,17),RED);ax.text(19,27,'기술통계',fontsize=12,color=RED)
    arrow(ax,(83,37),(83,17),RED);ax.text(85,27,'기술통계',fontsize=12,color=RED)
    arrow(ax,(71,11),(29,11),GREEN);ax.text(50,14,'추론통계',ha='center',fontsize=12,color=GREEN,weight='bold');ax.text(50,6,'— 모수를 추정한다',ha='center',fontsize=11,color=GREEN)
    save(fig,'p007_005')
def p008_006():
    rows=[('개체 수','$N$','$n$'),('평균',r'$\mu$',r'$\bar{x}$'),('분산',r'$\sigma^2$','$s^2$'),('표준편차',r'$\sigma$','$s$'),('표준오차',r'$\sigma_{\bar{x}}$',r'$s_{\bar{x}}$'),('상관계수',r'$\rho$','$r$'),('회귀계수',r'$\beta$','$B$')]
    fig,ax=plt.subplots(figsize=(7,4.4));ax.axis('off')
    t=ax.table(cellText=[list(r) for r in rows],colLabels=['통계적 특성','모수 (모집단)','통계량 (표본)'],loc='center',cellLoc='center')
    t.auto_set_font_size(False);t.set_fontsize(13);t.scale(1,1.8)
    for (r,c),cell in t.get_celld().items():
        cell.set_edgecolor('#c9ced9')
        if r==0: cell.set_facecolor(AMB);cell.get_text().set_color('white');cell.get_text().set_weight('bold')
        elif c==1: cell.get_text().set_color(BLUE)
        elif c==2: cell.get_text().set_color(RED)
    ax.set_title('모수와 통계량을 나타내는 기호',pad=8)
    save(fig,'p008_006')
def p009_007():
    fig,ax=blank(8,3.2)
    ax.text(50,22,r'$Z=\dfrac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$',ha='center',va='center',fontsize=40,color=INK)
    ax.text(50,3,r'표본평균($\bar{x}$)이 가설의 모평균($\mu_0$)에서 표준오차 몇 개만큼 떨어졌는가',ha='center',fontsize=12,color=MUT)
    save(fig,'p009_007')
def p010_009():
    fig,ax=blank(10,4.2)
    for x,title,body,col,fc in [(3,'유한모집단 (finite population)','전체 관측치의 수가 정해져 있어\n모집단 전체를 쉽게 파악할 수 있다\n\n예) 우리 반 학생 30명',BLUE,'#eef3fd'),
                               (53,'무한모집단 (infinite population)','관측치가 끝없이 많거나, 정해져 있어도\n실제로 전부 조사할 수 없다\n\n예) 공장에서 앞으로 만들 모든 과자',PINK,'#fdf0f6')]:
        ax.add_patch(FancyBboxPatch((x,4),44,30,boxstyle='round,pad=0.5,rounding_size=3',fc='white',ec=col,lw=1.6,ls='--'))
        ax.add_patch(FancyBboxPatch((x+4,30),36,7,boxstyle='round,pad=0.4,rounding_size=3',fc=fc,ec=col,lw=1.5))
        ax.text(x+22,33.5,title,ha='center',va='center',fontsize=12,weight='bold',color=col)
        ax.text(x+3,24,body,va='top',fontsize=11.5,color=INK,linespacing=1.6)
    save(fig,'p010_009')
def p011_010():
    fig,ax=blank(9,3.6)
    ax.add_patch(FancyBboxPatch((10,10),62,16,boxstyle='round,pad=0.3,rounding_size=3',fc='#c98a2b',ec=INK,lw=2))
    ax.add_patch(Rectangle((38,8.7),34.3,18.6,fc='#2b2f3a',ec=INK,lw=2));ax.add_patch(Rectangle((36,8.7),2.5,18.6,fc=BLUE,ec=BLUE))
    ax.add_patch(FancyBboxPatch((5.5,14.5),4,7,boxstyle='round,pad=0.2,rounding_size=1',fc='#b8bcc8',ec=INK,lw=1.5))
    ax.text(20,18,'+',fontsize=22,ha='center',va='center',weight='bold',color='white')
    ax.text(86,24,'표본 25개',ha='center',fontsize=12,color=INK,weight='bold')
    ax.text(86,17,'평균 310시간',ha='center',fontsize=12,color=RED);ax.text(86,11,'표준편차 30시간',ha='center',fontsize=12,color=RED)
    ax.text(41,2,'주장: "평균수명 300시간" — 25개만 시험해 보고 판단한다',ha='center',fontsize=12,color=MUT)
    save(fig,'p011_010')
def face(ax,x,y,r,mood,col=INK):
    ax.add_patch(Circle((x,y),r,fc='white',ec=col,lw=3))
    ax.add_patch(Circle((x-r*0.35,y+r*0.25),r*0.1,fc=col));ax.add_patch(Circle((x+r*0.35,y+r*0.25),r*0.1,fc=col))
    if mood=='good': ax.add_patch(Arc((x,y-r*0.05),r*1.0,r*0.8,theta1=200,theta2=340,color=col,lw=3))
    elif mood=='mid': ax.plot([x-r*0.4,x+r*0.4],[y-r*0.35,y-r*0.35],color=col,lw=3)
    else: ax.add_patch(Arc((x,y-r*0.65),r*0.9,r*0.6,theta1=20,theta2=160,color=col,lw=3))
def worried(ax,x,y):
    ax.add_patch(Circle((x,y+9),4.5,fc='#eceef4',ec=INK,lw=1.5))
    ax.add_patch(FancyBboxPatch((x-5,y-8),10,12,boxstyle='round,pad=0.3,rounding_size=4',fc='#eceef4',ec=INK,lw=1.5))
    ax.plot([x-3,x-1.5],[y+11,y+12.5],color=INK,lw=1.2);ax.plot([x+3,x+1.5],[y+11,y+12.5],color=INK,lw=1.2)
    ax.add_patch(Arc((x,y+6.5),3,2,theta1=20,theta2=160,color=INK,lw=1.5))
    ax.text(x+5.5,y+14,'💧',fontsize=10) if False else ax.add_patch(Polygon([[x+5,y+13],[x+6,y+15.5],[x+7,y+13]],fc='#9ec5ff',ec='none'))
def p012_011():
    fig,ax=blank(10,4.6)
    ax.text(2,43,'어느 날 L교수는 자신의 건강이 걱정됐다.',fontsize=14,weight='bold')
    worried(ax,12,14)
    ax.add_patch(FancyBboxPatch((22,25),22,11,boxstyle='round,pad=0.5,rounding_size=5',fc='white',ec=INK,lw=1.5))
    ax.text(33,30.5,'"나는 아마도…\n셋 중 하나일 거야."',ha='center',va='center',fontsize=11.5)
    for x,m,l in [(58,'mid','작은 병'),(74,'bad','큰 병'),(90,'good','이상 없음')]:
        face(ax,x,24,6,m);ax.text(x,13,l,ha='center',fontsize=12)
    ax.text(74,4,'일어날 수 있는 결과(사건)가 세 가지',ha='center',fontsize=11,color=MUT)
    save(fig,'p012_011')
def p013_012():
    fig,ax=blank(10,4.6)
    ax.text(2,43,'결과마다 숫자와 확률을 붙이면 → 확률변수',fontsize=14,weight='bold')
    worried(ax,12,14)
    for x,m,l,s,p in [(50,'good','이상 없음','S1','30%'),(70,'mid','작은 병','S2','40%'),(90,'bad','큰 병','S3','30%')]:
        face(ax,x,26,6,m);ax.text(x,15,f'{l} ({s})',ha='center',fontsize=12);ax.text(x,8,p,ha='center',fontsize=15,color=RED,weight='bold')
    ax.text(70,1,'확률의 합 = 30% + 40% + 30% = 100%',ha='center',fontsize=11,color=MUT)
    save(fig,'p013_012')
# ---------- 1.2 분포의 특성 ----------
xs=np.linspace(0,10,400);skew=xs**1.6*np.exp(-xs/1.4);skew/=skew.max()
def skew_base(ax):
    ax.fill_between(xs,skew,color='#c9ced9');ax.plot(xs,skew,color=INK,lw=3);ax.plot([0,10],[0,0],color=INK,lw=3)
    ax.set_xlim(-0.6,10.6);ax.set_ylim(-0.25,1.2);ax.axis('off')
def p020_015():
    fig,ax=plt.subplots(figsize=(6,3.4));skew_base(ax)
    m=np.sum(xs*skew)/np.sum(skew)
    ax.add_patch(Polygon([[m-0.35,-0.02],[m+0.35,-0.02],[m,0.12]],closed=True,fc=BLUE,ec=BLUE,transform=ax.transData))
    ax.plot([m-1,m+1],[-0.03,-0.03],color=BLUE,lw=3)
    ax.text(m,-0.2,f'평균 = 받침점 (무게중심)',ha='center',fontsize=12,color=BLUE,weight='bold')
    save(fig,'p020_015')
def p020_016():
    fig,ax=plt.subplots(figsize=(6,3.4));skew_base(ax)
    c=np.cumsum(skew);c/=c[-1];md=xs[np.searchsorted(c,0.5)]
    ax.fill_between(xs,skew,where=xs<=md,color='#f3e08a',alpha=0.9);ax.fill_between(xs,skew,where=xs>=md,color='#9fd8d3',alpha=0.9)
    ax.plot(xs,skew,color=INK,lw=3);ax.plot([md,md],[-0.05,1.05],color=GREEN,lw=3)
    ax.text(md-0.15,0.35,'50%',ha='right',fontsize=22,weight='bold');ax.text(md+0.15,0.35,'50%',ha='left',fontsize=22,weight='bold')
    ax.text(md,-0.2,'중앙값 = 넓이를 반으로 나누는 선',ha='center',fontsize=12,color=GREEN,weight='bold')
    save(fig,'p020_016')
def p020_017():
    fig,ax=plt.subplots(figsize=(6,3.4));skew_base(ax)
    mo=xs[np.argmax(skew)];ax.plot([mo,mo],[-0.05,1.0],color=RED,lw=3);ax.plot([mo-0.8,mo+0.8],[1.0,1.0],color=AMB,lw=4)
    ax.text(mo+0.3,-0.2,'최빈값 = 가장 높은 봉우리',ha='left',fontsize=12,color=RED,weight='bold')
    save(fig,'p020_017')
def p022_018():
    fig,ax=plt.subplots(figsize=(8,4.4))
    a=rng.normal(100,10,1000);b=rng.normal(100,50,1000);bins=np.arange(-40,250,10)
    ax.hist(b,bins=bins,color=BLUE,alpha=0.75,label='표준편차 = 50');ax.hist(a,bins=bins,color=RED,alpha=0.75,label='표준편차 = 10')
    ax.axvline(100,color=INK,ls='--',lw=1.5);ax.text(102,ax.get_ylim()[1]*0.93,'평균 = 100',fontsize=12)
    ax.set_xlabel('값');ax.set_ylabel('구간별 개수');ax.legend(frameon=False);ax.set_title('평균은 같고 표준편차가 다른 두 분포')
    save(fig,'p022_018')
def p023_020():
    fig,axs=plt.subplots(1,2,figsize=(10,3.8),sharey=True)
    base=rng.normal(100,14.7,1000);out=np.concatenate([base[:997],[300,315,330]])
    for ax,d,c,t in [(axs[0],base,'#7fb7e6','정상 자료'),(axs[1],out,'#8fd49a','극단값 3개(0.3%)를 섞은 자료')]:
        ax.hist(d,bins=np.arange(40,340,6),color=c,density=True);ax.axvline(d.mean(),color=RED,ls='--',label=f'평균 {d.mean():.2f}');ax.axvline(np.median(d),color=GREEN,ls='--',label=f'중앙값 {np.median(d):.2f}')
        ax.set_title(f'{t}\n표준편차 {d.std(ddof=1):.2f}',fontsize=12);ax.legend(frameon=False,fontsize=9);ax.set_xlabel('값')
    axs[0].set_ylabel('밀도');save(fig,'p023_020')
def p023_021():
    fig,axs=plt.subplots(1,2,figsize=(10,3.8))
    sd_cm=np.array([10,12,15,18,20]);lab=['A','B','C','D','E']
    axs[0].bar(lab,sd_cm**2,color='#f6b27a',label='cm²로 잰 분산');axs[0].bar(lab,(sd_cm/100)**2,color=BLUE,label='m²로 잰 분산')
    axs[0].set_title('분산 — 단위에 따라 크기가 전혀 다르다',fontsize=12);axs[0].legend(frameon=False,fontsize=9)
    axs[1].bar(lab,sd_cm,color='#f6b27a',label='cm로 잰 표준편차');axs[1].bar(lab,sd_cm/100,color=BLUE,label='m로 잰 표준편차')
    axs[1].set_title('표준편차 — m 막대는 바닥에 붙어 보인다',fontsize=12);axs[1].legend(frameon=False,fontsize=9)
    save(fig,'p023_021')
def p024_022():
    fig,axs=plt.subplots(1,2,figsize=(10,3.8))
    for ax,m,s,c,n in [(axs[0],5000,1000,'#7b86f0','A회사'),(axs[1],8000,1500,'#f07b7b','B회사')]:
        d=rng.normal(m,s,1000);ax.hist(d,bins=30,color=c,edgecolor='white')
        ax.set_title(f'{n} 연봉 — 평균 {m:,}만 원, 표준편차 {s:,}만 원\n변동계수 {s/m:.2f}',fontsize=12);ax.set_xlabel('연봉(만 원)')
    axs[0].set_ylabel('인원');save(fig,'p024_022')
def p025_023():
    fig,ax=plt.subplots(figsize=(8,3.8))
    d=np.concatenate([rng.lognormal(3.2,0.45,950),rng.uniform(150,1200,50)])
    ax.hist(d,bins=np.arange(0,1220,8),color=TEAL);ax.set_xlabel('결제 금액(천 원)');ax.set_ylabel('건수')
    ax.set_title('신용카드 결제 금액의 분포 — 소액에 몰리고 오른쪽 꼬리가 길다')
    save(fig,'p025_023')
def p026_024():
    fig,axs=plt.subplots(1,3,figsize=(10,2.8))
    x=np.linspace(0,1,300)
    from scipy.stats import beta
    for ax,(a,b),t in zip(axs,[(2,6),(4,4),(6,2)],['오른쪽 꼬리 (왜도 > 0)','좌우대칭 (왜도 = 0)','왼쪽 꼬리 (왜도 < 0)']):
        y=beta.pdf(x,a,b);ax.fill_between(x,y,color='#dbe6fb');ax.plot(x,y,color=BLUE,lw=2.5);ax.axis('off');ax.set_title(t,fontsize=12)
    save(fig,'p026_024')
def p026_025():
    fig,ax=plt.subplots(figsize=(6,4.2))
    from scipy.stats import norm,t as tdist
    x=np.linspace(-5,5,400)
    ax.plot(x,norm.pdf(x),color=INK,lw=2.5,label='첨도 = 0 (정규분포)')
    ax.plot(x,tdist.pdf(x*1.25,3)*1.25,color=BLUE,lw=2.5,label='첨도 > 0 (뾰족, 두꺼운 꼬리)')
    y=np.exp(-np.abs(x/1.9)**4);y=y/np.trapezoid(y,x);ax.plot(x,y,color=RED,lw=2.5,label='첨도 < 0 (완만)')
    ax.legend(frameon=False,loc='upper left',fontsize=9);ax.set_yticks([]);ax.spines['left'].set_visible(False);ax.set_title('첨도에 따른 분포 모양')
    save(fig,'p026_025')
# ---------- 1.3 상관과 인과 ----------
def p027_027():
    fig,ax=plt.subplots(figsize=(7.5,4.4))
    x=rng.integers(1,31,100).astype(float);y=5*x+rng.normal(0,18,100)
    ax.scatter(x,y,s=22,color=BLUE,alpha=0.8);b,a=np.polyfit(x,y,1);xx=np.linspace(0,31,10);ax.plot(xx,a+b*xx,color=RED,lw=2.5)
    r=np.corrcoef(x,y)[0,1];ax.set_xlabel('월간 앱 사용 횟수');ax.set_ylabel('월간 거래 금액(만 원)');ax.set_title(f'앱 사용 빈도와 거래 금액 (상관계수 {r:.2f})')
    save(fig,'p027_027')
def p028_028():
    fig,axs=plt.subplots(1,3,figsize=(10,3.4))
    for ax,rho,t in zip(axs,[0.85,-0.85,0],['공분산 > 0 (양의 관계)','공분산 < 0 (음의 관계)','공분산 ≈ 0 (관계 없음)']):
        z1=rng.normal(size=40);z2=rng.normal(size=40);x=z1;y=rho*z1+np.sqrt(1-rho**2)*z2
        ax.scatter(x,y,s=16,color=INK);ax.axhline(0,color=MUT,lw=1.2);ax.axvline(0,color=MUT,lw=1.2)
        for tx,ty,s in [(1.9,2.2,'I'),(-2.4,2.2,'II'),(-2.4,-2.6,'III'),(1.9,-2.6,'IV')]: ax.text(tx,ty,s,fontsize=12,color=PUR)
        ax.set_xlim(-3,3);ax.set_ylim(-3,3);ax.set_xticks([]);ax.set_yticks([]);ax.set_title(t,fontsize=12)
    fig.suptitle('평균을 원점으로 놓았을 때 점이 몰린 사분면이 공분산의 부호를 정한다',fontsize=11,color=MUT,y=0.02)
    save(fig,'p028_028')
def p029_029():
    fig,axs=plt.subplots(1,5,figsize=(11,2.6))
    for ax,rho,t in zip(axs,[-1,-0.7,0,0.7,1],['r = −1','−1 < r < 0','r = 0','0 < r < 1','r = +1']):
        x=np.sort(rng.uniform(0,1,14));y=rho*x+np.sqrt(1-rho**2)*rng.uniform(-0.5,0.5,14) if abs(rho)<1 else rho*x
        if rho==0: y=rng.uniform(0,1,14)
        ax.scatter(x,y,s=12,color=INK);ax.set_xticks([]);ax.set_yticks([]);ax.set_xlabel(t,fontsize=12)
    save(fig,'p029_029')
dates=np.arange(100)
app=np.clip(15+8*np.sin(dates/5)+rng.normal(0,5,100),0,30);sav=500+25*np.roll(app,3)+rng.normal(0,120,100)
def p032_030():
    fig,ax=plt.subplots(figsize=(10,3.8));ax2=ax.twinx()
    ax.plot(dates,app,color=BLUE,lw=1.6,label='앱 사용 횟수');ax2.plot(dates,sav,color=AMB,lw=1.6,label='저축액')
    ax.set_xlabel('날짜(1월 1일부터 일 수)');ax.set_ylabel('앱 사용 횟수',color=BLUE);ax2.set_ylabel('저축액(천 원)',color=AMB)
    ax2.spines['right'].set_visible(True);ax.set_title('핀테크 앱 사용 빈도와 저축액의 시계열')
    save(fig,'p032_030')
def p032_031():
    fig,ax=plt.subplots(figsize=(10,3.6))
    w=14;cc=[np.corrcoef(app[i-w-3:i-3],sav[i-w:i])[0,1] for i in range(w+3,100)]
    ax.plot(range(w+3,100),cc,color=BLUE,lw=2);ax.axhline(0,color=MUT,lw=1)
    ax.set_ylim(-1,1);ax.set_xlabel('날짜(일 수)');ax.set_ylabel('상관계수');ax.set_title('앱 사용(3일 전)과 오늘 저축액의 상관 — 14일 창으로 움직이며 계산')
    save(fig,'p032_031')
# ---------- 1.4 시각화 ----------
def p035_033():
    fig,ax=plt.subplots(figsize=(7.5,4));d=rng.normal(1.0,0.22,100)*1e6
    ax.hist(d/1e4,bins=18,color=BLUE,edgecolor='white');ax.set_xlabel('하루 거래량(만 주)');ax.set_ylabel('일수');ax.set_title('일일 주식 거래량의 분포 — 히스토그램')
    save(fig,'p035_033')
def p035_034():
    fig,ax=plt.subplots(figsize=(7.5,4))
    ax.bar(['예금','적금','대출','투자','보험'],[5000,3500,2000,1500,1000],color=BLUE);ax.set_ylabel('고객 수(명)');ax.set_title('금융상품별 고객 수 — 막대그래프')
    save(fig,'p035_034')
def p036_035():
    fig,ax=plt.subplots(figsize=(8,3.8));m=['2023-02','03','04','05','06','07','08','09','10','11','12','2024-01']
    v=[2.2,3.6,4.4,1.1,3.7,1.8,2.4,3.5,2.7,1.5,1.4,4.5];ax.bar(m,v,color=BLUE);ax.set_ylabel('거래량(백만 주)');ax.set_xlabel('월');ax.set_title('월별 주식 거래량 — 시계열 막대그래프')
    plt.setp(ax.get_xticklabels(),rotation=40);save(fig,'p036_035')
def p036_036():
    fig,ax=plt.subplots(figsize=(9,3.6));p=100+np.cumsum(rng.normal(0,0.55,250))
    ax.plot(p,color=BLUE,lw=1.4);ax.grid(alpha=0.3);ax.set_xlabel('거래일(1년)');ax.set_ylabel('주가(달러)');ax.set_title('일일 주가 변동 — 선 그래프')
    save(fig,'p036_036')
def p037_037():
    fig,ax=plt.subplots(figsize=(7.5,4.2));r=rng.uniform(0,10,50);ret=0.5*r+rng.normal(0,2,50)-0.5
    ax.scatter(r,ret,color=BLUE,s=24);ax.grid(alpha=0.3);ax.set_xlabel('위험(변동성)');ax.set_ylabel('수익률(%)');ax.set_title('투자상품의 위험과 수익률 — 산점도')
    save(fig,'p037_037')
def p037_038():
    fig,ax=plt.subplots(figsize=(7.5,4.4));n=20;cap=rng.uniform(3,100,n);prof=rng.uniform(1,20,n);g=rng.uniform(0,1,n)
    sc=ax.scatter(cap,prof,s=g*500+20,c=g,cmap='viridis',alpha=0.6,edgecolor='k',linewidth=0.5);cb=fig.colorbar(sc,ax=ax);cb.set_label('성장률')
    ax.set_xlabel('시가총액(십억 달러)');ax.set_ylabel('수익성(%)');ax.set_title('기업 규모·수익성·성장률 — 버블차트 (원 크기 = 성장률)')
    save(fig,'p037_038')
ITEMS=[('주식',40,'#f4a3a3'),('채권',30,'#8ec0f2'),('부동산',15,'#a9eba9'),('현금',10,'#fbd3a5'),('원자재',5,'#f7a8d4')]
def p038_039():
    fig,ax=plt.subplots(figsize=(7.5,4.4));ax.axis('off');ax.set_xlim(0,100);ax.set_ylim(0,100)
    rects=[(0,0,70,57.1),(0,57.1,70,42.9),(70,0,30,50),(70,50,30,33.3),(70,83.3,30,16.7)]
    for (x,y,w,h),(n,v,c) in zip(rects,ITEMS):
        ax.add_patch(Rectangle((x,y),w,h,fc=c,ec='white',lw=3));ax.text(x+w/2,y+h/2,f'{n}\n{v}%',ha='center',va='center',fontsize=13)
    ax.set_title('자산 배분 — 트리맵');save(fig,'p038_039')
def p038_040():
    fig,ax=plt.subplots(figsize=(6,4.4))
    ax.pie([v for _,v,_ in ITEMS],labels=[n for n,_,_ in ITEMS],colors=[c for *_,c in ITEMS],autopct='%.1f%%',startangle=90,counterclock=False,wedgeprops=dict(edgecolor='white'))
    ax.set_title('자산 배분 — 파이 차트');save(fig,'p038_040')
def p039_041():
    fig,ax=plt.subplots(figsize=(9,3.6));ax.set_xlim(-4,4);ax.set_ylim(0,10);ax.set_yticks([])
    ax.add_patch(Rectangle((-0.67,3.5),1.34,3,fc='#f6a3a3',ec=INK,lw=1.5));ax.plot([0,0],[3.5,6.5],color=AMB,lw=3)
    ax.plot([-2.7,-0.67],[5,5],color=BLUE);ax.plot([0.67,2.7],[5,5],color=BLUE);ax.plot([-2.7,-2.7],[4.3,5.7],color=INK,lw=2);ax.plot([2.7,2.7],[4.3,5.7],color=INK,lw=2)
    for xo in [-3.1,-2.9,2.85,3.05]: ax.add_patch(Circle((xo,5),0.08,fc=GREEN,ec=INK))
    ax.text(-3.0,7.8,'이상치',ha='center',fontsize=12);ax.text(2.95,7.8,'이상치',ha='center',fontsize=12)
    ax.annotate('',xy=(-3.0,5.3),xytext=(-3.0,7.6),arrowprops=dict(arrowstyle='->'));ax.annotate('',xy=(2.95,5.3),xytext=(2.95,7.6),arrowprops=dict(arrowstyle='->'))
    ax.text(-2.7,2.6,'"최솟값"\n(Q1 − 1.5·IQR)',ha='center',fontsize=11);ax.text(2.7,2.6,'"최댓값"\n(Q3 + 1.5·IQR)',ha='center',fontsize=11)
    ax.text(-0.67,1.6,'Q1\n(25%)',ha='center',fontsize=11);ax.text(0.67,1.6,'Q3\n(75%)',ha='center',fontsize=11);ax.text(0,7.0,'중앙값',ha='center',fontsize=11,color=AMB)
    ax.annotate('',xy=(-0.67,8.6),xytext=(0.67,8.6),arrowprops=dict(arrowstyle='<->'));ax.text(0,9.0,'사분위범위 (IQR)',ha='center',fontsize=12)
    ax.set_title('박스 플롯 읽기');save(fig,'p039_041')
OH=[(100,103,98,102),(102,104.5,100,104),(104,106,101,103.5),(103,105.5,100,105),(105,108,103,107),(107,110,105,108),(108,111,106,109),(109,112,107,110),(110,114,109,112),(112,116,110,114)]
VOL=[1000,1200,1100,1300,1400,1500,1600,1700,1800,2000]
def ohlc(kind):
    fig,(ax,av)=plt.subplots(2,1,figsize=(8,4.6),gridspec_kw={'height_ratios':[3,1]},sharex=True)
    for i,(o,h,l,c) in enumerate(OH):
        col='#1f7a52' if c>=o else RED;ax.plot([i,i],[l,h],color=col,lw=1.3)
        if kind=='candle': ax.add_patch(Rectangle((i-0.3,min(o,c)),0.6,abs(c-o),fc=col,ec=col))
        else: ax.plot([i-0.3,i],[o,o],color=col,lw=2);ax.plot([i,i+0.3],[c,c],color=col,lw=2)
        av.bar(i,VOL[i],color=col,width=0.95)
    ax.set_ylabel('가격');av.set_ylabel('거래량');ax.grid(alpha=0.3);av.set_xticks(range(10));av.set_xticklabels([f'1/{d+1}' for d in range(10)])
    ax.set_title('거래량과 함께 그린 '+('캔들스틱 차트' if kind=='candle' else 'OHLC 차트'));return fig
def p040_042(): save(ohlc('candle'),'p040_042')
def p041_044(): save(ohlc('ohlc'),'p041_044')
def p040_043():
    fig,ax=blank(7,4.4)
    for x,col,top,bot,name in [(30,'#18a85a','종가','시가','상승'),(70,RED,'시가','종가','하락')]:
        ax.plot([x,x],[3,57],color=INK,lw=2.5);ax.add_patch(Rectangle((x-6,15),12,28,fc=col,ec=INK,lw=1.5))
        ax.text(x,59,'고가',ha='center',fontsize=13,weight='bold');ax.text(x,-1,'저가',ha='center',fontsize=13,weight='bold')
        ax.text(x+(-8 if x<50 else 8),43,top,ha='right' if x<50 else 'left',va='center',fontsize=13,weight='bold')
        ax.text(x+(-8 if x<50 else 8),15,bot,ha='right' if x<50 else 'left',va='center',fontsize=13,weight='bold')
        ax.text(x,29,name,ha='center',va='center',fontsize=13,color='white',weight='bold')
    ax.set_ylim(-4,64);save(fig,'p040_043')
def p041_045():
    fig,ax=blank(7,4.4)
    for x,col,o,c,name in [(30,'#18a85a',12,46,'상승'),(70,RED,46,12,'하락')]:
        ax.plot([x,x],[3,57],color=col,lw=4);ax.plot([x-7,x],[o,o],color=col,lw=4);ax.plot([x,x+7],[c,c],color=col,lw=4)
        ax.text(x-8,o,'시가',ha='right',va='center',fontsize=13);ax.text(x+8,c,'종가',ha='left',va='center',fontsize=13)
        ax.text(x,59,'고가',ha='center',fontsize=13);ax.text(x,-1,'저가',ha='center',fontsize=13);ax.text(x,30,name,ha='center',fontsize=12,color=col,weight='bold',bbox=dict(fc='white',ec='none'))
    ax.set_ylim(-4,64);save(fig,'p041_045')
TK=['AAPL','GOOGL','MSFT','AMZN','META']
CM=np.array([[1,.7,.6,.5,.4],[.7,1,.8,.6,.5],[.6,.8,1,.7,.6],[.5,.6,.7,1,.8],[.4,.5,.6,.8,1]])
def heat(cmap,name,title):
    fig,ax=plt.subplots(figsize=(6.2,5));im=ax.imshow(CM,cmap=cmap,vmin=0,vmax=1)
    ax.set_xticks(range(5));ax.set_xticklabels(TK);ax.set_yticks(range(5));ax.set_yticklabels(TK)
    for i in range(5):
        for j in range(5): ax.text(j,i,f'{CM[i,j]:.1f}',ha='center',va='center',color='white' if CM[i,j]>0.75 else INK)
    fig.colorbar(im,ax=ax,label='상관계수');ax.set_title(title);save(fig,name)
def p042_046(): heat('Reds','p042_046','기술주 다섯 종목의 상관계수 — 붉은 척도')
def p042_047(): heat('Blues','p042_047','같은 상관계수 — 푸른 척도')
def p043_048():
    fig,ax=plt.subplots(figsize=(9,4.6));ax.axis('off');ax.set_xlim(0,100);ax.set_ylim(0,60)
    def R(x,y,w,h,c,t,fs=11):
        ax.add_patch(Rectangle((x,y),w,h,fc=c,ec='white',lw=2.5));ax.text(x+1,y+h-1,t,va='top',fontsize=fs,color='white' if c in('#5b66d6','#d9573f','#1aa37a') else INK)
    R(0,0,58,56,'#9aa3f2','북아메리카',12);R(1,1,33,49,'#7b86ee','미국');R(2,26,18,20,'#5b66d6','기술');R(21,26,12,20,'#5b66d6','금융');R(2,2,31,22,'#8b95f0','기타 업종')
    R(35,36,22,14,'#5b66d6','캐나다')
    R(58,0,24,56,'#ee8a76','유럽',12);R(59,20,11,30,'#d9573f','영국');R(70.5,20,11,30,'#d9573f','독일')
    R(82,0,18,56,'#4fd0a6','아시아',12);R(83,30,16,20,'#1aa37a','일본');R(83,12,16,16,'#1aa37a','중국')
    ax.set_title('글로벌 주식시장 시가총액 구조 — 대륙 → 국가 → 업종 트리맵');save(fig,'p043_048')
def p043_049():
    fig,ax=plt.subplots(figsize=(8,4.6));pts=rng.uniform(0,1,(20,2))
    ax.set_facecolor('#eef1f7')
    from itertools import combinations
    pairs=sorted(combinations(range(20),2),key=lambda p:np.hypot(*(pts[p[0]]-pts[p[1]])))[:6]
    for a,b in pairs: ax.plot(*zip(pts[a],pts[b]),color=MUT,lw=1.8)
    ax.scatter(pts[:,0],pts[:,1],color=RED,s=40,zorder=3);ax.set_xticks([]);ax.set_yticks([])
    ax.set_title('금융 거래 네트워크 — 점 20개 중 일부만 연결된 희소한 구조');save(fig,'p043_049')
if __name__=='__main__':
    for k,v in list(globals().items()):
        if k.startswith('p0') and callable(v): v()
