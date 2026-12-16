import sys,re,html,json
sys.path.insert(0,'/home/claude/work/build')
import upgrade as U, concepts as K
E=html.escape
REPO='/home/claude/statistics_note'
def concept_html(items):
    out=[]
    for k,c in enumerate(items):
        h=U.case_html(k,c).replace(f'id="life-{k+1}"',f'id="concept-{k+1}"').replace(f'<span class="lc-no">사례 {k+1}</span>',f'<span class="lc-no lc-no-c">개념 {k+1}</span>')
        out.append(h)
    return f'''<section class="level lc-sec" id="concept"><div class="wrap">
<h2>핵심 개념 애니메이션 — 과정을 처음부터 끝까지 보기</h2>
<p class="lc-lead">공식 뒤에 숨은 과정을 장면으로 펼쳤습니다. 단계 이름이 차트 아래에 바뀌며 나오고, 막대를 끌면 원하는 단계로 돌아갈 수 있어요.</p>
{''.join(out)}</div></section>'''
def dict_html(ids):
    cards=[]
    for i in ids:
        d=K.D[i];sp=json.dumps(K.dict_spec(i),ensure_ascii=False).replace('</','<\\/')
        uses=''.join(f'<li>{E(u)}</li>' for u in d['uses'])
        cards.append(f'''<article class="lc-dcard" id="dict-{i}">
<header><h3>{E(d['ko'])} <small>{E(d['en'])}</small></h3><code>{E(d['sym'])}</code><span class="lc-tag">{E(d['short'])}</span></header>
<p class="lc-dstory">{E(d['story'])}</p>
<div class="lc-dgrid"><div><table class="lc-dtab"><tr><th>값의 범위</th><td>{E(d['sup'])}</td></tr><tr><th>확률·밀도식</th><td>{E(d['f'])}</td></tr><tr><th>평균</th><td>{E(d['mean'])}</td></tr><tr><th>분산</th><td>{E(d['vr'])}</td></tr></table>
<b class="lc-dsub">어디에 쓰나</b><ul>{uses}</ul>
<details><summary>파이썬(scipy)으로 부르기</summary><pre>{E(d['py'])}</pre></details></div>
<figure class="lc-fig"><canvas aria-label="{E(d['ko'])} 분포의 모양이 매개변수에 따라 바뀌는 애니메이션"></canvas><div class="lc-beat"></div>
<div class="lc-ctrl"><button type="button" class="bt lc-play">▶ 재생</button><button type="button" class="bt lc-re">↺ 처음부터</button><input type="range" class="lc-sl" min="0" max="1000" value="0" aria-label="장면 이동"></div><div class="lc-read"></div>
<script type="application/json">{sp}</script></figure></div></article>''')
    return f'''<section class="level lc-sec" id="dict"><div class="wrap">
<h2>확률분포 딕셔너리 — 이 편에 나오는 분포</h2>
<p class="lc-lead">분포마다 이야기, 식, 평균·분산, 쓰임새, 파이썬 호출을 모았습니다. 차트는 매개변수가 바뀔 때 모양이 어떻게 변하는지 보여 주고, 보라 띠는 평균 ± 1 표준편차입니다. 21개 분포의 관계 지도는 <a href="{K.DICT_URL}">확률분포 딕셔너리</a>에서 볼 수 있어요.</p>
{''.join(cards)}</div></section>'''
if __name__=="__main__":
  pass
pages=[] if __name__!="__main__" else sorted(set(K.K)|set(K.DICTP))
for page in pages:
    fn=f'{REPO}/{page}.html';t=open(fn,encoding='utf8').read()
    if 'id="concept"' in t or 'id="dict"' in t: print('skip',page);continue
    add=(dict_html(K.DICTP[page]) if page in K.DICTP else '')+(concept_html(K.K[page]) if page in K.K else '')
    a=t.find('<section class="level lc-sec" id="life">');assert a>0,page
    t=t[:a]+add+'\n'+t[a:]
    def nav(m):
        s=m.group(0);x=''
        if page in K.DICTP:x+='<a href="#dict">분포 딕셔너리</a>'
        if page in K.K:x+='<a href="#concept">개념 애니메이션</a>'
        return s.replace('<a href="#life">',x+'<a href="#life">',1)
    t=re.sub(r'<div class="links">.*?</div>',nav,t,count=1,flags=re.S)
    open(fn,'w',encoding='utf8').write(t);print(page,len(K.K.get(page,[])),len(K.DICTP.get(page,[])))
