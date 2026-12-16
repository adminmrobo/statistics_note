import sys,re,importlib,html
sys.path.insert(0,'.')
from covers import make_chapter
from PIL import Image
REPO='/home/claude/statistics_note'
PAGES={}
for m in ['content_ch01','content_ch02','content_ch03','content_ch04','content_ch05']: PAGES.update(importlib.import_module(m).P)
CH={
 'ch01':('1장',['통계학의 기초','자료를 모으고 정리하고 읽는 법'],'표본과 통계량 · 분포의 특성 · 상관과 인과 · 데이터 시각화',['1.1','1.2','1.3','1.4'],
  '하루의 카페 설문에서 시작해, 시아의 취업 박람회·투자 동아리, 사장님께 드릴 보고서까지. 자료를 모으고(표본), 정리하고(분포), 관계를 따지고(상관·인과), 그리는(시각화) 네 편입니다.'),
 'ch02':('2장',['확률의 연산과 베이즈 정리','우연을 숫자로 다루기'],'확률 · 조건부확률 · 베이즈 정리 · 확률변수 · 공분산',['2.1','2.2','2.3'],
  '카지노 견학에서 "이제 검정 차례"라는 착각을 깨고, 보건소 실습에서 양성 판정의 진짜 의미를 계산하고, 투자 동아리 포트폴리오로 공분산을 만납니다.'),
 'ch03':('3장',['이산확률분포','셀 수 있는 우연의 모양'],'베르누이 · 이항 · 기하 · 포아송 · PMF · PDF',['1.1','1.2'],
  '공장 견학에서 불량품 개수를, 버스 정류장에서 "정확히 3분 기다릴 확률"을 묻습니다. 셀 수 있는 값과 셀 수 없는 값의 확률은 어떻게 다를까요?'),
 'ch04':('4장',['통계적 추정','표본으로 모집단을 말하기'],'점추정 · 신뢰구간 · 정규 · t · χ² · F · 표본분포 · 자유도',['2.1.a','2.1.b','2.2','2.3','2.4','2.5','2.6','2.7','2.8','2.9','2.10'],
  '과자 공장의 포장지 숫자, 대선 여론조사, 기네스 양조장의 효모, 시아의 비트코인 과제, 모아의 병원 실습까지. 점 하나 대신 구간으로 말하는 법을 열한 편에 걸쳐 익힙니다.'),
 'ch05':('5장',['통계적 가설검정','우연일까, 효과일까'],'귀무가설 · p값 · 1종·2종 오류 · t검정 · 분산분석',['3.1','3.2','3.3','3.4','3.5','3.6'],
  '신약 임상 회의, 하루의 오피스텔 "바"선생, 시아의 A/B 테스트, 평생교육원 프로그램 비교까지. "우연으로 설명되는가"를 묻는 여섯 편입니다.'),
}
for ch,(n,title,kw,nums,arc) in CH.items():
    pages=[p for p in PAGES if p.startswith(ch+'/')]
    charts=[(PAGES[p]['cover']['chart'],nums[i] if i<len(nums) else '') for i,p in enumerate(pages)]
    make_chapter(1600,500,f'우연의 과학통계학 · {n}',title,kw,charts).save(f'{REPO}/{ch}/assets/cover_{ch}.webp','WEBP',quality=88)
    og=make_chapter(1200,630,f'우연의 과학통계학 · {n}',title,kw,charts); og.save(f'{REPO}/{ch}/assets/og_{ch}.png'); og.resize((600,315),Image.LANCZOS).save(f'{REPO}/{ch}/assets/thumb_{ch}.png')
    fn=f'{REPO}/{ch}/index.html'; t=open(fn,encoding='utf8').read()
    if 'class="chcover"' not in t:
        hero=(f'<figure class="chcover"><img src="assets/cover_{ch}.webp" alt="{n} {title[0]} 표지 — 해설 팀(박사·주판봇·초파리), 수강생(하루·시아·모아), 조교(X1·X2·X3)와 세부 편 칠판 그림"></figure>'
              f'<div class="charc"><b>이 장의 이야기</b> {html.escape(arc)}<br><span>등장인물 — 설명: 박사·주판봇·초파리 연구원 · 수강생: 하루·시아·모아 · 조교: X1·X2·X3 · 모든 편에 움직이는 실생활 사례 4~5개</span></div>')
        t=re.sub(r'(<p class="top">.*?</p>)',lambda m:m.group(1)+hero,t,count=1,flags=re.S)
        css='.chcover{margin:0 0 14px;border:1px solid #dfe2ec;border-radius:16px;overflow:hidden;background:#fff}.chcover img{width:100%;display:block}.charc{background:#fbf9ff;border:1px solid #e4def5;border-radius:14px;padding:12px 16px;margin:0 0 22px;font-size:15px}.charc b{color:#7445cf;margin-right:6px}.charc span{color:#5f6478;font-size:13.5px}'
        t=t.replace('</style>',css+'</style>',1)
        t=re.sub(r'(<meta property="og:image" content="https://adminmrobo.github.io/statistics_note/'+ch+'/assets/)[^"]+"',r'\g<1>og_'+ch+'.png"',t,count=1)
    open(fn,'w',encoding='utf8').write(t); print(ch,'ok')
