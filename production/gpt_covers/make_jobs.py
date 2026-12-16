import json
CAST=("Cast (match the attached reference sprites exactly): "
 "the Doctor — adult man in a white lab coat, black-and-white swept hair, round glasses, cheerful; "
 "the Abacus Robot — boxy retro computer-monitor head with a green screen face, gray metal body on small treads, holding a wooden abacus; "
 "the Fruit-fly Researcher — a human-sized fruit fly with big red compound eyes, a blue helmet, a white lab coat and a magnifying glass; "
 "Haru — woman in her twenties, pink hair in two buns with a navy-blue streak in the center of her bangs, white hoodie; "
 "Sia — woman in her twenties, long straight black hair, black dress with a white collar and a gray bow; "
 "Moa — woman in her twenties, long light-brown hair, white frilled headband and a white ribbon above her LEFT ear, cream blouse and brown cardigan; "
 "three teaching assistants X1, X2, X3 — small all-black shadow figures with tiny bright eyes: X1 with a pink bow ponytail, X2 with round glasses and a beret, X3 with cat-ear hood and two yellow buttons.")
ROLES="Roles: the Doctor, the Abacus Robot and the Fruit-fly Researcher are the explainers (standing near the board, gesturing at it); Haru, Sia and Moa are students (listening, asking, taking notes); X1, X2 and X3 are assistants (carrying data, running a laptop, checking with a clipboard)."
STYLE="Style: 16-bit RPG pixel art, crisp pixels, limited bright palette, clean white or very light background with a faint pixel grid, cheerful study-lab mood."
LAYOUT="Layout: keep all characters and the board inside the central horizontal band (the image will be cropped to a wide banner), leave the left third calmer for a page title added later; the board shows only shapes (bars, curves, dots, lines) — no writing at all."
SAFE=("All characters are adults (women in their twenties unless stated) with adult faces and adult proportions of about 7 heads tall (horizontally longer eyes, a defined nose); never childlike. "
 "Pixel-sprite proportions are a drawing style only; the people are adults.\n"
 "Broadcast-safe, general TV level: natural adult body shapes, fitted everyday clothing and swimwear (one-piece or bikini) in pool or beach scenes are fine, in any pose or camera angle; no nudity, no underwear or lingerie, no see-through clothing, nothing explicit.\n"
 "No school uniforms or school clothing.\n"
 "Not resembling any real person or famous character; no text, letters, numbers or logos in the image.")
