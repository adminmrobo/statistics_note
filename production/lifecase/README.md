# 실생활 애니메이션 사례 · 표지 · 이야기 — 제작 원본

- `content_ch01.py` ~ `content_ch05.py`: 편마다 표지 문구, "오늘의 이야기", 실생활 사례 4~5개(대사·차트 설정·한 줄 정리)
- `upgrade.py`: 각 편 HTML에 등장인물(해설 팀·수강생·조교), 오늘의 이야기, 실생활 사례, 다음 이야기 예고, 표지 그림을 넣는다
- `covers.py` · `make_covers.py` · `chapters.py`: 편 표지(`cover_*.webp`, `og_*.png`, `thumb_*.png`)와 장 표지를 만든다
- `split_ch01.py`: 1장을 1.1~1.4 네 편으로 나누고 강의 그림(`ch01/assets/pdf/`)을 넣는다
- `cut.py`: 캐릭터 표정 그림(fruitfly-lab-expressions)의 배경을 지운다
- 차트 엔진: `assets/lifecase/lifeanim.js` (차트 종류: hist, means, ci, bars, line, scatter, curve, walk, box, candle, heat, groups, paired, tree, net)
- `concepts.py` · `inject_v2.py`: 핵심 개념 애니메이션(#concept — 모집단과 표본, 확률변수, 공분산, 베이즈, 분포 사이의 관계, 1종·2종 오류, 다중검정)과 확률분포 딕셔너리(#dict) 카드를 넣는다. 분포 설명과 관계 설명은 확률분포 딕셔너리(`dictionary_D.json`, `dictionary_EASY.json`)에서 가져왔다
- 장면형 차트(v2): popsample(모집단→표본→표본분포), bayespop(1만 명 자연 빈도), rvmap(결과→숫자), covrect(편차 곱 넓이), errors(α·β·검정력), multitest(다중검정)
- `redraw_ch01_figs.py`: 1장 강의 그림 41장을 다시 그린다
- `levels_a.py` · `levels_b.py` · `inject_v3.py`: 본문 단계(lv)마다 "움직이는 그림" 125개, 모의고사 두 편에 복습 개념 애니메이션 12개
- 장면형 차트(v3): cond(조건부확률·독립), ptree(확률나무·베이즈), galton(갈턴 보드), ztable(Z표 읽기), fdr(거짓 발견 비율), meansn(n에 따른 표본분포), hist obs(모의실험 p값), groups v(실제 자료)
