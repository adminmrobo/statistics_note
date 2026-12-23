# -*- coding: utf-8 -*-
"""python3 build.py : 생성형 AI 기말고사 시뮬레이션의 화면 틀을 가져와 통계학 1·2장 모의고사 페이지와 PDF 4종을 만든다."""
import os, re, io, json, base64
from PIL import Image
import bank as B, bank55 as E5, check
HERE=os.path.dirname(os.path.abspath(__file__))
REPO=os.environ.get('STAT_REPO',os.path.dirname(os.path.dirname(HERE)))
SRC=os.environ.get('ENGINE',os.path.join(os.path.dirname(REPO),'Gen_AI_Hannam_univ/final/index.html')); COVER=REPO+'/assets/cover_series.webp'; OUT=REPO+'/mock'
SITE='https://adminmrobo.github.io/statistics_note/'
def loc(l):
    ep,a,w=l; f,t=B.EP[ep]
    return f"<br><span class='loc'>📍 <a href='{B.BASE}{f}#{a}' target='_blank' rel='noopener'>{ep} {t}</a> · {w}</span>"
def raw():
    R={}
    for c in '12':
        b=B.BANK[c]
        R['ch'+c]={'title':B.CH[c]['title'],
         'mc':[dict(star=s,q=q,opts=o,ans=a,expl=e+loc(l)) for s,q,o,a,e,l in b['mc']],
         'short':[dict(star=s,q=q,ans=a,expl=e+loc(l)) for s,q,a,e,l in b['short']],
         'calc':[dict(star=s,q=q,ans=a,unit=u,expl=e+loc(l)) for s,q,a,u,e,v,l in b['calc']]}
    return json.dumps(R,ensure_ascii=False)
def one(s,a,b):
    assert s.count(a)>=1,a[:80]; return s.replace(a,b)
def rx(s,p,b,fl=re.S):
    s,n=re.subn(p,lambda m:b,s,count=1,flags=fl); assert n==1,p[:80]; return s

MODES='''<div class="modes">
          <button class="mode" onclick="startExam('1')"><span class="k">1</span><h3>제1장 모의고사 · 50문제</h3><p>통계학의 기초 — %s</p></button>
          <button class="mode alt" onclick="startExam('2')"><span class="k">2</span><h3>제2장 모의고사 · 50문제</h3><p>확률의 연산과 베이즈 정리 — %s</p></button>
          <button class="mode wide" onclick="startExam('full')"><span class="k">★</span><h3>1·2장 섞어서 · 50문제</h3><p>두 장에서 반씩 뽑은 객관식 20 · 단답식 15 · 계산 15. 실행할 때마다 문제가 달라집니다.</p></button>
          <a class="mode wide exam" href="exam.html"><span class="k">⏱</span><h3>실전 모의시험 · 55문제 40분</h3><p>새로 낸 55문제를 실제 시험처럼 40분 안에 풀고 한꺼번에 채점합니다. 시험장 유의사항과 스마트폰 거치 방법도 볼 수 있습니다.</p></a>
        </div>'''%(B.CH['1']['tag'],B.CH['2']['tag'])
def notice(web): return ('<p class="notice"><b>문제 구성</b> — 장마다 객관식(4지선다) 20 · 단답식(용어) 15 · 계산 15문제입니다. 계산 문제의 답은 모두 반올림 없이 소수 둘째 자리에서 딱 떨어집니다.</p>'
 '<p class="notice"><b>푸는 방법</b> — 객관식은 보기를 누르고, 단답식은 [정답 확인하기]를 누른 뒤 스스로 채점합니다. 계산 문제는 답을 숫자로 입력하면 자동으로 채점됩니다. 문항마다 해설과 본문 위치가 나오고, 위치를 누르면 해설 페이지가 열립니다. (1~4번 키 · Enter 지원)</p>'
 '<p class="notice"><b>시험 범위</b> — <a href="'+SITE+'ch01/index.html" target="_blank" rel="noopener">1장 통계학의 기초</a> · <a href="'+SITE+'ch02/index.html" target="_blank" rel="noopener">2장 확률의 연산과 베이즈 정리</a>'+('' if web else ' · <a href="#x-pdf">📄 PDF로 뽑기</a>')+'</p>')
