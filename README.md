**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 우연의 과학통계학

통계학의 기초에서 확률, 확률분포, 추정, 가설검정까지 다루는 연구실 해설 시리즈입니다. 예제를 손으로 풀어 보고, 계산기로 숫자를 바꿔 볼 수 있습니다.

- 전체 목차: https://adminmrobo.github.io/statistics_note/

| 장 | 내용 | 페이지 |
|---|---|---|
| [1장 통계학의 기초](ch01/) | 표본과 통계량, 자료의 정리와 분포의 특성, 상관과 인과, 데이터 시각화 | 4편 |
| [2장 확률의 연산과 베이즈 정리](ch02/) | 확률의 정의, 조건부확률, 독립·배반사건, 베이즈 정리, 확률변수와 공분산·상관계수 | 3편 |
| [3장 이산확률분포](ch03/) | 베르누이·이항·기하·음이항·포아송·초기하·다항분포, PMF와 PDF | 2편 |
| [4장 통계적 추정](ch04/) | 점추정과 구간추정, t·카이제곱·F분포, 표본분포, 자유도, 신뢰구간 사례, 모의고사 | 11편 |
| [5장 통계적 가설검정](ch05/) | 가설검정의 논리, 단일·두 집단 검정, 분산분석, 모의고사 | 6편 |

### 1·2장 모의고사

