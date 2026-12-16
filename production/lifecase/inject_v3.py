import sys,re,html,json
sys.path.insert(0,'/home/claude/work/build')
import upgrade as U, levels_a, levels_b
from content_common import C
E=html.escape
REPO='/home/claude/statistics_note'
L={};L.update(levels_a.L);L.update(levels_b.L)
def inline(lv,a):
    sp=json.dumps(a['chart'],ensure_ascii=False).replace('</','<\\/')
    talk=''.join(U.say(w,t) for w,t in a['lines'])
    return f'''<div class="lc-inline" id="anim-{lv}"><div class="lc-ihead"><span class="lc-no lc-no-i">▶ 움직이는 그림</span><b>{E(a['title'])}</b></div>
<div class="lc-body"><div class="lc-talk">{talk}</div><figure class="lc-fig"><canvas aria-label="{E(a['title'])}"></canvas><div class="lc-beat" aria-live="polite"></div>
<div class="lc-ctrl"><button type="button" class="bt lc-play">▶ 재생</button><button type="button" class="bt lc-re">↺ 처음부터</button><input type="range" class="lc-sl" min="0" max="1000" value="0" aria-label="장면 이동"></div><div class="lc-read"></div>
<script type="application/json">{sp}</script></figure></div><p class="lc-take"><b>핵심</b> {E(a['take'])}</p></div>'''
tot=0
for page,lvs in L.items():
    fn=f'{REPO}/{page}.html';t=open(fn,encoding='utf8').read()
    for lv,a in lvs.items():
        if f'id="anim-{lv}"' in t: continue
        key=f'<div class="quiz" data-quiz="{lv}">'
        if key in t: k=t.find(key)
        else:
            s0=t.find(f'<section class="level" id="{lv}">');assert s0>0,(page,lv)
            e=t.find('<section',s0+10);k=t.rfind('</div>',s0,e)
        t=t[:k]+inline(lv,a)+t[k:];tot+=1
    open(fn,'w',encoding='utf8').write(t)
