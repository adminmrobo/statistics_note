import sys, re, json, html, os, importlib
sys.path.insert(0,'/home/claude/work/build')
from content_common import NAMES
REPO='/home/claude/statistics_note'
PAGES={}
for m in ['content_ch01','content_ch02','content_ch03','content_ch04','content_ch05']:
    PAGES.update(importlib.import_module(m).P)
E=html.escape
DEFAULT_E={'doc':'e07','robo':'e07','fly':'e07','asst':'e13','sia':'e13','moa':'e13','x1':'e13','x2':'e13','x3':'e13'}
Q_E={'asst':'e09','sia':'e09','moa':'e09'}  # 질문하는 학생
ROLE={'doc':'해설','robo':'해설','fly':'해설','asst':'수강생','sia':'수강생','moa':'수강생','x1':'조교','x2':'조교','x3':'조교'}
def av(who,e=None):
    e=e or DEFAULT_E[who]
    return f'<img class="lc-av" data-lc="{who}_{e}" alt="" aria-hidden="true">'
def say(who,text,e=None):
    return f'<div class="lc-say lc-{who}">{av(who,e)}<div><b class="lc-name">{NAMES[who]}<small>{ROLE[who]}</small></b><p>{text}</p></div></div>'
CAST_HTML='''<div class="lc-castwrap">
<div class="lc-grp"><h4>설명하는 사람 — 해설 팀</h4><div class="lc-cast">
<div class="lc-doc">{a}<b>박사</b><p>연구실 책임자. 원리와 정리를 맡아요. "숫자 뒤의 이유"를 차근차근 풀어 줍니다.</p></div>
<div class="lc-robo">{b}<b>주판봇</b><p>계산 담당 해설가. 주판처럼 빠르게 숫자를 보여 주지만, 가끔 성급해서 검산을 당해요.</p></div>
<div class="lc-fly">{c}<b>초파리 연구원</b><p>반례 담당 해설가. "정말 그럴까?"로 함정과 주의할 점을 짚어요.</p></div></div></div>
<div class="lc-grp"><h4>배우는 사람 — 수강생</h4><div class="lc-cast">
<div class="lc-asst">{d}<b>하루</b><p>동네 카페에서 아르바이트를 해요. 매출·손님 데이터에서 질문을 가져와요.</p></div>
<div class="lc-sia">{e}<b>시아</b><p>투자 동아리 총무. 주식·코인·여론조사 숫자에 관심이 많아요.</p></div>
<div class="lc-moa">{f}<b>모아</b><p>보건 계열 전공. 병원·건강·공장 실험 자료를 들고 와요.</p></div></div></div>
<div class="lc-grp"><h4>돕는 사람 — 조교</h4><div class="lc-cast">
<div class="lc-x1">{g}<b>X1</b><p>자료 수집 담당. 설문·공공데이터·API에서 자료를 모아 와요.</p></div>
<div class="lc-x2">{h}<b>X2</b><p>시뮬레이션 담당. 움직이는 차트를 돌려 숫자가 변하는 모습을 보여 줘요.</p></div>
<div class="lc-x3">{i}<b>X3</b><p>검산 담당. 계산과 결론이 맞는지 마지막에 확인하고 함정을 찾아요.</p></div></div></div>
</div>'''.format(a=av('doc','e08'),b=av('robo','e01'),c=av('fly','e08'),d=av('asst','e01'),e=av('sia','e01'),f=av('moa','e01'),g=av('x1'),h=av('x2'),i=av('x3'))
def story_html(st,cases):
    lines=''.join(say(w,t) for w,t in st['lines'])
    mis=''.join(f'<li><a href="#life-{k+1}">{E(c["title"])}</a> <span class="lc-tag">{E(c["field"])}</span></li>' for k,c in enumerate(cases))
    return f'''<section class="level lc-sec" id="story"><div class="wrap">
<h2>오늘의 이야기 — {E(st['title'])}</h2>
<p class="lc-place">📍 {E(st['place'])}</p>
<div class="lc-scene">{lines}</div>
<div class="lc-mission"><b>오늘의 미션 — 움직이는 차트로 확인할 실생활 사례 {len(cases)}개</b><ol>{mis}</ol>
<p>본문 단계를 읽고 나면 아래 <a href="#life">실생활 사례</a>에서 차트가 직접 움직입니다. 재생·멈춤·되감기, 막대를 끌어 원하는 장면으로 갈 수 있어요.</p></div>
</div></section>'''
def case_html(k,c):
    ch=dict(c['chart'])
    spec=json.dumps(ch,ensure_ascii=False).replace('</','<\\/')
    ex=''.join(say(w,t) for w,t in c['ex'])
    qw,qt=c['q']; tw,tt=c['ta']
    return f'''<article class="lcase" id="life-{k+1}">
<header><span class="lc-no">사례 {k+1}</span><h3>{E(c['title'])}</h3><span class="lc-tag">{E(c['field'])}</span></header>
<div class="lc-body"><div class="lc-talk">{say(qw,qt,Q_E.get(qw))}{say(tw,tt)}{ex}</div>
<figure class="lc-fig"><canvas aria-label="{E(c['title'])} 애니메이션 차트"></canvas>
<div class="lc-beat" aria-live="polite"></div>
<div class="lc-ctrl"><button type="button" class="bt lc-play">▶ 재생</button><button type="button" class="bt lc-re">↺ 처음부터</button><input type="range" class="lc-sl" min="0" max="1000" value="0" aria-label="장면 이동"></div>
<div class="lc-read"></div>
<script type="application/json">{spec}</script></figure></div>
<p class="lc-take"><b>한 줄 정리</b> {E(c['take'])}</p>
</article>'''
def life_html(cases):
    return f'''<section class="level lc-sec" id="life"><div class="wrap">
<h2>실생활 애니메이션 사례 — 움직이는 차트로 보기</h2>
<p class="lc-lead">수강생이 질문하면 조교가 자료를 준비하고, 해설 팀(박사·주판봇·초파리)이 설명합니다. 차트는 화면에 보이면 저절로 재생되고, 아래 막대로 장면을 앞뒤로 옮길 수 있어요. 숫자는 설명용 예시값입니다.</p>
{''.join(case_html(k,c) for k,c in enumerate(cases))}
</div></section>'''
def hook_html(st):
    return '<div class="lc-hook"><div class="lc-tl">다음 이야기 예고</div>'+''.join(say(w,t) for w,t in st['hook'])+'</div>'