REFKEY={'doc':'doctor','robo':'abacus_robot','fly':'fruitfly','asst':'haru','sia':'sia','moa':'moa','x1':'x1','x2':'x2','x3':'x3'}
# (key, page, part, alt, scene, featured)
J=[
('cover_series','index.html','전체 목차 표지','우연의 과학통계학 — 연구실에 모인 해설 팀·수강생·조교 아홉 명',
 'A bright pixel-art statistics laboratory: a big green chalkboard with a bell curve and a histogram, a dice, coins, a deck of cards and a tablet with a scatter plot on the desk; all nine characters gathered as a team like an RPG party lineup.',[]),
('cover_ch01','ch01/index.html','1장 표지','1장 통계학의 기초 — 카페 설문에서 차트 보고서까지',
 'The lab split into four small stations: a cafe counter with a survey clipboard, a histogram with a long right tail, a scatter plot with a rising line, and a candlestick chart on a monitor; the team walks between them.',['doc','asst','x1']),
('cover_ch02','ch02/index.html','2장 표지','2장 확률의 연산과 베이즈 정리 — 동전·룰렛·검사 키트',
 'A playful probability arcade inside the lab: flipping coins frozen in the air, a small roulette wheel, two dice, and a medical test kit with a rising bar chart of belief; the team experiments.',['robo','moa','x2']),
('cover_ch03','ch03/index.html','3장 표지','3장 이산확률분포 — 갈턴 보드와 버스 정류장',
 'A tall pegboard (Galton board) with marbles piling into a bell-shaped stack, a factory conveyor with a few defective boxes, and a bus stop with a clock; the team counts outcomes.',['doc','asst','x3']),
('cover_ch04','ch04/index.html','4장 표지','4장 통계적 추정 — 신뢰구간이라는 그물',
 'The team casts a glowing fishing net over a pond of floating number-free dots, while the board shows many horizontal interval bars stacked around one vertical line, plus a bell curve and a t-shaped curve with heavier tails.',['fly','sia','x2']),
('cover_ch05','ch05/index.html','5장 표지','5장 통계적 가설검정 — 우연일까, 효과일까',
 'A courtroom-like lab scene: a balance scale weighing a small pile of dots against a large pile, the board shows two overlapping bell curves with a shaded right tail; the team plays judge, witness and jury.',['robo','moa','x3']),
# 1장
('cover_1-1_sample_statistic','ch01/1-1_sample_statistic.html','1.1 표지','표본과 통계량 — 하루의 카페 설문',
 'A cozy cafe counter in the lab: Haru holds a survey clipboard, a big pot of soup with a tasting spoon symbolizing a small sample, the board shows a large circle of many dots with a small circle of a few picked dots and an arrow between them.',['doc','asst','x1']),
('cover_1-2_data_distribution','ch01/1-2_data_distribution.html','1.2 표지','자료의 정리와 분포 — 취업 박람회의 평균 연봉',
 'A job-fair booth in the lab with salary bags of different sizes, one giant bag far to the right; the board shows a histogram with a long right tail and two vertical marker lines in different colors.',['doc','sia','x2']),
('cover_1-3_correlation_causation','ch01/1-3_correlation_causation.html','1.3 표지','상관관계와 인과관계 — 투자 동아리 회의',
 'An investment club room: smartphones with an app icon and piggy banks, an ice-cream cart beside a sun icon, the board shows a scatter plot with a rising line and two wavy lines moving together.',['fly','sia','x3']),
('cover_1-4_data_visualization','ch01/1-4_data_visualization.html','1.4 표지','데이터 시각화 — 사장님께 드릴 차트 보고서',
 'A small office after closing time with several monitors showing a bar chart, a pie chart beside a treemap of colored rectangles, a box plot and candlestick bars; the team chooses the best chart.',['robo','moa','x2']),
# 2장
('cover_2-1_probability_basics','ch02/2-1_probability_basics.html','2.1 표지','확률이란? — 카지노 견학',
 'A friendly casino-themed field trip room: a roulette wheel, stacks of chips, a coin spinning in the air, and three wiggly lines on the board slowly settling onto one horizontal line.',['robo','sia','x2']),
('cover_2-2_bayes_theorem','ch02/2-2_bayes_theorem.html','2.2 표지','베이지안 사고방식 — 보건소의 양성 판정',
 'A clean public-health clinic room: a test kit with a positive line, a giant crowd of tiny dots with only a few highlighted, and four bars on the board growing taller step by step.',['doc','moa','x3']),
('cover_2-3_random_variable_covariance','ch02/2-3_random_variable_covariance.html','2.3 표지','확률변수와 공분산 — 두 주식 섞기',
 'An investment club table with two stock tickers shown as two colored lines, a mixing bowl blending two coins into one, and a tilted cloud of dots on the board.',['robo','sia','x1']),
# 3장
('cover_1-1_discrete_distributions','ch03/1-1_discrete_distributions.html','3.1 표지','이산확률분포 — 공장 견학과 불량품',
 'A pixel factory floor with a conveyor belt of boxes, a few marked defective, a Galton pegboard with marbles, and bar charts of counts on the board.',['doc','moa','x2']),
('cover_1-2_pmf_pdf','ch03/1-2_pmf_pdf.html','3.2 표지','확률질량함수와 확률밀도함수 — 버스 정류장의 수수께끼',
 'A morning bus stop next to the lab with a large clock, a waiting bench, six dice on one side and a smooth bell-shaped area on the board with a thin shaded slice.',['fly','asst','x3']),
# 4장
('cover_2-1a_point_interval','ch04/2-1a_point_interval.html','4.1.a 표지','점추정과 신뢰구간 — 과자 공장의 포장지',
 'A snack factory quality room: bags of chocolate-chip cookies on a scale, an archery target with one arrow next to a wide fishing net, and stacked interval bars on the board.',['doc','sia','x2']),
('cover_2-1b_ci_practice','ch04/2-1b_ci_practice.html','4.1.b 표지','실습 — 성적과 사망 나이로 구간 만들기',
 'A teaching-assistant office with two giant spreadsheet-like grids of colored blocks (no writing), a laptop, and the team drawing many small samples out of a big jar of marbles.',['robo','moa','x1']),
('cover_2-2_normal_distribution','ch04/2-2_normal_distribution.html','4.2 표지','정규분포와 신뢰구간 사례 — 여론조사 뉴스 검증',
 'A newsroom-style bulletin board with pinned chart cards, a lab scale measuring a weight many times, and a perfect bell curve on the board.',['doc','asst','x3']),
('cover_2-3_t_chi_f','ch04/2-3_t_chi_f.html','4.3 표지','t · 카이제곱 · F 분포 — 양조장에서 온 편지',
 'An old brewery corner with wooden barrels and a few sample bottles, a sealed letter, and three different curves on the board: a bell with thick tails, a right-skewed hump and a long-tailed hump.',['fly','sia','x1']),
('cover_2-4_sampling_distribution','ch04/2-4_sampling_distribution.html','4.4 표지','표본분포 — 전구 공장과 도색 공장',
 'Two mini factories side by side: rows of glowing light bulbs and a car panel being painted, with a wide histogram above a narrow histogram on the board.',['robo','asst','x2']),
('cover_2-5_degrees_of_freedom','ch04/2-5_degrees_of_freedom.html','4.5 표지','표본의 크기와 자유도 — 저수지 물고기 조사',
 'A reservoir shore beside the lab at morning, the team measuring five fish with a ruler, four fish swimming freely and the fifth fish held in place; bars on the board.',['doc','moa','x3']),
('cover_2-6_ci_code_review','ch04/2-6_ci_code_review.html','4.6 표지','신뢰구간 코드 실습 — 비트코인 과제',
 'A late-night club room with a laptop showing code blocks drawn as colored lines, a golden coin, and a price line on the board that shoots upward out of a flat band.',['robo','sia','x1']),
('cover_2-7_beer_yeast_t','ch04/2-7_beer_yeast_t.html','4.7 표지','t분포 — 맥주 효모 추정',
 'A history-themed brewery lab with a microscope, five small bottles of yeast samples and a heavy-tailed bell curve on the board next to a thinner normal curve.',['fly','moa','x2']),
('cover_2-8_medical_data','ch04/2-8_medical_data.html','4.8 표지','의료 데이터 실습 — 환자 1,000명의 기록',
 'A hospital information office with a blood-pressure cuff, many patient folders as colored blocks, and two groups of dots with average lines on the board.',['doc','moa','x1']),
('cover_2-9_ci_synthesis','ch04/2-9_ci_synthesis.html','4.9 표지','신뢰구간 추정 종합 — 학생식당 운영회의',
 'A cafeteria committee table with coffee cups, a waiting-line queue of tiny figures, and four small charts on the board (bell, heavy-tailed bell, skewed hump, long-tailed hump).',['doc','sia','x3']),
('cover_2-10_mock_exam','ch04/2-10_mock_exam.html','4.10 표지','통계적 추정 모의고사 — 시험 전날 밤',
 'An evening study session in the lab with desk lamps, stacked notebooks, flashcards and a quiz bell; the board shows a bell curve and stacked interval bars.',['doc','asst','x3']),
# 5장
('cover_3-1_hypothesis_testing','ch05/3-1_hypothesis_testing.html','5.1 표지','가설검정 — 신약 임상 회의',
 'A clinical-trial meeting room with medicine bottles, ten small patient icons with seven glowing as recovered, and two overlapping bell curves with a shaded right tail on the board.',['doc','moa','x3']),
('cover_3-2_cockroach_mean','ch05/3-2_cockroach_mean.html','5.2 표지','"바"선생의 모집단 평균 추정 — 오피스텔 방역 작전',
 'A comic pest-control mission in a small studio apartment: the team in safety goggles with a measuring ruler and a jar of cute cartoon brown beetles (not realistic), the Fruit-fly Researcher nervously hiding; a t-shaped curve with a far-right marker on the board.',['fly','asst','x1']),
('cover_3-3_test_exercises','ch05/3-3_test_exercises.html','5.3 표지','가설검정 예제 연습 — 검정 고르기 퀴즈 대회',
 'A quiz-show stage in the lab with buzzers, a drink bottle, a trash bin and a battery as quiz props, and three different curves on the board.',['robo','sia','x2']),
('cover_3-4_two_sample_tests','ch05/3-4_two_sample_tests.html','5.4 표지','두 집단의 가설검정 — A/B 테스트',
 'A startup meeting room with two big buttons of different colors on a screen, paired before-and-after lines connecting two columns of dots on the board.',['doc','sia','x2']),
('cover_3-5_anova','ch05/3-5_anova.html','5.5 표지','분산분석 — 세 가지 교육 프로그램',
 'A continuing-education hall with three classroom doors in three colors, three columns of dots with their own average lines and one overall line on the board.',['robo','moa','x3']),
('cover_3-6_mock_exam','ch05/3-6_mock_exam.html','5.6 표지','가설검정 모의고사 — 기말 전 마지막 리허설',
 'A late-night final rehearsal in the lab with a stage spotlight, flashcards and a stopwatch; the board shows a shaded-tail bell curve and three columns of dots.',['doc','moa','x3']),
]
with open('jobs.jsonl','w',encoding='utf-8') as f:
    for key,page,part,alt,scene,feat in J:
        if key=='cover_series':
            refs=[f'refs/{v}.png' for v in REFKEY.values()]
            feat_line='Show all nine characters at similar prominence.'
        else:
            refs=['refs/cast_lineup.png','out:cover_series']+[f'refs/{REFKEY[k]}.png' for k in feat]
            names={'doc':'the Doctor','robo':'the Abacus Robot','fly':'the Fruit-fly Researcher','asst':'Haru','sia':'Sia','moa':'Moa','x1':'X1','x2':'X2','x3':'X3'}
            feat_line='Featured in front this time: '+', '.join(names[k] for k in feat)+'; the other six appear smaller in the background. Keep the same pixel style as the attached series cover.'
        prompt='\n'.join(['Website top cover illustration, wide 16:9.',STYLE,LAYOUT,CAST,ROLES,'Scene: '+scene,feat_line,'Background: white or very light pastel lab interior.',SAFE])
        f.write(json.dumps(dict(key=key,size='1536x1024',refs=refs,prompt=prompt,page=page,part=part,alt=alt),ensure_ascii=False)+'\n')
print(len(J))
