import re, json
SRC='/home/claude/statistics_note/ch01/1-1_what_is_statistics.html'
OUT='/home/claude/statistics_note/ch01/'
t0=open(SRC,encoding='utf8').read()
OLD_TITLE='통계학이란? — 표본과 통계량, 자료의 정리, 분포의 특성, 데이터 시각화'
m=re.search(r'<meta name="description" content="([^"]+)"',t0); OLD_DESC=m.group(1)

def cut_section(t,sid):
    a=t.find(f'<section class="level" id="{sid}">')
    if a<0: raise SystemExit('no '+sid)
    b=t.find('<section class="level"',a+10)
    return t[:a]+t[b:]

PARTS=[
 dict(num='1.1',file='1-1_sample_statistic',levels=[1,2],title='표본과 통계량 — 일부를 보고 전체를 말하는 법',
  desc='우연의 과학통계학 1.1: 통계학의 개념과 체계(수집·분류·분석·해석), 모집단과 표본, 모수와 통계량, 건전지 평균수명 가설검정 예제, 통계량이 확률변수인 이유를 그림과 애니메이션 사례로 풀어 쓴 해설',
  h1='표본과 통계량<br>— 한 숟가락으로 국 전체의 간을 본다',
  q='핵심 질문 — 일부만 조사하고도 전체를 말할 수 있을까? 표본마다 숫자가 달라지는데 믿어도 될까?',
  lead='통계학은 <b>불확실한 상황에서 현명한 의사결정을 하기 위한 이론과 방법의 체계</b>입니다. 전수조사 대신 <b>표본</b>을 뽑아 <b>통계량</b>을 계산하고, 그것으로 모집단의 <b>모수</b>를 짐작합니다. 통계량은 뽑을 때마다 달라지는 <b>확률변수</b>라는 점이 이 장의 출발점입니다.',
  kpis=[('g','통계학의 체계','수집 → 분류 → 분석 → 해석'),('a','모집단과 표본','전수조사 vs 표본조사'),('m','모수와 통계량','μ, σ ↔ x̄, s'),('b','확률변수','통계량은 표본마다 흔들린다')],
  three=['<b>무엇을</b> — 모집단·표본·모수·통계량의 뜻과, 표본 통계량으로 모수를 추정·검정하는 큰 흐름을 익힙니다.','<b>왜 중요한가</b> — 모든 통계 분석은 "일부로 전체를 말하는" 일입니다. 통계량이 흔들린다는 사실을 알아야 결과를 과신하지 않습니다.','<b>업무에서는</b> — 고객 설문, 품질 검사, 여론조사처럼 전체를 다 볼 수 없는 모든 조사의 첫걸음입니다.'],
  sum=[('체계','수집 → 분류 → 분석 → 해석','앞 둘은 기술통계, 뒤 둘은 추리통계'),('모수','모집단의 특성 수치 (μ, σ², ρ)','보통 모른다 — 추정 대상'),('통계량','표본의 특성 수치 (x̄, s², r)','표본마다 달라지는 확률변수'),('검정','Z = (x̄ − μ₀) / (σ/√n)','표본 통계량이 모수 가설과 맞는지 판정')]),
 dict(num='1.2',file='1-2_data_distribution',levels=[3,4,5,6],title='자료의 정리와 분포의 특성 — 중심·흩어짐·모양',duel=True,
  desc='우연의 과학통계학 1.2: 변수와 자료의 종류(명목·서열·등간·비율, 이산·연속), 집중화 경향(평균·중앙값·최빈값), 분산도(분산·표준편차·변동계수·범위), 편향성(왜도·첨도)과 연봉 대결을 애니메이션 사례로 풀어 쓴 해설',
  h1='자료의 정리와 분포의 특성<br>— 중심, 흩어짐, 모양',
  q='핵심 질문 — 평균 하나로 데이터를 다 말할 수 있을까? 무엇을 더 봐야 할까?',
  lead='모은 자료는 먼저 <b>종류</b>(명목·서열·등간·비율)를 가린 뒤, 분포를 세 가지 눈으로 읽습니다. <b>중심</b>(평균·중앙값·최빈값), <b>흩어짐</b>(분산·표준편차·변동계수·범위), <b>모양</b>(왜도·첨도)입니다.',
  kpis=[('g','자료의 종류','명목·서열·등간·비율'),('a','중심','평균·중앙값·최빈값'),('m','흩어짐','분산·표준편차·변동계수'),('b','모양','왜도·첨도'),('r','대결','사장 한 명이 바꾼 평균')],
  three=['<b>무엇을</b> — 자료의 종류를 나누고, 분포를 중심·흩어짐·모양의 지표로 요약하는 법을 익힙니다.','<b>왜 중요한가</b> — 평균 하나만 보면 극단값·흩어짐·치우침을 놓쳐 잘못 판단합니다.','<b>업무에서는</b> — 매출·연봉·카드 사용 금액 요약 보고, 이상 거래 탐지의 첫걸음입니다.'],
  sum=None),
 dict(num='1.3',file='1-3_correlation_causation',levels=[7],title='상관관계와 인과관계 — 함께 움직인다고 원인일까',
  desc='우연의 과학통계학 1.3: 상관관계의 특징, 공분산과 피어슨 상관계수, 두 지표의 비교, 그레인저 인과성과 RCT·회귀분석·도구변수·차분법·성향점수 매칭·구조방정식 등 인과 분석 방법을 애니메이션 사례로 풀어 쓴 해설',
  h1='상관관계와 인과관계<br>— 함께 움직인다고 원인일까',
  q='핵심 질문 — 앱을 많이 쓰는 사람이 저축을 많이 한다면, 앱이 저축을 늘린 걸까?',
  lead='두 변수가 함께 움직이는 정도는 <b>공분산</b>과 <b>상관계수</b>로 잽니다. 하지만 <b>상관은 인과가 아닙니다</b>. 원인을 따지려면 시간의 앞뒤를 보거나(그레인저 인과성) 실험·특별한 설계(RCT, 차분법, 성향점수 매칭 등)가 필요합니다.',
  kpis=[('g','상관의 특징','존재·강도·방향·형태·예측'),('a','공분산','방향은 알지만 단위에 흔들림'),('m','상관계수','−1 ~ 1로 표준화'),('b','인과 분석','RCT·차분법·그레인저 등')],
  three=['<b>무엇을</b> — 공분산과 상관계수의 계산과 해석, 둘의 차이, 인과관계를 따지는 분석 방법들을 익힙니다.','<b>왜 중요한가</b> — 상관을 인과로 읽는 실수는 마케팅·정책·투자에서 가장 비싼 실수입니다.','<b>업무에서는</b> — 캠페인 효과 측정, A/B 테스트 설계, 지표 간 관계 보고의 기본입니다.'],
  sum=[('관계의 방향','공분산 Σ(x−μx)(y−μy)/n','단위에 따라 크기가 달라짐'),('관계의 강도','상관계수 r = Cov/(σxσy)','−1~1, 선형 관계만 측정'),('이상치','스피어만 순위 상관','평균 대신 순위를 써서 덜 흔들림'),('인과','RCT·차분법·성향점수·그레인저','상관 ≠ 인과, 설계로 따진다')]),
 dict(num='1.4',file='1-4_data_visualization',levels=[8],title='데이터 시각화 — 자료와 목적에 맞는 차트',
  desc='우연의 과학통계학 1.4: 수치형·범주형·시계열 자료에 맞는 차트, 산점도·버블차트·파이·트리맵, 박스 플롯과 이상치, 캔들스틱·OHLC 차트, 히트맵·트리맵·네트워크 그래프를 애니메이션 사례로 풀어 쓴 해설',
  h1='데이터 시각화<br>— 자료와 목적에 맞는 차트 고르기',
  q='핵심 질문 — 같은 데이터라도 어떤 차트로 그리느냐에 따라 보이는 것이 달라질까?',
  lead='차트는 <b>자료의 종류</b>(수치형·범주형·시계열)와 <b>보여 주려는 것</b>(분포·비교·추이·관계·비중·이상치)에 맞춰 고릅니다. 히스토그램·막대·선·산점도·버블·파이·트리맵·박스 플롯·캔들스틱·히트맵·네트워크 그래프를 차례로 봅니다.',
  kpis=[('g','분포·비교','히스토그램·막대그래프'),('a','추이','선 그래프·시계열 막대'),('m','관계·비중','산점도·버블·파이·트리맵'),('b','이상치','박스 플롯'),('r','금융·고급','캔들스틱·히트맵·네트워크')],
  three=['<b>무엇을</b> — 자료의 종류와 목적에 맞는 차트를 고르고 읽는 법을 익힙니다.','<b>왜 중요한가</b> — 잘못 고른 차트는 숫자가 맞아도 엉뚱한 결론으로 이끕니다.','<b>업무에서는</b> — 보고서·대시보드 차트 선택, 이상 거래 탐지, 주가·자산 배분 보고의 기본입니다.'],
  sum=[('분포','히스토그램','구간 폭에 따라 모양이 달라 보임'),('비교·추이','막대·선 그래프','축을 0에서 시작했는지 확인'),('관계·비중','산점도·버블·파이·트리맵','파이는 작은 비중 비교가 어려움'),('이상치','박스 플롯','Q1−1.5·IQR, Q3+1.5·IQR 밖'),('가격','캔들스틱·OHLC','시가·고가·저가·종가 + 거래량'),('다차원','히트맵·트리맵·네트워크','색·면적·연결로 표현')]),
]
LV_NAMES={1:'① 통계학의 체계',2:'② 모수와 통계량',3:'③ 자료의 종류',4:'④ 집중화 경향',5:'⑤ 분산도',6:'⑥ 편향성',7:'⑦ 상관과 인과',8:'⑧ 시각화'}
LV_ANCHOR={1:'#lv1',2:'#lv2',3:'#lv3',4:'#lv4',5:'#lv5',6:'#lv6',7:'#lv7',8:'#lv8'}