- [연습용 모의고사 100문제](https://adminmrobo.github.io/statistics_note/mock/): 장마다 객관식 20 · 단답식 15 · 계산 15, 문제마다 해설을 바로 본다.
- [실전 모의시험 55문제 · 40분](https://adminmrobo.github.io/statistics_note/mock/exam.html): 새로 낸 객관식 25 · 단답식 15 · 계산 15를 한꺼번에 채점한다. 시험장 유의사항과 스마트폰 거치 그림이 함께 있다.
- 계산 문제의 답은 모두 소수 둘째 자리에서 딱 떨어진다. 인쇄용 문제지와 해설은 `mock/pdfs/`에 있다.
- 문제 은행과 만드는 코드는 `production/mock/`에 있다. `python3 build.py`가 정답을 분수로 다시 계산해 확인한 뒤 페이지와 PDF를 만든다. 화면 틀로 저장소 `Gen_AI_Hannam_univ`가 옆 폴더에 있어야 한다.

## 등장인물과 실생활 애니메이션 사례

- 해설 팀: 박사(원리) · 주판봇(계산) · 초파리 연구원(반례) / 수강생: 하루 · 시아 · 모아 / 조교: X1(자료 수집) · X2(시뮬레이션) · X3(검산)
- 모든 편에 "오늘의 이야기"와 움직이는 차트로 보는 실생활 사례 4~5개가 있다. 차트 엔진과 캐릭터 그림은 `assets/lifecase/`에서 함께 쓴다.
- 장 목차와 각 편 맨 위에 표지 그림(`chXX/assets/cover_*.webp`)이 있다.

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/statistics_note/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/statistics_note/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/statistics_note/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/statistics_note/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/statistics_note/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/statistics_note/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/statistics_note/index.vi.html) |
<!-- /i18n:langtable -->

## 폴더 구성

- `chXX/` — 장별 해설 페이지(HTML 한 파일씩), `assets/`(공유 미리보기·목차 그림, 캐릭터 그림), `data/`(예제 데이터), `pdfs/`(모의고사 인쇄본)
- `production/KG_00_registry.json` — 시리즈 지식 색인 등록부

모든 페이지는 외부 라이브러리 없이 동작합니다(표지 그림과 `assets/lifecase/`의 공용 파일만 함께 불러옵니다). 예제의 숫자는 설명용 예시값이며, 투자·의료 판단을 권하는 자료가 아닙니다.

---

글 · 안상선 (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (주)M-Robo 대표

---

<a id="en"></a>

# Coincidental Science of Statistics

A lab commentary series covering the basics of statistics through probability, distributions, estimation and hypothesis testing. You can work through examples by hand and change the numbers in a calculator.

- Full table of contents: https://adminmrobo.github.io/statistics_note/index.en.html

| Chapter | Content | Page |
|---|---|---|
| [Chapter 1 Foundations of Statistics](ch01/) | Samples and statistics, organizing data and distribution characteristics, correlation and causation, data visualization | 4 parts |
| [Chapter 2 Probability Rules and Bayes' Theorem](ch02/) | Definition of probability, conditional probability, independent and mutually exclusive events, Bayes' theorem, random variables, covariance and correlation | Part 3 |
| [Chapter 3 Discrete Probability Distributions](ch03/) | Bernoulli, binomial, geometric, negative binomial, Poisson, hypergeometric and multinomial distributions, PMF and PDF | Part 2 |
| [Chapter 4 Statistical Estimation](ch04/) | Point and interval estimation, t, chi-square and F distributions, sampling distributions, degrees of freedom, confidence interval examples, mock exam | Part 11 |
| [Chapter 5 Statistical Hypothesis Testing](ch05/) | The logic of hypothesis testing, one- and two-group tests, ANOVA, mock exam | Part 6 |

### Chapters 1–2 mock exams

- [Practice mock exam, 100 questions](https://adminmrobo.github.io/statistics_note/mock/): per chapter, 20 multiple choice · 15 short answer · 15 calculation, with explanations right after each question.
- [Full practice exam, 55 questions · 40 min](https://adminmrobo.github.io/statistics_note/mock/exam.en.html): newly written 25 multiple choice · 15 short answer · 15 calculation, graded all at once. Includes exam-room guidelines and a phone-stand illustration.
- The answers to all calculation questions come out exactly at the second decimal place. Printable question sheets and solutions are in `mock/pdfs/`.
- The question bank and build code are in `production/mock/`. `python3 build.py` recomputes the answers as fractions to verify them, then builds the pages and PDFs. The screen template requires the `Gen_AI_Hannam_univ` repository to be in the adjacent folder.

## Characters and real-life animated cases

- Explanation team: the Doctor (principles) · AbaBot (calculation) · Fruit Fly Researcher (counterexamples) / Students: Haru · Sia · Moa / Teaching assistants: X1 (data collection) · X2 (simulation) · X3 (verification)
- Every part has a "Story of the day" and 4–5 real-life cases shown with animated charts. The chart engine and character images are shared via `assets/lifecase/`.
- Each chapter's table of contents and the top of each part show cover images (`chXX/assets/cover_*.webp`).

## Language

This series is available in the original Korean and six translated editions.

- How to choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Automatic switching: when a first-time visitor opens the Korean page and the browser language is supported, it moves to that language edition. If you open a translated URL, it opens as-is.
- Append something like `?lang=en` to the address to open directly in that language.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/statistics_note/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/statistics_note/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/statistics_note/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/statistics_note/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/statistics_note/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/statistics_note/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/statistics_note/index.vi.html) |
<!-- /i18n:langtable -->

## Folder structure

- `chXX/` — per-chapter explanation pages (one HTML file each), `assets/` (shared previews, table-of-contents figures, character images), `data/` (example data), `pdfs/` (printable mock exams)
- `production/KG_00_registry.json` — series knowledge index registry

All pages work without external libraries (they only load the cover images and shared files in `assets/lifecase/`). The numbers in the examples are illustrative values for explanation and are not material recommending investment or medical decisions.

---

Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html), CEO, M-Robo Inc.

---

<a id="zh"></a>

# 偶然的科学统计学

从统计学基础到概率、概率分布、估计、假设检验的研究室解说系列。可以手算示例，也能用计算器改变数值进行体验。

- 完整目录：https://adminmrobo.github.io/statistics_note/index.zh.html

| 章 | 内容 | 页面 |
|---|---|---|
| [第1章 统计学基础](ch01/) | 样本与统计量、数据整理与分布特征、相关与因果、数据可视化 | 4篇 |
| [第2章 概率运算与贝叶斯定理](ch02/) | 概率的定义、条件概率、独立与互斥事件、贝叶斯定理、随机变量与协方差·相关系数 | 第3篇 |
| [第3章 离散概率分布](ch03/) | 伯努利·二项·几何·负二项·泊松·超几何·多项分布，PMF 与 PDF | 第2篇 |
| [第4章 统计估计](ch04/) | 点估计与区间估计，t·卡方·F 分布，抽样分布，自由度，置信区间案例，模拟考试 | 第11篇 |
| [第5章 统计假设检验](ch05/) | 假设检验的逻辑、单组与两组检验、方差分析、模拟考试 | 第6篇 |

### 第1·2章模拟考试

- [练习用模拟考试 100题](https://adminmrobo.github.io/statistics_note/mock/)：每章选择题20 · 简答题15 · 计算题15，每题可立即查看解析。
- [实战模拟考试 55题 · 40分钟](https://adminmrobo.github.io/statistics_note/mock/exam.zh.html)：新出的选择题25 · 简答题15 · 计算题15一次性批改。含考场注意事项和手机架放置图。
- 所有计算题的答案在小数点后第二位都刚好除尽。打印用试卷和解析在 `mock/pdfs/` 中。
- 题库和生成代码位于 `production/mock/`。运行 `python3 build.py` 会以分数重新计算并核对答案，然后生成页面和 PDF。页面模板需要仓库 `Gen_AI_Hannam_univ` 位于同级目录。

## 登场人物与现实生活动画案例

- 解说团队：博士（原理）· 算盘宝（计算）· 果蝇研究员（反例）/ 学员：Haru · 西娅 · 茉雅 / 助教：X1（收集数据）· X2（模拟）· X3（复核）
- 每篇都有"今日故事"和以动态图表呈现的 4~5 个现实生活案例。图表引擎和角色图片在 `assets/lifecase/` 中共用。
- 每章目录和每篇顶部都有封面图（`chXX/assets/cover_*.webp`）。

## 语言

本系列可以看到韩语原版和 6 个外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为支持的语言，则会切换到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 等，即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/statistics_note/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/statistics_note/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/statistics_note/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/statistics_note/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/statistics_note/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/statistics_note/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/statistics_note/index.vi.html) |
<!-- /i18n:langtable -->

## 文件夹结构

- `chXX/` — 各章解说页面（每章一个 HTML 文件），`assets/`（共享预览与目录图、角色图），`data/`（示例数据），`pdfs/`（模拟考试打印版）
- `production/KG_00_registry.json` — 系列知识索引登记表

所有页面无需外部库即可运行（仅加载封面图和 `assets/lifecase/` 中的公共文件）。示例中的数字仅为说明用的示例值，不构成投资或医疗判断的建议。

---

作者 · 安相善（https://adminmrobo.github.io/who_am_i/who_am_i.html） · M-Robo 公司 CEO

---

<a id="ja"></a>

# 偶然の科学統計学

統計学の基礎から確率、確率分布、推定、仮説検定までを扱う研究室の解説シリーズです。例題を手で解き、電卓で数値を変えてみることができます。

- 全体目次: https://adminmrobo.github.io/statistics_note/index.ja.html

| 章 | 内容 | ページ |
|---|---|---|
| [1 章 統計学の基礎](ch01/) | 標本と統計量、データの整理と分布の特性、相関と因果、データの可視化 | 4編 |
| [2 章 確率の演算とベイズの定理](ch02/) | 確率の定義、条件付き確率、独立・排反事象、ベイズの定理、確率変数と共分散・相関係数 | 第 3 編 |
| [3 章 離散確率分布](ch03/) | ベルヌーイ・二項・幾何・負の二項・ポアソン・超幾何・多項分布、PMF と PDF | 第 2 編 |
| [4 章 統計的推定](ch04/) | 点推定と区間推定、t・カイ二乗・F 分布、標本分布、自由度、信頼区間の事例、模擬試験 | 第 11 編 |
| [5 章 統計的仮説検定](ch05/) | 仮説検定の論理、単一・二集団の検定、分散分析、模擬試験 | 第 6 編 |

### 第1・2章 模擬試験

- [練習用模擬試験 100問](https://adminmrobo.github.io/statistics_note/mock/)：章ごとに択一20・短答15・計算15、問題ごとにすぐ解説を見られます。
- [実戦模擬試験 55問・40分](https://adminmrobo.github.io/statistics_note/mock/exam.ja.html)：新しく作った択一25・短答15・計算15をまとめて採点します。試験会場の注意事項とスマホの置き方の図も入っています。
- 計算問題の答えはすべて小数第2位でぴったり割り切れます。印刷用の問題用紙と解説は `mock/pdfs/` にあります。
- 問題バンクと生成コードは `production/mock/` にあります。`python3 build.py` が正解を分数で再計算して確認してから、ページとPDFを作ります。画面の枠として、リポジトリ `Gen_AI_Hannam_univ` が隣のフォルダにある必要があります。

## 登場人物と実生活のアニメーション事例

- 解説チーム：博士（原理）・アバボット（計算）・ショウジョウバエ研究員（反例）／受講生：ハル・シア・モア／助手：X1（データ収集）・X2（シミュレーション）・X3（検算）
- どの編にも「今日の話」と、動くチャートで見る実生活の事例4〜5個があります。チャートエンジンとキャラクター画像は `assets/lifecase/` で共通に使います。
- 章の目次と各編の一番上に表紙画像（`chXX/assets/cover_*.webp`）があります。

## 言語

このシリーズは韓国語の原本と外国語版 6 つで読めます。

- 選び方: 画面最上部のメニューの 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版に移動します。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付ければ、その言語ですぐ開けます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 今すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [今すぐ見る](https://adminmrobo.github.io/statistics_note/index.html) |
| English | `index.en.html` | [今すぐ見る](https://adminmrobo.github.io/statistics_note/index.en.html) |
| 中文 | `index.zh.html` | [今すぐ見る](https://adminmrobo.github.io/statistics_note/index.zh.html) |
| 日本語 | `index.ja.html` | [今すぐ見る](https://adminmrobo.github.io/statistics_note/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [今すぐ見る](https://adminmrobo.github.io/statistics_note/index.uz.html) |
| Русский | `index.ru.html` | [今すぐ見る](https://adminmrobo.github.io/statistics_note/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [今すぐ見る](https://adminmrobo.github.io/statistics_note/index.vi.html) |
<!-- /i18n:langtable -->

## フォルダ構成

- `chXX/` — 章ごとの解説ページ(HTML 1 ファイルずつ)、`assets/`(共有のプレビュー・目次の画像、キャラクター画像)、`data/`(例題データ)、`pdfs/`(模擬試験の印刷版)
- `production/KG_00_registry.json` — シリーズの知識索引の登録簿

すべてのページは外部ライブラリなしで動作します（表紙画像と `assets/lifecase/` の共通ファイルだけを読み込みます）。例の数字は説明用の例示値であり、投資や医療の判断を勧める資料ではありません。

---

文 · アン・サンソン (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (株)M-Robo 代表

---

<a id="uz"></a>

# Tasodifning ilmiy statistikasi

Statistikaning asoslaridan ehtimollik, taqsimotlar, baholash va gipoteza testigacha qamrab oluvchi laboratoriya sharhlar seriyasi. Misollarni qo'lda yechib, kalkulyatorda sonlarni o'zgartirib ko'rish mumkin.

- To'liq mundarija: https://adminmrobo.github.io/statistics_note/index.uz.html

| Bob | Mazmun | Sahifa |
|---|---|---|
| [1-bob Statistika asoslari](ch01/) | Namuna va statistika, ma’lumotlarni tartiblash va taqsimot xususiyatlari, korrelyatsiya va sabab-oqibat, ma’lumotlarni vizualizatsiya qilish | 4 qism |
| [2-bob Ehtimollik amallari va Bayes teoremasi](ch02/) | Ehtimollikning ta'rifi, shartli ehtimollik, mustaqil va o'zaro istisno hodisalar, Bayes teoremasi, tasodifiy miqdorlar va kovariatsiya·korrelyatsiya | 3-qism |
| [3-bob Diskret ehtimollik taqsimotlari](ch03/) | Bernulli · binomial · geometrik · manfiy binomial · Puasson · gipergeometrik · multinomial, PMF va PDF | 2-qism |
| [4-bob Statistik baholash](ch04/) | Nuqtaviy va oraliqli baholash, t · χ² · F taqsimotlar, namuna taqsimoti, erkinlik darajasi, ishonch oraliqlari misollari, mashq testi | 11-qism |
| [5-bob Statistik gipoteza testi](ch05/) | Gipoteza testi mantig'i, bir va ikki guruh testlari, dispersiya tahlili, mashq testi | 6-qism |

### 1–2-boblar sinov testlari

- [Mashq sinov testi, 100 savol](https://adminmrobo.github.io/statistics_note/mock/): har bob uchun test 20 · qisqa javob 15 · hisob 15; har savoldan keyin yechimni darhol ko‘rishingiz mumkin.
- [Amaliy sinov, 55 savol · 40 daqiqa](https://adminmrobo.github.io/statistics_note/mock/exam.uz.html): yangi test 25 · qisqa javob 15 · hisob 15 savol bir vaqtda baholanadi. Imtihon xonasidagi ko‘rsatmalar va smartfonni qo‘yish rasmi ham bor.
- Hisob masalalarining barcha javoblari o‘nlik kasrning ikkinchi xonasida aniq chiqadi. Chop etish uchun savollar varaqasi va yechimlar `mock/pdfs/` papkasida.
- Savollar banki va yaratish kodi `production/mock/` papkasida. `python3 build.py` javoblarni kasr ko‘rinishida qayta hisoblab tekshiradi, so‘ng sahifa va PDF yaratadi. Ekran shablonlari uchun `Gen_AI_Hannam_univ` ombori yonma-yon papkada bo‘lishi kerak.

## Qahramonlar va haqiqiy hayotdan animatsion misollar

- Yechim guruhi: Doktor (prinsip) · AbaBot (hisob) · Meva pashshasi tadqiqotchisi (qarshi misol) / Talabalar: Haru · Sia · Moa / Assistentlar: X1 (ma’lumot yig‘ish) · X2 (simulyatsiya) · X3 (tekshirish)
- Har bir qismda “Bugungi hikoya” va harakatlanuvchi diagrammalar bilan 4–5 ta haqiqiy hayot misoli bor. Diagramma dvigateli va qahramon rasmlari `assets/lifecase/` papkasida birgalikda ishlatiladi.
- Bob mundarijasi va har bir qismning yuqori qismida muqova rasmi bor (`chXX/assets/cover_*.webp`).

## Til

Bu seriyani koreyscha asl nusxasi va 6 ta chet tilidagi versiyasi bilan ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki pastki o'ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi marta kirganda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi versiyaga o'tiladi. Tarjima manzili bilan kirilsa, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Til versiyasi fayli `nom.til_kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko'rish |
|---|---|---|
| 한국어 | `index.html` | [Ko'rish](https://adminmrobo.github.io/statistics_note/index.html) |
| English | `index.en.html` | [Ko'rish](https://adminmrobo.github.io/statistics_note/index.en.html) |
| 中文 | `index.zh.html` | [Ko'rish](https://adminmrobo.github.io/statistics_note/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko'rish](https://adminmrobo.github.io/statistics_note/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko'rish](https://adminmrobo.github.io/statistics_note/index.uz.html) |
| Русский | `index.ru.html` | [Ko'rish](https://adminmrobo.github.io/statistics_note/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko'rish](https://adminmrobo.github.io/statistics_note/index.vi.html) |
<!-- /i18n:langtable -->

## Papka tuzilishi

- `chXX/` — bob bo'yicha sharh sahifalari (har biri alohida HTML fayl), `assets/` (umumiy oldindan ko'rish va mundarija rasmlari, personaj rasmlari), `data/` (misol ma'lumotlari), `pdfs/` (mashq testlarining chop etiladigan nusxalari)
- `production/KG_00_registry.json` — seriya bilim indeksi ro'yxati

Barcha sahifalar tashqi kutubxonalarsiz ishlaydi (faqat muqova rasmlari va `assets/lifecase/` dagi umumiy fayllar yuklanadi). Misollardagi raqamlar tushuntirish uchun berilgan namunaviy qiymatlar bo‘lib, investitsiya yoki tibbiy qarorlar uchun tavsiya emas.

---

Muallif · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari

---

<a id="ru"></a>

# The Science of Chance Statistics

Серия лабораторных разборов: от основ статистики к вероятности, распределениям, оцениванию и проверке гипотез. Примеры можно решить руками и менять числа в калькуляторе.

- Полный оглавление: https://adminmrobo.github.io/statistics_note/index.ru.html

| Глава | Содержание | Страница |
|---|---|---|
| [Глава 1. Основы статистики](ch01/) | Выборка и статистики, упорядочение данных и свойства распределений, корреляция и причинность, визуализация данных | 4 части |
| [Глава 2. Операции с вероятностью и теорема Байеса](ch02/) | Определение вероятности, условная вероятность, независимые и несовместные события, теорема Байеса, случайные величины, ковариация и корреляция | Часть 3 |
| [Глава 3. Дискретные распределения](ch03/) | Бернулли, биномиальное, геометрическое, отрицательное биномиальное, Пуассона, гипергеометрическое, мультиномиальное; PMF и PDF | Часть 2 |
| [Глава 4. Статистическое оценивание](ch04/) | Точечное и интервальное оценивание, t-, χ²- и F-распределения, выборочные распределения, степени свободы, доверительные интервалы, пробный экзамен | Часть 11 |
| [Глава 5. Статистическая проверка гипотез](ch05/) | Логика проверки гипотез, тесты для одной и двух групп, дисперсионный анализ, пробный экзамен | Часть 6 |

### Пробные экзамены глав 1–2

- [Тренировочные пробные экзамены, 100 заданий](https://adminmrobo.github.io/statistics_note/mock/): по каждой главе выбор 20 · короткие 15 · расчёты 15, решение к каждому заданию открывается сразу.
- [Пробный экзамен, 55 заданий · 40 минут](https://adminmrobo.github.io/statistics_note/mock/exam.ru.html): новые выбор 25 · короткие 15 · расчёты 15 проверяются вместе. Есть правила для экзаменационного зала и схема установки смартфона.
- Ответы на расчётные задачи все точно выражаются с двумя знаками после запятой. Печатные бланки и решения находятся в `mock/pdfs/`.
- Банк заданий и код сборки находятся в `production/mock/`. `python3 build.py` пересчитывает ответы в дробях для проверки, затем создаёт страницы и PDF. Для оболочки страниц в соседней папке должен лежать репозиторий `Gen_AI_Hannam_univ`.

## Персонажи и примеры анимации из реальной жизни

- Команда разбора: Доктор (принципы) · АбаБот (расчёты) · Исследователь-дрозофила (контрпримеры) / Студенты: Хару · Сия · Моа / Ассистенты: X1 (сбор данных) · X2 (симуляции) · X3 (проверка)
- В каждой части есть «Сегодняшняя история» и 4–5 примеров из реальной жизни с анимированными графиками. Движок графиков и картинки персонажей общие и лежат в `assets/lifecase/`.
- В оглавлении каждой главы и в начале каждой части есть обложка (`chXX/assets/cover_*.webp`).

## Язык

Эта серия доступна на корейском оригинале и на шести переводах.

- Выбор: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на нём. Если вы открыли адрес перевода напрямую, он откроется как есть.
- Можно добавить `?lang=en` (или другой код) к адресу, чтобы сразу открыть нужный язык.
- Файлы переводов имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/statistics_note/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/statistics_note/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/statistics_note/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/statistics_note/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/statistics_note/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/statistics_note/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/statistics_note/index.vi.html) |
<!-- /i18n:langtable -->

## Структура папок

- `chXX/` — страницы глав (по одному HTML-файлу), `assets/` (общие изображения, превью, персонажи), `data/` (примеры данных), `pdfs/` (печатные варианты пробных экзаменов)
- `production/KG_00_registry.json` — реестр базы знаний серии

Все страницы работают без внешних библиотек (подгружаются только обложки и общие файлы из `assets/lifecase/`). Числа в примерах — иллюстративные значения, это не рекомендация для инвестиций или медицинских решений.

---

Автор: Ан Сансун (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo

---

<a id="vi"></a>

# Statistics by Coincidence

Loạt giải thích của phòng nghiên cứu, từ nền tảng thống kê đến xác suất, phân phối, ước lượng và kiểm định giả thuyết. Bạn có thể tự giải ví dụ bằng tay và thử thay đổi số liệu bằng máy tính.

- Mục lục đầy đủ: https://adminmrobo.github.io/statistics_note/index.vi.html

| Chương | Nội dung | Trang |
|---|---|---|
| [Chương 1 Nền tảng thống kê](ch01/) | Mẫu và thống kê mẫu, tổ chức dữ liệu và đặc trưng phân phối, tương quan và nhân quả, trực quan hóa dữ liệu | 4 phần |
| [Chương 2 Phép toán xác suất và định lý Bayes](ch02/) | Định nghĩa xác suất, xác suất có điều kiện, độc lập và xung khắc, Bayes, hiệp phương sai và tương quan | Phần 3 |
| [Chương 3 Phân phối xác suất rời rạc](ch03/) | Bernoulli, nhị thức, hình học, nhị thức âm, Poisson, siêu bội, đa thức, PMF và PDF | Phần 2 |
| [Chương 4 Ước lượng thống kê](ch04/) | Ước lượng điểm và khoảng, t, χ², F, phân phối mẫu, bậc tự do, ví dụ khoảng tin cậy, đề thi thử | Phần 11 |
| [Chương 5 Kiểm định giả thuyết thống kê](ch05/) | Logic kiểm định, kiểm định một và hai nhóm, ANOVA, đề thi thử | Phần 6 |

### Đề thi thử chương 1·2

- [100 câu đề luyện tập](https://adminmrobo.github.io/statistics_note/mock/): mỗi chương gồm 20 trắc nghiệm · 15 điền từ · 15 tính toán, xem lời giải ngay sau mỗi câu.
- [Đề thi thử thực chiến 55 câu · 40 phút](https://adminmrobo.github.io/statistics_note/mock/exam.vi.html): chấm chung 25 trắc nghiệm · 15 điền từ · 15 tính toán mới ra đề. Kèm lưu ý khi thi và hình minh họa đặt điện thoại.
- Đáp án của các câu tính toán đều kết thúc đúng ở chữ số thập phân thứ hai. Đề in và lời giải nằm trong `mock/pdfs/`.
- Ngân hàng câu hỏi và mã tạo đề nằm trong `production/mock/`. `python3 build.py` sẽ tính lại đáp án dưới dạng phân số để kiểm tra, rồi tạo trang và PDF. Cần kho `Gen_AI_Hannam_univ` đặt cạnh để dùng khung giao diện.

## Nhân vật và các ví dụ thực tế có hoạt hình

- Nhóm giải thích: Tiến sĩ (nguyên lý) · AbaBot (tính toán) · Nhà nghiên cứu Ruồi giấm (phản ví dụ) / Học viên: Haru · Sia · Moa / Trợ giảng: X1 (thu thập dữ liệu) · X2 (mô phỏng) · X3 (kiểm tra lại)
- Mỗi phần đều có "Câu chuyện hôm nay" và 4–5 ví dụ đời thực bằng biểu đồ chuyển động. Máy vẽ biểu đồ và ảnh nhân vật được dùng chung trong `assets/lifecase/`.
- Mục lục của từng chương và đầu mỗi phần có ảnh bìa (`chXX/assets/cover_*.webp`).

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 trên cùng menu hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở trực tiếp bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/statistics_note/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/statistics_note/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/statistics_note/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/statistics_note/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/statistics_note/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/statistics_note/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/statistics_note/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc thư mục

- `chXX/` — trang giải thích từng chương (mỗi chương một tệp HTML), `assets/` (ảnh xem trước và mục lục chung, ảnh nhân vật), `data/` (dữ liệu ví dụ), `pdfs/` (bản in đề thi thử)
- `production/KG_00_registry.json` — sổ đăng ký chỉ mục tri thức của loạt bài

Mọi trang đều hoạt động mà không cần thư viện bên ngoài (chỉ tải thêm ảnh bìa và tệp dùng chung trong `assets/lifecase/`). Các con số trong ví dụ chỉ là giá trị minh họa, không phải tài liệu khuyến nghị đầu tư hay chẩn đoán y khoa.

---

Viết bởi Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo
