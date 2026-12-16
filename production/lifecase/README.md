# 실생활 애니메이션 사례 · 표지 · 이야기 — 제작 원본

- `content_ch01.py` ~ `content_ch05.py`: 편마다 표지 문구, "오늘의 이야기", 실생활 사례 4~5개(대사·차트 설정·한 줄 정리)
- `upgrade.py`: 각 편 HTML에 등장인물(해설 팀·수강생·조교), 오늘의 이야기, 실생활 사례, 다음 이야기 예고, 표지 그림을 넣는다
- `covers.py` · `make_covers.py` · `chapters.py`: 편 표지(`cover_*.webp`, `og_*.png`, `thumb_*.png`)와 장 표지를 만든다
- `split_ch01.py`: 1장을 1.1~1.4 네 편으로 나누고 강의 그림(`ch01/assets/pdf/`)을 넣는다
- `cut.py`: 캐릭터 표정 그림(fruitfly-lab-expressions)의 배경을 지운다
- 차트 엔진: `assets/lifecase/lifeanim.js` (차트 종류: hist, means, ci, bars, line, scatter, curve, walk, box, candle, heat, groups, paired, tree, net)