PDFBOX='''<div class="pxbox xbox" id="x-pdf">
      <h2>📄 PDF로 뽑기</h2>
      <p class="sub">범위를 고르고 버튼을 누르면 인쇄 창이 열립니다. 대상(프린터)을 <b>"PDF로 저장"</b>으로 고르면 PDF 파일이 됩니다.</p>
      <div class="seg" role="group" aria-label="범위">
        <button aria-pressed="true" data-scope="1">제1장 (50문항)</button>
        <button aria-pressed="false" data-scope="2">제2장 (50문항)</button>
        <button aria-pressed="false" data-scope="all">전체 (100문항)</button>
      </div>
      <div class="pdfbtns two">
        <button onclick="printDoc('sheet')"><b>✏️ 문제지</b><span>정답 없이 문제만, 맨 끝에 빠른 정답표</span></button>
        <button onclick="printDoc('full')"><b>📝 문제 · 정답 · 해설</b><span>문항마다 정답과 풀이, 본문 위치까지</span></button>
      </div>
      <p class="xnote">미리 만든 PDF: <a href="pdfs/mock-ch1-sheet.pdf">1장 문제지</a> · <a href="pdfs/mock-ch1-answers.pdf">1장 해설</a> · <a href="pdfs/mock-ch2-sheet.pdf">2장 문제지</a> · <a href="pdfs/mock-ch2-answers.pdf">2장 해설</a></p>
    </div>
'''
TIERS='''const TIERS=[
  {min:90,face:"joy",t:"🏆 완벽한 빛의 등장!",m:"눈에 별이 반짝인다. 이대로 시험장으로 가면 된다."},
  {min:80,face:"smug",t:"😎 득의양양 스머그",m:"이 몸의 통계 감각, 느껴지는가? 방심은 금물. 틀린 문항만 한 번 더 보자."},
  {min:70,face:"resolve",t:"✊ 결의의 주먹",m:"충분히 왔다. 틀린 문항의 본문 위치를 따라 다시 읽으면 90점도 가능하다."},
  {min:60,face:"shock",t:"😅 식은땀 경악",m:"아슬아슬하다. 계산 문제는 풀이를 가리고 손으로 다시 풀어 보자."},
  {min:40,face:"sleep",t:"😴 졸면서 푼 거 아니지?",m:"멍해진 표정이 말해 준다. 오늘은 쉬고, 내일 해설과 함께 다시 풀어 보자."},
  {min:0,face:"cry",t:"😭 눈물의 재도전",m:"괜찮다, 그래서 모의고사가 있는 것이다. 틀린 문항 해설을 모두 보고 다시 도전!"}
];'''
CSS='''
.mode.wide{grid-column:1/-1;} a.mode{text-decoration:none; display:block;} .mode.exam{border-color:var(--amber);} .mode.exam .k{color:var(--amber);} .pdfbtns.two{grid-template-columns:1fr 1fr;}
@media (max-width:560px){.pdfbtns.two{grid-template-columns:1fr;}}
.qtb{border-collapse:collapse; margin:10px 0 4px; font-size:13px;}
.qtb th,.qtb td{border:2px solid var(--line); padding:5px 12px; text-align:center;}
.qtb th{background:var(--panel2); color:var(--amber);}
.calcrow{display:flex; gap:10px; align-items:center; margin-top:14px; flex-wrap:wrap;}
.calcrow input{flex:1 1 140px; min-width:0; font:inherit; font-size:17px; padding:11px 13px; background:#10141c; color:var(--text); border:3px solid var(--line); border-radius:8px;}
.calcrow input:focus{outline:none; border-color:var(--blue);}
.calcrow .unit{font-size:14px; color:var(--dim);}
.calchint{font-size:11px; color:var(--dim); margin-top:8px;}
#print-root .qtb{border-collapse:collapse; margin:4pt 0; font-size:10pt; font-weight:400;}
#print-root .qtb th,#print-root .qtb td{border:1px solid #99a; padding:2pt 9pt; text-align:center;}
#print-root .qtb th{background:#eef0f6; color:#1d2230;}
#print-root .work{height:78pt; border:1px solid #bbc; border-radius:4px; margin:4pt 0; position:relative;}
#print-root .work span{position:absolute; right:8pt; bottom:5pt; font-size:10pt;}
#print-root .name{border:1px solid #889; padding:5pt 8pt; margin:0 0 10pt; font-size:10pt; display:flex; justify-content:space-between;}
#print-root .key th{white-space:nowrap;}
</style>'''
CALC_JS='''
const calcAns=it=>it.ansText.replace("-","−")+(it.unit?" "+it.unit:"");
function parseNum(t){ t=t.trim().replace(/[−–]/g,"-").replace(/,/g,"").replace(/\\s/g,""); const pc=t.endsWith("%"); if(pc)t=t.slice(0,-1);
  const fr=t.match(/^(-?\\d+(?:\\.\\d+)?)\\/(\\d+(?:\\.\\d+)?)$/); if(fr) return +fr[1]/+fr[2];
  if(!/^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(t)) return null; return pc?Number(t)/100:Number(t); }
function renderCalc(it,body){
  body.innerHTML=`<div class="calcrow"><input id="calc-in" type="text" inputmode="text" autocomplete="off" aria-label="계산 답 입력" placeholder="답을 숫자로 입력"><span class="unit">${it.unit||""}</span><button class="nextbtn" id="calc-ok">채점하기</button></div><div class="calchint" id="calc-hint">🧮 계산기를 사용할 수 있습니다. 답은 소수 둘째 자리에서 딱 떨어집니다.</div>`;
  const inp=document.getElementById("calc-in");
  document.getElementById("calc-ok").onclick=()=>answerCalc();
  inp.addEventListener("keydown",e=>{ e.stopPropagation(); if(e.key==="Enter"&&!e.isComposing){ e.preventDefault(); answerCalc(); } });
  inp.focus({preventScroll:true});
}
function answerCalc(){
  const it=list[idx]; if(answered) return;
  const inp=document.getElementById("calc-in"), v=parseNum(inp.value);
  if(v===null){ document.getElementById("calc-hint").textContent="숫자로 입력해 주세요. 예: 0.35"; inp.focus(); return; }
  answered=true; endCalc(Math.abs(v-Number(it.ansText))<1e-9,false);
}
function endCalc(ok,late){
  const it=list[idx], inp=document.getElementById("calc-in"), fb=document.getElementById("q-fb");
  inp.disabled=true; inp.style.borderColor=ok?"var(--green)":"var(--red)";
  const b=document.getElementById("calc-ok"); b.disabled=true; b.style.opacity=.5;
  fb.innerHTML=late?`<div class="fb-head no">⏰ 시간 초과!</div><div class="fb-ans">정답: <b>${calcAns(it)}</b></div><div class="expl">${it.expl}</div>`:fbHTML(ok,it,calcAns(it));
  fb.classList.remove("hidden"); afterAnswer(ok,it,late); if(late)setFace("shock"); finishBtn();
}
'''
PRINT_JS=r'''<script>
let pdfScope="1";
document.querySelectorAll('#x-pdf .seg button').forEach(b=>b.addEventListener('click',()=>{
  pdfScope=b.dataset.scope;
  document.querySelectorAll('#x-pdf .seg button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
}));
function buildPrint(kind,scope){
  const N=["①","②","③","④"], chs=scope==="all"?["1","2"]:[scope], full=kind==="full";
  const nq=t=>chs.reduce((a,c)=>a+RAW["ch"+c][t].length,0), tot=nq("mc")+nq("short")+nq("calc");
  const scopeName=scope==="E"?"1·2장 실전 모의시험 (40분)":scope==="all"?"제1·2장 전체":`제${scope}장 ${RAW["ch"+scope].title}`;
  const KIND=full?"문제 · 정답 · 해설":"문제지", p2=n=>String(n).padStart(2,"0"), st=s=>s?` <span class="st">${s}</span>`:"";
  let h=`<h1>통계학 모의고사 — ${KIND}</h1><p class="p-sub">우연의 과학통계학 · ${scopeName}</p>`;
  h+=`<p class="p-meta">객관식 ${nq("mc")} · 단답식 ${nq("short")} · 계산 ${nq("calc")} — 총 ${tot}문항 ｜ 계산기 사용 가능 ｜ 계산 문제의 답은 소수 둘째 자리에서 딱 떨어집니다${full?" ｜ 📍는 해설 페이지의 위치":" ｜ 정답은 맨 끝 빠른 정답표"}</p>`;
  if(!full) h+=`<div class="name"><span>학과: </span><span>학번: </span><span>이름: </span><span>점수: &emsp;&emsp;&emsp;/ ${tot}&emsp;</span></div>`;
  const keys=[];
  chs.forEach((c,i)=>{const R=RAW["ch"+c], k={c,mc:[],short:[],calc:[]}; let no=0;
    h+=`<div class="chap${i?"":" first"}">${c==="E"?"":`<h2>제${c}장 ${R.title}</h2>`}<h3>📘 객관식 (${R.mc.length}문항) — 알맞은 답을 하나 고르시오</h3>`;
    R.mc.forEach(q=>{no++; k.mc.push(`${no}. ${N[q.ans-1]}`);
      h+=`<div class="q"><div class="qh">${no}번${st(q.star)}</div><div class="qt">${q.q}</div><div class="opts">${q.opts.map((o,m)=>`<div>${N[m]} ${esc(o)}</div>`).join("")}</div>`;
      if(full) h+=`<div class="ans">정답: ${N[q.ans-1]} ${esc(q.opts[q.ans-1])}</div><div class="ex">해설: ${q.expl}</div>`;
      h+=`</div>`;});
    h+=`<h3>✏️ 단답식 (${R.short.length}문항) — 알맞은 용어를 쓰시오</h3>`;
    R.short.forEach(q=>{no++; k.short.push(`${no}. ${esc(q.ans)}`);
      h+=`<div class="q"><div class="qh">${no}번${st(q.star)}</div><div class="qt">${q.q}</div>`;
      h+=full?`<div class="ans">정답: ${esc(q.ans)}</div><div class="ex">해설: ${q.expl}</div>`:`<div class="blank"></div>`;
      h+=`</div>`;});
    h+=`<h3>🧮 계산 (${R.calc.length}문항) — 풀이 과정과 답을 쓰시오</h3>`;
    R.calc.forEach(q=>{no++; const a=q.ans.replace("-","−")+(q.unit?" "+q.unit:""); k.calc.push(`${no}. ${a}`);
      h+=`<div class="q"><div class="qh">${no}번${st(q.star)}</div><div class="qt">${q.q}</div>`;
      h+=full?`<div class="ans">정답: ${a}</div><div class="ex">풀이: ${q.expl}</div>`:`<div class="work"><span>답: ____________ ${q.unit}</span></div>`;
      h+=`</div>`;});
    h+=`</div>`; keys.push(k);});
  if(!full) h+=`<div class="chap"><h2>빠른 정답표</h2>`+keys.map(k=>`<h3>${k.c==="E"?"실전 모의시험":`제${k.c}장`}</h3><table class="key"><tr><th>객관식</th><td>${k.mc.join(" · ")}</td></tr><tr><th>단답식</th><td>${k.short.join("<br>")}</td></tr><tr><th>계산</th><td>${k.calc.join(" · ")}</td></tr></table>`).join("")+`</div>`;
  h+=`<p class="p-end">글 · 안상선 ((주)M-Robo 대표) · 우연의 과학통계학 https://adminmrobo.github.io/statistics_note/</p>`;
  document.getElementById("print-root").innerHTML=h;
  document.documentElement.classList.add("printing");
  document.title=`통계학 모의고사 ${KIND} — ${scopeName}`;
}
const BASE_TITLE=document.title;
function endPrint(){document.documentElement.classList.remove("printing");document.title=BASE_TITLE;}
window.addEventListener("afterprint",endPrint);
function printDoc(kind){ SFX.click(); buildPrint(kind,pdfScope); setTimeout(()=>window.print(),60); }
</script>
'''
def build(web):
    s=open(SRC,encoding='utf-8').read()
    T='통계학 1·2장 모의고사 — 우연의 과학통계학'
    s=rx(s,r'<title>.*?</title>',f'<title>{T}</title>\n<meta property="og:title" content="{T}"><meta property="og:image" content="'+SITE+'mock/assets/og_practice.png">')
    s=one(s,'기말고사 시뮬레이션 — 생성형 AI의 활용전략',T); s=one(s,'content="2026-12-09"','content="2026-12-23"')
    s=one(s,'content="생성형 AI의 활용전략 — 시험 시뮬레이션"','content="우연의 과학통계학"')
    im=Image.open(COVER).convert('RGB').resize((1000,562),Image.LANCZOS); b=io.BytesIO(); im.save(b,'JPEG',quality=86)
    s=rx(s,r'<img class="px" src="data:image/[a-z]+;base64,[A-Za-z0-9+/=]+" alt="픽셀 연구실의[^"]*"','<img class="px" src="data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()+'" alt="통계 그래프가 그려진 칠판 앞에 모인 연구실 식구들"')
    s=rx(s,r'<h1><span class="p">.*?</h1>','<h1><span class="p">우연의 과학통계학</span> · <span class="b">1·2장 모의고사</span></h1>')
    s=one(s,'PIXEL LAB · FINAL MOCK EXAM','PIXEL LAB · STATISTICS MOCK EXAM')
    s=rx(s,r'<div class="modes">.*?</div>\s*(?=<div class="toggles">)',MODES+'\n        ')
    s=rx(s,r'<p class="notice">.*?</p><p class="notice">.*?</p>',notice(web))
    s=rx(s,r'<div class="pxbox xbox" id="x-summary">.*?(?=  </section>)','' if web else PDFBOX)
    s=rx(s,r'const RAW = \{.*?\};\n','const RAW = '+raw()+';\n')
    s=rx(s,r'const CH_NAME = \{.*?\};','const CH_NAME = {"1":"제1장 통계학의 기초","2":"제2장 확률과 베이즈 정리"};')
    s=one(s,'const TYPE_NAME = {mc:"객관식", ox:"OX", short:"단답식"};','const TYPE_NAME = {mc:"객관식", short:"단답식", calc:"계산"};')
    s=one(s,'const TSEC = {mc:30, ox:20, short:60};','const TSEC = {mc:40, short:60, calc:180};')
    s=one(s,'(객 30초 · OX 20초 · 단답 60초)','(객 40초 · 단답 60초 · 계산 180초)')
    s=one(s,'프롬프트 감각','통계 감각')
    s=one(s,'["5","6","7"]','["1","2"]')
    s=one(s,'for(const q of c.ox)  items.push({ch:ck,type:"ox",star:"",q:q.q,ans:q.ans,expl:q.expl});','for(const q of c.calc) items.push({ch:ck,type:"calc",star:q.star,q:q.q,ansText:q.ans,unit:q.unit,expl:q.expl});')
    s=rx(s,r'// 실제 시험 구성:.*?for\(const ck of \["1","2"\]\) for\(const t of \["mc","short","ox"\]\)','const plan={"1":{mc:10,short:8,calc:7},"2":{mc:10,short:7,calc:8}};\n    for(const ck of ["1","2"]) for(const t of ["mc","short","calc"])')
    s=rx(s,r'function remapExpl\(.*?\n\}\n',''); s=one(s,' it.expl=remapExpl(it.expl,order);','')
    s=one(s,'mode==="full" ? "전체 모의고사 · 50문제" : CH_NAME[mode]+" · 25문제"','mode==="full" ? "1·2장 섞어서 · 50문제" : CH_NAME[mode]+" · 50문제"')
    s=one(s,'it.type==="short" ? "이건 단답식 — 먼저 스스로 답을 세워봐!" : "어떤 보기가 정답일까?"','it.type==="short" ? "이건 단답식 — 먼저 스스로 용어를 떠올려 봐!" : it.type==="calc" ? "이건 계산 문제 — 손으로 차근차근 풀어 봐!" : "어떤 보기가 정답일까?"')
    s=one(s,'💭 답을 먼저 소리 내어 말해보고,','💭 용어를 먼저 소리 내어 말해보고,'); s=one(s,'예시 정답:','정답:')
    s=rx(s,r'\}else if\(it\.type==="ox"\)\{\s*document\.querySelectorAll.*?finishBtn\(\);\n  \}else\{','}else if(it.type==="calc"){\n    endCalc(false,true);\n    document.getElementById("q-say2").textContent="시간이 다 됐다… 풀이를 보고 순서를 익혀 두자!";\n  }else{')
    s=rx(s,r'\}else if\(it\.type==="ox"\)\{\s*const wrap.*?\n  \}else\{','}else if(it.type==="calc"){\n    renderCalc(it,body);\n  }else{')
    s=rx(s,r'function answerOX\(.*?\n\}\n',CALC_JS)
    s=re.sub(r'\n    if\(it\.type==="ox"[^\n]*','',s)
    s=one(s,'}else if(e.key==="Enter"){const b','}else if(e.key==="Enter"){e.preventDefault();const b')
    s=one(s,'it.type==="ox"?it.ans:esc(it.ansText)','it.type==="calc"?calcAns(it):esc(it.ansText)')
    s=rx(s,r'const TIERS=\[.*?\];',TIERS)
    s=one(s,'const colors={"5":"#6f9bff","6":"#ff77b0","7":"#ffd166"};','const colors={"1":"#6f9bff","2":"#ff77b0"};')
    s=rx(s,r'<script>\nconst SUMMARY=.*?</script>\n','' if web else PRINT_JS)
    s=rx(s,r'<!-- lab-kg:body -->.*?<!-- /lab-kg:script -->','')
    s=one(s,'</section>\n\n</div>\n<script>','</section>\n  <p style="text-align:center;color:var(--dim);font-size:11px;margin-top:22px;line-height:1.8">글 · 안상선 ((주)M-Robo 대표) · <a style="color:var(--blue)" href="'+SITE+'" target="_blank" rel="noopener">우연의 과학통계학 전체 목차</a></p>\n\n</div>\n<script>')
    i=s.index('</style>'); s=s[:i]+CSS+s[i+8:]
    s=re.sub(r'<style>',"<style>",s,count=1)
    code=re.sub(r'base64,[A-Za-z0-9+/=]+','',s)
    for w in ['프롬프트','창업','생성형','type==="ox"','교안','SUMMARY']: assert w not in code,(w,code[code.index(w)-80:code.index(w)+40])
    p=os.path.join(OUT,'index.html'); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8').write(s); print(p,len(s)//1024,'KB')
def exam_items():
    Q=[]
    for c,st,q,o,a,e,l in E5.MC: Q.append(dict(t='mc',c=c,q=q,o=o,a=a-1,e=e+loc(l)))
    for c,st,q,a,e,l in E5.SHORT: Q.append(dict(t='short',c=c,q=q,a=a,e=e+loc(l)))
    for c,st,q,a,u,e,v,l in E5.CALC: Q.append(dict(t='calc',c=c,q=q,a=float(a),s=a,u=u,e=e+loc(l)))
    return Q
def exam_raw():
    return dict(title='실전 모의시험',mc=[dict(star=s,q=q,opts=o,ans=a,expl=e+loc(l)) for c,s,q,o,a,e,l in E5.MC],
        short=[dict(star=s,q=q,ans=a[0],expl=e+loc(l)) for c,s,q,a,e,l in E5.SHORT],
        calc=[dict(star=s,q=q,ans=a,unit=u,expl=e+loc(l)) for c,s,q,a,u,e,v,l in E5.CALC])
def build_exam():
    base=open(OUT+'/index.html',encoding='utf-8').read(); css=base[base.index('<style>')+7:base.index('</style>')]
    t=open(HERE+'/exam_tpl.html',encoding='utf-8').read().replace('/*BASECSS*/',css).replace('/*DATA*/',json.dumps(exam_items(),ensure_ascii=False))
    assert not any(w in t for w in check.FORBID); open(OUT+'/exam.html','w',encoding='utf-8').write(t)
    os.makedirs(OUT+'/assets',exist_ok=True); im=Image.open(COVER).convert('RGB'); im.resize((1200,675),Image.LANCZOS).save(OUT+'/assets/cover_mock.jpg',quality=86)
    im.resize((1200,675),Image.LANCZOS).crop((0,20,1200,650)).save(OUT+'/assets/og_practice.png')
    p=Image.open(OUT+'/assets/pose_phone.webp').convert('RGB'); p.crop((0,15,1200,645)).save(OUT+'/assets/og_exam.png')
def pdfs():
    from playwright.sync_api import sync_playwright
    os.makedirs(OUT+'/pdfs',exist_ok=True)
    foot='<div style="width:100%;font-size:8px;color:#888;padding:0 15mm;display:flex;justify-content:space-between;font-family:Noto Sans CJK KR,sans-serif"><span>우연의 과학통계학 모의고사</span><span class="pageNumber"></span></div>'
    with sync_playwright() as p:
        br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=br.new_page()
        pg.goto('file://'+OUT+'/index.html',wait_until='domcontentloaded'); pg.emulate_media(media='print'); pg.evaluate('x=>{RAW.chE=x}',exam_raw())
        for c,n in (('1','mock-ch1'),('2','mock-ch2'),('E','exam55')):
            for k,m in (('sheet','sheet'),('full','answers')):
                pg.evaluate(f'buildPrint("{k}","{c}")')
                pg.pdf(path=f'{OUT}/pdfs/{n}-{m}.pdf',format='A4',print_background=True,display_header_footer=True,header_template='<div></div>',footer_template=foot,margin=dict(top='16mm',bottom='18mm',left='15mm',right='15mm'))
        br.close()
if __name__=='__main__': check.run(); build(False); build_exam(); pdfs()