def ref_prefix(page):  # ch01/x.html → ../
    return '../'
def upgrade(page,cfg):
    fn=f'{REPO}/{page}.html'; t=open(fn,encoding='utf8').read()
    if 'id="lc-css"' in t: raise SystemExit('already upgraded '+page)
    pre=ref_prefix(page)
    cover=f'assets/cover_{page.split("/")[1]}.webp'
    title_alt=' — '.join(cfg['cover']['title'])
    mock='var Cast=' not in t
    t=t.replace('조수(하루)','하루').replace('하루(조수)','하루')
    head=f'<link rel="stylesheet" href="{pre}assets/lifecase/lifecase.css" id="lc-css">'
    t=t.replace('</head>',head+'</head>',1)
    tail=f'<script src="{pre}assets/lifecase/lc_sprites.js"></script><script src="{pre}assets/lifecase/lifeanim.js"></script>'
    k=t.rfind('</body>'); t=t[:k]+tail+t[k:]
    st=story_html(cfg['story'],cfg['cases']); lf=life_html(cfg['cases'])
    if not mock:
        # 표지
        t=re.sub(r'(<header class="cover" id="cover" role="img" aria-label=")[^"]*(">)\s*<div class="row">.*?</div>\s*<span class="cover-chip">.*?</span>',
                 lambda m: m.group(1)+E(title_alt)+' — 해설 팀·수강생·조교가 모인 표지'+m.group(2)+f'<img class="cv" src="{cover}" alt="">',t,count=1,flags=re.S)
        assert f'src="{cover}"' in t, page+' cover'
        # 등장인물
        a=t.find('<section class="level" id="cast">'); b=t.find('</section>',a)
        seg=t[a:b]
        seg=re.sub(r'<h2>등장인물과 이 페이지 사용법</h2><div class="cast">.*?</div>\s*</div>(<p class="note")', '<h2>등장인물과 이 페이지 사용법</h2>'+CAST_HTML+r'\1',seg,count=1,flags=re.S)
        assert 'lc-castwrap' in seg, page+' cast'
        t=t[:a]+seg+t[b:]
        b=t.find('</section>',t.find('<section class="level" id="cast">'))+len('</section>')
        t=t[:b]+'\n'+st+t[b:]
        a=t.find('<section class="level" id="sum">'); assert a>0
        t=t[:a]+lf+'\n'+t[a:]
        # 아웃트로 예고
        a=t.find('<section class="level" id="outro">'); b=t.find('</section>',a); w=t.rfind('</div>',a,b)
        t=t[:w]+hook_html(cfg['story'])+t[w:]
        # 목차
        def nav(m):
            s=m.group(0)
            if '#story' not in s: s=s.replace('<a href="#cast">등장인물</a>','<a href="#cast">등장인물</a><a href="#story">오늘의 이야기</a>')
            if '#life' not in s: s=s.replace('<a href="#sum">정리</a>','<a href="#life">실생활 사례</a><a href="#sum">정리</a>')
            return s
        t=re.sub(r'<div class="links">.*?</div>',nav,t,count=1,flags=re.S)
        assert '#life"' in t
    else:
        # 모의고사: 맨 위 표지 + 이야기·사례를 결과 화면 뒤에
        coverh=f'<header class="cover lc-mockcover" role="img" aria-label="{E(title_alt)}"><img class="cv" src="{cover}" alt=""></header>'
        t=t.replace('<div class="topbar">',coverh+'<div class="topbar">',1)
        castsec='<section class="level lc-sec" id="cast"><div class="wrap"><h2>등장인물</h2>'+CAST_HTML+'</div></section>'
        a=t.find('<section class="kgx kgx-sec" id="kg">')
        t=t[:a]+castsec+st+lf+'<section class="level lc-sec"><div class="wrap">'+hook_html(cfg['story'])+'</div></section>'+t[a:]
    open(fn,'w',encoding='utf8').write(t)
    return len(t)
if __name__=='__main__':
    for p,c in PAGES.items():
        print(p, upgrade(p,c), len(c['cases']))