def json_block(t,idattr):
    k=t.find(f'id="{idattr}">'); a=t.find('>',k)+1; b=t.find('</script>',a); return a,b

for P in PARTS:
    t=t0
    for lv in range(1,9):
        if lv not in P['levels']: t=cut_section(t,f'lv{lv}')
    if not P.get('duel'): t=cut_section(t,'duel')
    fn=P['file']+'.html'
    t=t.replace(OLD_TITLE,P['title']).replace(OLD_DESC,P['desc'])
    t=t.replace('1-1_what_is_statistics',P['file'])
    t=t.replace('og_ch01_1.png',f'og_ch01_{P["num"][-1]}.png')
    t=t.replace('통계학의 기초 1.1',f'통계학의 기초 {P["num"]}').replace('1장 통계학의 기초 · 1.1',f'1장 통계학의 기초 · {P["num"]}')
    t=t.replace('"num": "1.1"',f'"num": "{P["num"]}"').replace('"number": "1.1"',f'"number": "{P["num"]}"').replace('통계학의 기초 1.1, v1.0',f'통계학의 기초 {P["num"]}, v1.0')
    # remove hreflang alternates
    t=re.sub(r'<link rel="alternate" hreflang="[^"]+" href="[^"]+">','',t)
    # i18n switcher: ko only
    t=re.sub(r'var C=\{"langs": \[.*?\], "urls": \{.*?\}, "cur": "ko", "auto": true',
             'var C={"langs": [["ko", "한국어"]], "urls": {"ko": "'+fn+'"}, "cur": "ko", "auto": false',t,count=1,flags=re.S)
    t=t.replace('"banner": true, "select": true}','"banner": false, "select": false}',1)
    # nav
    links='<a href="#three">3줄 요약</a><a href="#cast">등장인물</a><a href="#story">오늘의 이야기</a><a href="#map">큰 그림</a>'+''.join(f'<a href="#lv{l}">{LV_NAMES[l]}</a>' for l in P['levels'])+('<a href="#duel">대결</a>' if P.get('duel') else '')+'<a href="#life">실생활 사례</a><a href="#sum">정리</a><a href="#outro">아웃트로</a><a href="#kg">지식 색인</a><a href="#export">꾸러미</a>'
    t=re.sub(r'<div class="links">.*?</div>','<div class="links">'+links+'</div>',t,count=1,flags=re.S)
    # hero
    t=re.sub(r'<h1>.*?</h1>','<h1>'+P['h1']+'</h1>',t,count=1,flags=re.S)
    t=re.sub(r'<p class="q">.*?</p>','<p class="q">'+P['q']+'</p>',t,count=1,flags=re.S)
    t=re.sub(r'<p class="lead">.*?</p>','<p class="lead">'+P['lead']+'</p>',t,count=1,flags=re.S)
    kp=''.join(f'<div class="kpi {c}"><b>{a}</b><span>{b}</span></div>' for c,a,b in P['kpis'])
    t=re.sub(r'(<section class="kpis" aria-label="숫자 요약">).*?(</section>)',r'\g<1>'+kp+r'\g<2>',t,count=1,flags=re.S)
    t=re.sub(r'(<h3>처음 오신 분께 — 이 페이지를 3줄로</h3><ol>).*?(</ol>)',r'\g<1>'+''.join('<li>'+x+'</li>' for x in P['three'])+r'\g<2>',t,count=1,flags=re.S)
    # map rows: keep header + rows for levels
    def mapfix(m):
        rows=re.findall(r'<tr>.*?</tr>',m.group(0),flags=re.S)
        keep=[rows[0]]+[rows[l] for l in P['levels']]
        return '<table class="tb">'+''.join(keep)+'</table>'
    a=t.find('<section class="level" id="map">'); b=t.find('</section>',a)
    seg=re.sub(r'<table class="tb">.*?</table>',mapfix,t[a:b],count=1,flags=re.S)
    seg=re.sub(r'여덟 단계지만 한 단계씩 짧아요\.',f'{len(P["levels"])}단계예요.' if len(P['levels'])>1 else '한 단계를 깊게 봐요.',seg)
    t=t[:a]+seg+t[b:]
    if P['sum']:
        rows=''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a,b,c in P['sum'])
        a=t.find('<section class="level" id="sum">'); b=t.find('</section>',a)
        seg=re.sub(r'<table class="tb">.*?</table>','<table class="tb"><tr><th>무엇을 보나</th><th>지표·방법</th><th>주의</th></tr>'+rows+'</table>',t[a:b],count=1,flags=re.S)
        t=t[:a]+seg+t[b:]
    else:
        a=t.find('<section class="level" id="sum">'); b=t.find('</section>',a)
        seg=re.sub(r'<tr><td>관계</td>.*?</tr>','',t[a:b],flags=re.S)
        t=t[:a]+seg+t[b:]
    # PAGE json: quiz & ladder filter
    i=t.find('var PAGE=')+len('var PAGE='); Pj,end=json.JSONDecoder().raw_decode(t[i:])
    keepanch=[LV_ANCHOR[l] for l in P['levels']]
    Pj['quiz']={k:v for k,v in Pj['quiz'].items() if k in [f'lv{l}' for l in P['levels']]}
    # kg
    a,b=json_block(t,'kg-raw'); kg=json.loads(t[a:b])
    kg['nodes']=[n for n in kg['nodes'] if n.get('anchor') in keepanch or n.get('anchor','')=='' ]
    ids={n['id'] for n in kg['nodes']}
    kg['edges']=[e for e in kg['edges'] if e['s'] in ids and e['o'] in ids]
    t=t[:a]+json.dumps(kg,ensure_ascii=False)+t[b:]
    Pj['ladder']=[x for x in Pj['ladder'] if x in ids]
    i=t.find('var PAGE=')+len('var PAGE='); _,end=json.JSONDecoder().raw_decode(t[i:])
    t=t[:i]+json.dumps(Pj,ensure_ascii=False)+t[i+end:]
    a,b=json_block(t,'kg-ld'); ld=json.loads(t[a:b]); ld['@graph']=[g for g in ld['@graph'] if g.get('@id') in ids or not str(g.get('@id','')).startswith('lab:')]
    t=t[:a]+json.dumps(ld,ensure_ascii=False)+t[b:]
    a,b=json_block(t,'page-meta'); pm=json.loads(t[a:b]); pm['about']=[x for x in pm.get('about',[]) if x in ids]; pm['date']='2026-12-16'; pm['version']='2.0'
    t=t[:a]+json.dumps(pm,ensure_ascii=False)+t[b:]
    t=t.replace("function Duel(o){var root=document.querySelector(o.el), shown=false;","function Duel(o){var root=document.querySelector(o.el), shown=false; if(!root) return;",1)
    open(OUT+fn,'w',encoding='utf8').write(t)
    print(fn,len(t),len(kg['nodes']),list(Pj['quiz']))