print('inline',tot)
# 모의고사: 복습 개념 애니메이션
MOCK={
 'ch04/2-10_mock_exam':[
  C('표본평균의 분포 — n이 커질 때','복습 · 표본분포',('asst','n이 커지면 표본평균 분포가 어떻게 돼요?'),('x2','지수분포에서 n = 1 → 4 → 16 → 64.'),[('doc','폭은 σ/√n, 모양은 종 모양으로.')],
    dict(type='meansn',d={'t':'exp','m':5},ns=[1,4,16,64],reps=900,bins=[0,20,60],xl='표본평균',h=290),'표준오차 = σ/√n, n이 크면 정규.'),
  C('모집단 → 표본 → 구간','복습 · 추정',('moa','표본 하나로 구간을 만드는 흐름을 다시 보고 싶어요.'),('x3','모집단에서 표본을 뽑아 x̄를 쌓아요.'),[('doc','x̄ ± 임계값 × SE가 구간이에요.')],
    dict(type='popsample',d={'t':'norm','m':50,'s':10},n=25,reps=120,slow=3,bins=[42,58,32],vr=[20,80],popLabel='모집단',dg=1,h=330,dur=10000),'통계량의 분포가 구간의 근거.'),
  C('Z표 읽기 — 1.645, 1.96, 2.576','복습 · Z표',('sia','표에서 임계값을 어떻게 찾았죠?'),('x1','왼쪽 넓이 0.95, 0.975, 0.995를 찾아요.'),[('doc','양측 95%는 0.975 → 1.96.')],
    dict(type='ztable',frames=[1.645,1.96,2.576],h=320,dur=9000),'양측 (1 − α) 구간의 임계값은 1 − α/2 분위수.'),
  C('t와 Z — 자유도에 따라','복습 · t분포',('asst','언제 t?'),('x2','df = 2 → 30, 점선 Z.'),[('doc','σ 모르면 t, 자유도 n − 1.')],
    dict(type='curve',kind='t',range=[-5,5],ref={'kind':'norm','m':0,'s':1},frames=[{'df':v,'shade':{'m':'two','a':1.96}} for v in [2,5,30]],labels=['df = 2','df = 5','df = 30'],xl='t',h=270),'소표본 + σ 모름 → t.'),
  C('χ² 만들기 — 분산의 분포','복습 · 카이제곱',('moa','분산 구간은 왜 χ²?'),('x3','(n−1)S²/σ²를 쌓아요(n = 10).'),[('doc','자유도 9 카이제곱과 겹쳐요.')],
    dict(type='hist',d={'t':'chisq','k':9},n=1500,bins=[0,30,40],xl='(n−1)S²/σ²',pdf={'kind':'chi','df':9,'label':'χ²(9)'},marks=['mean'],h=290),'분산 추정 = 카이제곱.'),
  C('구간 100개의 적중률','복습 · 신뢰수준',('sia','95%의 뜻!'),('x2','구간 100개.'),[('doc','약 95개가 참값을 품어요.')],
    dict(type='ci',d={'t':'norm','m':50,'s':10},mu=50,n=25,reps=100,sigma=10,conf=0.95,range=[42,58],xl='평균',muLabel='참값',dg=0,seed=101),'신뢰수준 = 방법의 적중률.')],
 'ch05/3-6_mock_exam':[
  C('p값 = 우연의 드묾 — 모의실험','복습 · p값',('moa','p값을 다시 한 번.'),('x3','H₀에서 z 3,000개, 관측 z = 2.2 양쪽.'),[('doc','양측 p ≈ 0.028.')],
    dict(type='hist',d={'t':'norm','m':0,'s':1},n=3000,bins=[-4,4,40],xl='z',obs={'v':2.2,'side':'two','c':0,'label':'관측'},h=290),'p값 = H₀에서 관측 이상으로 극단적일 확률.'),
  C('α · β · 검정력','복습 · 오류',('asst','두 오류의 관계?'),('x2','기준선을 옮겨요.'),[('doc','α를 줄이면 β가 늘어요.')],
    dict(type='errors',frames=[{'c':c,'d':2.5} for c in [1.28,1.645,2.33]],labels=['α 10%','α 5%','α 1%'],h=300),'α와 β는 줄다리기, 표본을 키우면 둘 다 줄일 수 있다.'),
  C('거짓 발견 비율','복습 · 해석',('sia','유의하면 진짜?'),('x1','가설 100개, 진짜 10개.'),[('doc','유의한 것 중 약 1/3이 거짓일 수 있어요.')],
    dict(type='fdr',N=100,cols=20,trueN=10,power=0.8,alpha=0.05,h=320,dur=9000),'기각했다고 다 진짜는 아니다.'),
  C('대응표본 — 짝이 있으면','복습 · 두 집단',('moa','전후 자료!'),('x3','20명 전후.'),[('doc','차이로 t검정.')],
    dict(type='paired',d={'t':'norm','m':60,'s':10},n=20,eff=2.5,esd=3,yl='수치',dg=2),'같은 대상의 전후 = 대응표본.'),
  C('ANOVA — 세 집단','복습 · 분산분석',('asst','세 집단!'),('x2','세 프로그램 18명.'),[('doc','F = 14.39.')],
    dict(type='groups',anova=True,groups=[{'v':levels_b.LEC,'n':6,'label':'강의식'},{'v':levels_b.HAN,'n':6,'label':'실습형'},{'v':levels_b.ONL,'n':6,'label':'온라인'}],yl='점수',dg=2,range=[60,90]),'셋 이상 = 분산분석.'),
  C('다중검정 — 20번 하면','복습 · 다중비교',('sia','여러 번 검정하면?'),('x3','효과 없는 검정 20개 × 30번.'),[('doc','적어도 하나 유의 약 64%.')],
    dict(type='multitest',k=20,rows=30,alpha=0.05,h=320,dur=8000),'보정 없이 여러 번 검정하면 거짓 경보가 쌓인다.')],
}
import inject_v2 as I2
for page,items in MOCK.items():
    fn=f'{REPO}/{page}.html';t=open(fn,encoding='utf8').read()
    if 'id="concept"' in t: continue
    a=t.find('<section class="level lc-sec" id="life">');t=t[:a]+I2.concept_html(items)+t[a:]
    open(fn,'w',encoding='utf8').write(t);print('mock',page,len(items))