# ===== PDF 강의 그림 넣기 =====
FIGS={
 2:[('p006_003','모집단과 표본 — 모집단에서 표본을 추출(sampling)하고, 표본평균·표본분산으로 모평균·모분산을 추정한다'),
    ('p006_004','표집(Sampling) — 번호가 붙은 모집단 12개 중 일부를 골라 표본을 만든다'),
    ('p007_005','모집단 → 표본추출 → 표본, 기술통계로 모수와 표본통계량을 구하고 추론통계로 모수를 추정한다 (참고: slidesplayer.org/slide/14377701의 도식을 다시 그림)'),
    ('p008_006','통계적 특성별 모수와 통계량 기호 — 개체 수 N·n, 평균 μ·x̄, 분산 σ²·s², 표준편차 σ·s, 표준오차, 상관계수 ρ·r, 회귀계수 β·B'),
    ('p010_009','유한모집단과 무한모집단 — 전체를 셀 수 있는가, 실제로 다 조사할 수 있는가'),
    ('p009_007','모평균 가설검정의 검정통계량 Z = (x̄ − μ₀) / (σ/√n) — 표본 통계량이 모수 가설과 맞는지 잰다'),
    ('p011_010','건전지 평균수명 예제 — 25개 표본의 평균 310시간, 표준편차 30시간으로 "평균수명 300시간"을 검정한다'),
    ('p012_011','확률변수의 예 — L교수의 건강 상태(이상 없음·작은 병·큰 병)처럼, 일어날 사건에 수치를 붙인다'),
    ('p013_012','사건마다 확률이 붙는다 — 이상 없음 30%, 작은 병 40%, 큰 병 30%')],
 4:[('p020_015','평균 — 분포를 판 위에 올렸을 때 균형이 잡히는 받침점(무게중심)'),
    ('p020_016','중앙값 — 넓이를 50% : 50%로 나누는 선'),
    ('p020_017','최빈값 — 분포의 가장 높은 봉우리')],
 5:[('p022_018','평균은 같고(100) 표준편차가 다른 두 분포 — 붉은색 SD = 10, 파란색 SD = 50'),
    ('p023_020','극단값에 민감한 표준편차 — 극단값(300 이상) 3개, 0.3%만 섞여도 표준편차가 약 15에서 약 19로 커진다'),
    ('p023_021','측정 단위의 영향 — cm로 잰 분산(100~400)과 m로 잰 분산은 크기가 전혀 다르다'),
    ('p024_022','A·B 두 회사의 연봉 분포 — 평균 5만·8만 달러, 표준편차 1만·1.5만 달러, 변동계수 0.20 vs 0.19')],
 6:[('p025_023','신용카드 사용 금액 분포 — 대부분 소액, 소수의 고액 거래가 오른쪽 긴 꼬리를 만든다'),
    ('p026_024','왜도에 따른 분포 — 오른쪽 꼬리(Skew > 0), 좌우대칭(Skew = 0), 왼쪽 꼬리(Skew < 0)'),
    ('p026_025','첨도에 따른 분포 — Kurt > 0은 뾰족하고 꼬리가 두껍고, Kurt < 0은 완만하다')],
 7:[('p027_027','월간 앱 사용 빈도와 월간 거래 금액의 관계 — 상관계수 0.90의 양(+)의 관계'),
    ('p028_028','공분산 값에 따른 두 변수의 관계 — Cov > 0, Cov < 0, Cov ≈ 0'),
    ('p029_029','상관계수 값에 따른 산점도 — r = −1, −1 < r < 0, r = 0, 0 < r < 1, r = +1'),
    ('p032_030','핀테크 앱 사용 빈도와 저축액의 시계열 — 두 선이 함께 움직이는가'),
    ('p032_031','3일 전 앱 사용과 오늘 저축액의 상관을 14일 창으로 옮겨 가며 계산 — 시점을 어긋나게 놓고 상관을 본다(그레인저 인과성의 발상)')],
 8:[('p035_033','일일 주식거래량 — 수치형 자료는 히스토그램으로 분포를 본다'),
    ('p035_034','금융상품별 고객 수 — 범주형 자료는 막대그래프로 그룹을 비교한다'),
    ('p036_036','일일 주식 가격 변동 — 시계열은 선 그래프로 추이를 본다'),
    ('p036_035','월별 주식 거래량 — 시계열 막대그래프로 변화를 비교한다'),
    ('p037_037','투자자산의 위험과 수익률 — 산점도로 두 변수의 관계를 본다'),
    ('p037_038','기업 규모·수익성·성장률 — 버블차트는 세 변수를 한 번에 보여 준다'),
    ('p038_040','자산 배분 파이 차트 — 비중은 보이지만 작은 조각끼리 비교하기 어렵다'),
    ('p038_039','자산 배분 트리맵 — 아주 작은 비중도 쉽게 식별된다'),
    ('p039_041','박스 플롯 읽기 — Q1, 중앙값, Q3, IQR, 그리고 Q1−1.5·IQR과 Q3+1.5·IQR 밖의 이상치'),
    ('p040_042','거래량과 함께 표시한 캔들스틱 차트'),
    ('p040_043','캔들 하나 읽기 — 상승(초록)은 아래가 시가, 하락(빨강)은 위가 시가'),
    ('p041_044','거래량과 함께 표시한 OHLC 차트'),
    ('p041_045','OHLC 막대 읽기 — 왼쪽 눈금이 시가, 오른쪽 눈금이 종가'),
    ('p042_046','히트맵 — 기술주 다섯 종목의 상관계수, 값이 클수록 붉다'),
    ('p042_047','같은 상관계수를 푸른색 척도로 그린 히트맵'),
    ('p043_048','트리맵 — 글로벌 주식시장의 시가총액 구조(대륙 → 국가 → 업종)'),
    ('p043_049','네트워크 그래프 — 금융 거래 20곳 중 일부 사이에만 연결이 있는 희소한 구조')],
}
CSS_GAL='<style id="pdfgal-css">.pdfgal{margin:22px 0;border:1px solid var(--rule);border-radius:16px;background:#fff;padding:14px}.pdfgal>h4{margin:0 0 10px;font-size:15px;color:var(--muted)}.pdfgal .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}.pdfgal figure{margin:0;border:1px solid var(--rule);border-radius:12px;overflow:hidden;background:#fff}.pdfgal img{width:100%;display:block;background:#fff;cursor:zoom-in}.pdfgal figcaption{font-size:13.5px;color:var(--muted);padding:8px 10px;line-height:1.55}.pdfgal figcaption b{color:var(--text)}#pdfzoom{position:fixed;inset:0;background:rgba(20,20,30,.82);display:none;align-items:center;justify-content:center;z-index:200;cursor:zoom-out}#pdfzoom img{max-width:94vw;max-height:90vh;background:#fff;border-radius:8px}#pdfzoom.on{display:flex}</style>'
JS_GAL='<script id="pdfgal-js">(function(){var z=document.createElement("div");z.id="pdfzoom";z.innerHTML="<img alt=\\"\\">";document.body.appendChild(z);z.addEventListener("click",function(){z.classList.remove("on")});document.querySelectorAll(".pdfgal img").forEach(function(i){i.addEventListener("click",function(){z.firstChild.src=i.src;z.firstChild.alt=i.alt;z.classList.add("on")})});})();</script>'
cnt=0
for P in PARTS:
    fn=OUT+P['file']+'.html'; t=open(fn,encoding='utf8').read()
    for lv in P['levels']:
        if lv not in FIGS: continue
        html='<div class="pdfgal"><h4>강의 그림 — 강의 자료의 그림을 같은 내용으로 다시 그렸습니다 (누르면 크게)</h4><div class="g">'
        for k,(f,cap) in enumerate(FIGS[lv]):
            cnt+=1
            html+=f'<figure><img src="assets/fig/{f}.webp" alt="{cap}" loading="lazy"><figcaption><b>[강의 그림 {k+1}]</b> {cap}</figcaption></figure>'
        html+='</div></div>'
        key=f'<div class="quiz" data-quiz="lv{lv}"></div>'
        assert key in t, (fn,lv)
        t=t.replace(key,html+key,1)
    t=t.replace('</head>',CSS_GAL+'</head>',1).replace('</body>',JS_GAL+'</body>',1)
    open(fn,'w',encoding='utf8').write(t)
print('figs',cnt)
