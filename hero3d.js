/* 첫 화면 3D 대시보드: 같은 자료(학생 60명)를 여덟 개의 3D 창에서 동시에 본다 — 기초통계·결합분포·상관·조건부확률·추론통계·신뢰구간·가설검정·회귀분석. three.js r128 사용 */
(function () {
  'use strict';
  var root = document.getElementById('h3d');
  if (!root) return;
  var panels = root.querySelectorAll('.h3d-p');

  function fail() { root.classList.add('h3d-off'); }
  if (!window.THREE) { fail(); return; }
  try {
    var test = document.createElement('canvas');
    if (!(test.getContext('webgl') || test.getContext('experimental-webgl'))) { fail(); return; }
  } catch (e) { fail(); return; }

  var T = window.THREE;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 자료: 공부 시간(0~10시간), 출석(0~10회), 점수(0~100점) ---------- */
  var seed = 20261216;
  function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function nrm() { var u = 1 - rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  var N = 60, data = [];
  for (var i = 0; i < N; i++) {
    var st = Math.round((0.5 + rnd() * 9) * 10) / 10;
    var at = Math.round(Math.min(10, Math.max(0, 3 + rnd() * 7 + nrm() * 0.8)));
    var sc = Math.round(Math.min(100, Math.max(0, 22 + 4.2 * st + 2.8 * at + nrm() * 7)));
    data.push({ st: st, at: at, sc: sc });
  }
  function mean(a) { var s = 0; for (var k = 0; k < a.length; k++) s += a[k]; return s / a.length; }
  function sd(a) { var m = mean(a), s = 0; for (var k = 0; k < a.length; k++) s += (a[k] - m) * (a[k] - m); return Math.sqrt(s / (a.length - 1)); }
  var scores = data.map(function (d) { return d.sc; });
  var M = mean(scores), S = sd(scores);

  /* 최소제곱 평면: 점수 = b0 + b1×공부 시간 + b2×출석 */
  function ols() {
    var X = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], Y = [0, 0, 0];
    data.forEach(function (d) {
      var r = [1, d.st, d.at];
      for (var a = 0; a < 3; a++) { Y[a] += r[a] * d.sc; for (var b = 0; b < 3; b++) X[a][b] += r[a] * r[b]; }
    });
    for (var c = 0; c < 3; c++) {           // 가우스 소거
      var p = X[c][c];
      for (var j = c; j < 3; j++) X[c][j] /= p; Y[c] /= p;
      for (var r2 = 0; r2 < 3; r2++) if (r2 !== c) { var f = X[r2][c]; for (var j2 = c; j2 < 3; j2++) X[r2][j2] -= f * X[c][j2]; Y[r2] -= f * Y[c]; }
    }
    return Y;
  }
  var B = ols();
  function pred(st, at) { return B[0] + B[1] * st + B[2] * at; }
  var sse = 0, sst = 0;
  data.forEach(function (d) { sse += Math.pow(d.sc - pred(d.st, d.at), 2); sst += Math.pow(d.sc - M, 2); });
  var R2 = 1 - sse / sst;
  /* t분포 누적확률(불완전 베타) */
  function lg(x){var c=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];if(x<0.5)return Math.log(Math.PI/Math.sin(Math.PI*x))-lg(1-x);x-=1;var a=c[0],t2=x+7.5;for(var q=1;q<9;q++)a+=c[q]/(x+q);return 0.5*Math.log(2*Math.PI)+(x+0.5)*Math.log(t2)-t2+Math.log(a)}
  function bcf(a,b,x){var qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<1e-30)d=1e-30;d=1/d;var h=d;for(var m=1;m<200;m++){var m2=2*m,aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;var del=d*c;h*=del;if(Math.abs(del-1)<3e-12)break}return h}
  function ibeta(x,a,b){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*bcf(a,b,x)/a:1-bt*bcf(b,a,1-x)/b}
  function tcdf(t,v){var x=v/(v+t*t),p=0.5*ibeta(x,v/2,0.5);return t>0?1-p:p}
  var sts=data.map(function(d){return d.st}), Mst=mean(sts), cov=0;
  data.forEach(function(d){cov+=(d.st-Mst)*(d.sc-M)}); cov/=(N-1); var rr=cov/(sd(sts)*S);
  var nHi=0,nCond=0,nBoth=0; data.forEach(function(d){var hi=d.sc>=70,c=d.at>=8;if(hi)nHi++;if(c)nCond++;if(hi&&c)nBoth++});
  var gA=[],gB=[]; data.forEach(function(d){(d.at>=7?gA:gB).push(d.sc)});
  var mA=mean(gA),mB=mean(gB),vA=Math.pow(sd(gA),2)/gA.length,vB=Math.pow(sd(gB),2)/gB.length,tW=(mA-mB)/Math.sqrt(vA+vB),
      dfW=Math.pow(vA+vB,2)/(vA*vA/(gA.length-1)+vB*vB/(gB.length-1)),pW=2*(1-tcdf(Math.abs(tW),dfW));

  /* 좌표: X = 공부 시간-5, Z = 5-출석, Y = 점수×0.08 */
  var KY = 0.08;
  function wx(st) { return st - 5; } function wz(at) { return 5 - at; } function wy(sc) { return sc * KY; }

  function setKpi(id, html) { var e = document.getElementById(id); if (e) e.innerHTML = html; }

  /* ---------- 3D 창 하나 ---------- */
  function View(panel) {
  var stage = panel.querySelector('.h3d-stage'), capEl = panel.querySelector('.h3d-cap'), tabs = [];
  var fixed = panel.getAttribute('data-m');
  /* ---------- 장면 ---------- */
  var renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0xffffff, 1);
  stage.appendChild(renderer.domElement);
  var scene = new T.Scene();
  var cam = new T.PerspectiveCamera(34, 2, 0.1, 200);
  scene.add(new T.AmbientLight(0xffffff, 0.75));
  var dl = new T.DirectionalLight(0xffffff, 0.55); dl.position.set(6, 12, 8); scene.add(dl);

  var C = { blue: 0x2a63c9, green: 0x1f8a5b, amber: 0xe08a1e, gray: 0xb8bdcc, ink: 0x5f6478, rule: 0xdfe2ec };

  // 바닥 격자와 축
  var grid = new T.GridHelper(10, 10, C.rule, C.rule); grid.position.set(0, 0, 0); scene.add(grid);
  function line(pts, color, op) {
    var g = new T.BufferGeometry().setFromPoints(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }));
    var m = new T.LineBasicMaterial({ color: color, transparent: op < 1, opacity: op });
    var l = new T.Line(g, m); scene.add(l); return l;
  }
  line([[-5, 0, 5], [5.4, 0, 5]], C.ink, 1);
  line([[-5, 0, 5], [-5, 8.4, 5]], C.ink, 1);
  line([[-5, 0, 5], [-5, 0, -5.4]], C.ink, 1);
  for (var t = 0; t <= 100; t += 20) line([[-5.15, wy(t), 5], [-5, wy(t), 5]], C.ink, 1);

  function label(text, size, color) {
    var c = document.createElement('canvas'), x = c.getContext('2d'), fs = 44;
    x.font = '700 ' + fs + 'px "IBM Plex Sans KR","Noto Sans KR",sans-serif';
    var w = Math.ceil(x.measureText(text).width) + 16; c.width = w; c.height = fs + 16;
    x.font = '700 ' + fs + 'px "IBM Plex Sans KR","Noto Sans KR",sans-serif';
    x.fillStyle = color || '#5f6478'; x.textBaseline = 'middle'; x.fillText(text, 8, c.height / 2);
    var tx = new T.CanvasTexture(c); tx.minFilter = T.LinearFilter;
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false }));
    sp.scale.set(size * w / c.height, size, 1); sp.renderOrder = 10; scene.add(sp); return sp;
  }
  label('공부 시간 →', 0.42).position.set(3.6, -0.45, 5.4);
  label('점수', 0.42).position.set(-5.6, 8.6, 5);
  var lbAt = label('출석 →', 0.42); lbAt.position.set(-5.6, -0.4, -4.2);
  [0, 50, 100].forEach(function (v) { label(String(v), 0.32).position.set(-5.55, wy(v), 5); });

  // 점 60개
  var geo = new T.SphereGeometry(0.17, 16, 12);
  var dots = data.map(function (d) {
    var m = new T.Mesh(geo, new T.MeshLambertMaterial({ color: C.blue, transparent: true, opacity: 1 }));
    m.userData.home = new T.Vector3(wx(d.st), wy(d.sc), wz(d.at));
    m.position.copy(m.userData.home); scene.add(m); return m;
  });

  // 기초통계: 평균 면과 ±1 표준편차 띠
  function plane(color, op) {
    var m = new T.Mesh(new T.PlaneGeometry(10, 10), new T.MeshBasicMaterial({ color: color, transparent: true, opacity: op, side: T.DoubleSide, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; scene.add(m); return m;
  }
  var meanPlane = plane(C.green, 0.22);
  var band = new T.Mesh(new T.BoxGeometry(10, 2 * S * KY, 10), new T.MeshBasicMaterial({ color: C.green, transparent: true, opacity: 0.07, depthWrite: false }));
  scene.add(band);
  var meanLbl = label('평균 ' + M.toFixed(1) + '점', 0.38, '#1f8a5b');

  // 추론통계: 10명 뽑기를 되풀이하고, 뽑은 평균을 오른쪽에 쌓는다
  var histGroup = new T.Group(); scene.add(histGroup);
  var binW = 2, binCount = {}, sampleMeans = [];
  var boxGeo = new T.BoxGeometry(0.2, binW * KY * 0.88, 0.5);
  var boxMat = new T.MeshLambertMaterial({ color: C.amber });
  var flyer = new T.Mesh(new T.SphereGeometry(0.22, 16, 12), new T.MeshLambertMaterial({ color: C.amber }));
  scene.add(flyer);
  var meanLine = line([[5.6, 0, 0], [9.6, 0, 0]], C.green, 1);
  var meanLbl2 = label('전체 평균 ' + M.toFixed(1) + '점', 0.3, '#1f8a5b'); meanLbl2.position.set(7.4, wy(M) - 1.9, 0);
  var histLbl = label('10명 평균들', 0.34, '#e08a1e'); histLbl.position.set(7.4, wy(M) + 1.9, 0);

  // 회귀분석: 최소제곱 평면과 잔차 선
  var regPlane = new T.Mesh(new T.PlaneGeometry(10, 10, 1, 1), new T.MeshBasicMaterial({ color: C.amber, transparent: true, opacity: 0.28, side: T.DoubleSide, depthWrite: false }));
  (function () { // 평면을 실제 식대로 기울인다
    var g = regPlane.geometry, p = g.attributes.position;
    for (var k = 0; k < p.count; k++) {
      var X = p.getX(k), Zp = -p.getY(k);       // PlaneGeometry의 y를 바닥 z로
      var st = X + 5, at = 5 - Zp;
      p.setXYZ(k, X, wy(pred(st, at)), Zp);
    }
    p.needsUpdate = true; g.computeBoundingSphere();
  })();
  scene.add(regPlane);
  var regEdge = new T.LineSegments(new T.EdgesGeometry(regPlane.geometry), new T.LineBasicMaterial({ color: C.amber, transparent: true, opacity: 0.9 }));
  scene.add(regEdge);
  var resid = new T.Group(); scene.add(resid);
  data.forEach(function (d) {
    var a = new T.Vector3(wx(d.st), wy(d.sc), wz(d.at)), b = new T.Vector3(wx(d.st), wy(pred(d.st, d.at)), wz(d.at));
    var g = new T.BufferGeometry().setFromPoints([a, b]);
    resid.add(new T.Line(g, new T.LineBasicMaterial({ color: C.ink, transparent: true, opacity: 0.55 })));
  });

  /* 결합분포: 공부 시간 5구간 × 출석 5구간의 막대 */
  var jointGroup=new T.Group(); scene.add(jointGroup); var jMax=0;
  (function(){var cnt={};data.forEach(function(d){var i=Math.min(4,Math.floor(d.st/2)),j=Math.min(4,Math.floor(d.at/2)),k=i+'_'+j;cnt[k]=(cnt[k]||0)+1});
   for(var i=0;i<5;i++)for(var j=0;j<5;j++){var n=cnt[i+'_'+j]||0;if(!n)continue;jMax=Math.max(jMax,n);
    var hgt=n*0.9,m=new T.Mesh(new T.BoxGeometry(1.7,hgt,1.7),new T.MeshLambertMaterial({color:C.blue,transparent:true,opacity:0.85}));
    m.position.set(-5+2*i+1,hgt/2,5-2*j-1);m.userData.h=hgt;m.userData.n=n;jointGroup.add(m)}})();
  jointGroup.children.forEach(function(m){if(m.userData.n===jMax)m.material.color.setHex(C.amber)});
  /* 상관: 평균점에서 각 점까지의 직사각형 */
  var covGroup=new T.Group(); scene.add(covGroup);
  data.forEach(function(d){var w=d.st-Mst,h=(d.sc-M)*KY,pos=w*(d.sc-M)>0;
   var m=new T.Mesh(new T.PlaneGeometry(Math.max(0.01,Math.abs(w)),Math.max(0.01,Math.abs(h))),new T.MeshBasicMaterial({color:pos?C.blue:0xc93a3a,transparent:true,opacity:0.12,side:T.DoubleSide,depthWrite:false}));
   m.position.set(wx(Mst)+w/2,wy(M)+h/2,0.01);covGroup.add(m)});
  var covV=line([[wx(Mst),0,0],[wx(Mst),8.2,0]],C.green,1),covH=line([[-5,wy(M),0],[5,wy(M),0]],C.green,1);
  /* 조건부확률: 출석 8회 이상 구역 상자와 70점 면 */
  var condBox=new T.Mesh(new T.BoxGeometry(10,8.4,2.6),new T.MeshBasicMaterial({color:C.green,transparent:true,opacity:0.08,depthWrite:false}));condBox.position.set(0,4.2,wz(9.1));scene.add(condBox);
  var condEdge=new T.LineSegments(new T.EdgesGeometry(condBox.geometry),new T.LineBasicMaterial({color:C.green,transparent:true,opacity:0.8}));condEdge.position.copy(condBox.position);scene.add(condEdge);
  var cut70=plane(C.amber,0.16);cut70.position.y=wy(70);
  var condLbl=label('출석 8회 이상',0.36,'#1f8a5b');condLbl.position.set(5.9,7.6,wz(9.1));
  var cutLbl=label('70점',0.34,'#e08a1e');cutLbl.position.set(5.6,wy(70),5);
  /* 신뢰구간: 10명 표본마다 세로 막대 */
  var ciGroup=new T.Group(); scene.add(ciGroup); var ciN=0,ciHit=0, T9=2.262;
  /* 가설검정: 두 집단 기둥 */
  var testGroup=new T.Group(); scene.add(testGroup);
  (function(){[[gA,6.6,C.blue],[gB,8.9,0xc93a3a]].forEach(function(g){var arr=g[0];arr.forEach(function(v,q){var m=new T.Mesh(new T.SphereGeometry(0.11,10,8),new T.MeshLambertMaterial({color:g[2]}));m.position.set(g[1]+((q*37)%11-5)*0.07,wy(v),0);testGroup.add(m)});
    var mm=mean(arr),bar=new T.Mesh(new T.BoxGeometry(1.3,0.06,0.3),new T.MeshBasicMaterial({color:g[2]}));bar.position.set(g[1],wy(mm),0);testGroup.add(bar)})})();
  var tLblA=label('출석 7회 이상',0.3,'#2a63c9');tLblA.position.set(6.6,-0.5,0);var tLblB=label('7회 미만',0.3,'#c93a3a');tLblB.position.set(8.9,-0.5,0);

  /* ---------- 상태 ---------- */
  var mode = 'basic', modeT = 0;
  var camPos = new T.Vector3(0, 4.2, 22), camLook = new T.Vector3(0, 3.6, 0);
  var tgtPos = new T.Vector3(), tgtLook = new T.Vector3();
  var yaw = 0.75, dragging = false, lastX = 0, userYaw = false;
  var sample = [], sampleT = 0, flyFrom = new T.Vector3(), flyTo = new T.Vector3(), flyMean = 0, flying = false;
  var vis = { meanP: 0, band: 0, hist: 0, reg: 0, joint: 0, cov: 0, cond: 0, ci: 0, test: 0 };

  function fmt(v, d) { return v.toFixed(d == null ? 1 : d); }
  function setCap() {
    if (mode === 'basic') {
      capEl.innerHTML = '<b>기초통계 — 이 자료는 어떻게 생겼나</b>학생 60명의 시험 점수입니다. 초록 면이 평균 <b>' + fmt(M) + '점</b>, 연한 초록 띠가 평균에서 위아래로 <b>' + fmt(S) + '점</b>(표준편차)씩 떨어진 범위입니다. 점의 절반 이상이 이 띠 안에 있습니다.' +
        '<span class="h3d-go"><a href="ch01/index.html">1장 통계학의 기초 →</a></span>';
    } else if (mode === 'infer') {
      var n = sampleMeans.length, txt;
      if (n < 3) txt = '전체 60명 가운데 <b>10명만</b> 뽑아 평균을 냅니다. 뽑을 때마다 평균이 조금씩 다릅니다. 그 평균을 오른쪽에 하나씩 쌓아 봅니다.';
      else txt = '10명씩 <b>' + n + '번</b> 뽑았습니다. 뽑은 평균들은 전체 평균 ' + fmt(M) + '점 근처에 모이고, 퍼진 정도(표준편차)는 <b>' + fmt(sd(sampleMeans)) + '점</b>입니다. 학생 한 명 점수의 퍼진 정도 ' + fmt(S) + '점보다 훨씬 작습니다. 그래서 10명만 보고도 전체 평균을 어느 범위 안에서 말할 수 있습니다.';
      capEl.innerHTML = '<b>추론통계 — 일부만 보고 전체를 말하기</b>' + txt +
        '<span class="h3d-go"><a href="ch04/index.html">4장 통계적 추정 →</a> <a href="ch05/index.html">5장 가설검정 →</a></span>';
    } else if (mode === 'joint') {
      capEl.innerHTML = '<b>결합분포 — 두 변수를 함께 세면 막대가 선다</b>바닥을 공부 시간 5구간 × 출석 5구간으로 나누고, 그 안에 든 학생 수만큼 막대를 세웠습니다. 가장 높은 막대(주황)는 <b>' + jMax + '명</b>입니다. 한 줄의 막대를 모두 더하면 그 변수 하나의 분포(주변분포)가 됩니다. 끌어서 돌려 볼 수 있습니다.' +
        '<span class="h3d-go"><a href="ch02/2-3_random_variable_covariance.html">2.3 확률변수와 공분산 →</a></span>';
    } else if (mode === 'corr') {
      capEl.innerHTML = '<b>상관 — 공부 시간과 점수는 같이 움직이나</b>점들을 공부 시간–점수 평면으로 눌러 놓고, 평균점에서 각 점까지 직사각형을 그렸습니다. 파랑(같은 방향)이 빨강(반대 방향)보다 많아 공분산은 <b>' + fmt(cov) + '</b>, 상관계수는 <b>r = ' + fmt(rr, 2) + '</b>입니다.' +
        '<span class="h3d-go"><a href="ch01/1-3_correlation_causation.html">1.3 상관과 인과 →</a></span>';
    } else if (mode === 'cond') {
      capEl.innerHTML = '<b>조건부확률 — 조건을 붙이면 확률이 바뀐다</b>70점 이상인 학생은 전체 60명 중 <b>' + nHi + '명(' + Math.round(100 * nHi / N) + '%)</b>입니다. 초록 상자, 곧 <b>출석 8회 이상</b>인 ' + nCond + '명만 보면 그중 <b>' + nBoth + '명(' + Math.round(100 * nBoth / nCond) + '%)</b>이 70점 이상입니다. P(70점 이상 | 출석 8회 이상) = ' + nBoth + ' ÷ ' + nCond + '.' +
        '<span class="h3d-go"><a href="ch02/2-1_probability_basics.html">2.1 확률 →</a> <a href="ch02/2-2_bayes_theorem.html">2.2 베이즈 정리 →</a></span>';
    } else if (mode === 'ci') {
      capEl.innerHTML = '<b>신뢰구간 — 10명마다 그물을 친다</b>10명을 뽑을 때마다 평균 ± 2.262 × 표준오차로 세로 막대(95% 신뢰구간)를 세웁니다. 초록 선(전체 평균 ' + fmt(M) + '점)을 품으면 초록, 놓치면 빨강입니다. 지금까지 <b>' + ciN + '개 중 ' + ciHit + '개</b>가 품었습니다' + (ciN ? ' (' + Math.round(100 * ciHit / ciN) + '%)' : '') + '.' +
        '<span class="h3d-go"><a href="ch04/2-1a_point_interval.html">4.1 점추정과 신뢰구간 →</a></span>';
    } else if (mode === 'test') {
      capEl.innerHTML = '<b>가설검정 — 두 집단의 차이는 우연일까</b>출석 7회 이상 ' + gA.length + '명의 평균은 <b>' + fmt(mA) + '점</b>, 7회 미만 ' + gB.length + '명은 <b>' + fmt(mB) + '점</b>입니다. 두 평균의 차이 ' + fmt(mA - mB) + '점을 흩어짐과 함께 보면 t = <b>' + fmt(tW, 2) + '</b>, p값 = <b>' + (pW < 0.001 ? '0.001 미만' : fmt(pW, 3)) + '</b>입니다.' +
        '<span class="h3d-go"><a href="ch05/3-4_two_sample_tests.html">5.4 두 집단의 가설검정 →</a></span>';
    } else {
      capEl.innerHTML = '<b>회귀분석 — x가 바뀌면 y가 얼마나 바뀌나</b>점들 사이에 가장 가깝게 놓은 면이 <b>점수 = ' + fmt(B[0]) + ' + ' + fmt(B[1]) + '×공부 시간 + ' + fmt(B[2]) + '×출석</b>입니다. 공부 시간이 1시간 늘면 점수가 약 ' + fmt(B[1]) + '점, 출석이 1회 늘면 약 ' + fmt(B[2]) + '점 오릅니다. 세로 선은 이 식이 맞히지 못한 만큼이고, 식이 점수의 흩어짐 가운데 <b>' + Math.round(R2 * 100) + '%</b>를 설명합니다(결정계수). 끌어서 돌려 볼 수 있습니다.' +
        '<span class="h3d-go"><span class="h3d-soon">6장 회귀분석 · 작성 예정</span></span>';
    }
  }

  function setMode(m) {
    mode = m; modeT = 0;
    tabs.forEach(function (b) { var on = b.getAttribute('data-m') === m; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    if (m === 'infer') { histGroup.clear(); binCount = {}; sampleMeans = []; sampleT = 0.6; flying = false; }
    if (m === 'reg' || m === 'joint' || m === 'cond') { userYaw = false; yaw = m === 'joint' ? 0.55 : 0.75; }
    if (m === 'ci') { ciGroup.clear(); ciN = 0; ciHit = 0; sampleT = 0.6; flying = false; }
    setCap(); kick();
  }

  // 회귀 화면에서 끌어서 돌리기
  var cv = renderer.domElement;
  cv.addEventListener('pointerdown', function (e) { if (mode !== 'reg' && mode !== 'joint' && mode !== 'cond') return; dragging = true; userYaw = true; lastX = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', function (e) { if (!dragging) return; yaw -= (e.clientX - lastX) * 0.008; lastX = e.clientX; kick(); });
  function up() { dragging = false; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  function drawSample() {
    var idx = []; while (idx.length < 10) { var k = Math.floor(rnd() * N); if (idx.indexOf(k) < 0) idx.push(k); }
    sample = idx;
    var c = new T.Vector3(), s = 0;
    idx.forEach(function (k) { c.add(dots[k].userData.home); s += data[k].sc; });
    c.divideScalar(10); flyMean = s / 10;
    flyFrom.copy(c); flyFrom.y = wy(flyMean);
    var bin = Math.floor(flyMean / binW), cnt = binCount[bin] || 0;
    flyTo.set(5.85 + cnt * 0.22, wy(bin * binW + binW / 2), 0);
    flying = true; sampleT = 0;
  }
  function landSample() {
    var bin = Math.floor(flyMean / binW), cnt = binCount[bin] || 0;
    var b = new T.Mesh(boxGeo, boxMat); b.position.set(5.85 + cnt * 0.22, wy(bin * binW + binW / 2), 0);
    histGroup.add(b); binCount[bin] = cnt + 1; sampleMeans.push(flyMean); flying = false;
    if (sampleMeans.length >= 120) { histGroup.clear(); binCount = {}; sampleMeans = []; }
    setCap();
  }

  function ciSample(){var idx=[];while(idx.length<10){var k=Math.floor(rnd()*N);if(idx.indexOf(k)<0)idx.push(k)}sample=idx;var v=idx.map(function(k){return data[k].sc}),m=mean(v),se=sd(v)/Math.sqrt(10),lo=m-T9*se,hi=m+T9*se,hit=lo<=M&&M<=hi;
   var x=5.8+(ciN%20)*0.2;if(ciN%20===0)ciGroup.clear();var g=new T.Mesh(new T.BoxGeometry(0.08,(hi-lo)*KY,0.08),new T.MeshBasicMaterial({color:hit?C.green:0xc93a3a}));g.position.set(x,wy((lo+hi)/2),0);ciGroup.add(g);
   var dot=new T.Mesh(new T.SphereGeometry(0.09,10,8),new T.MeshBasicMaterial({color:C.amber}));dot.position.set(x,wy(m),0);ciGroup.add(dot);ciN++;if(hit)ciHit++;setCap();setKpi('h3d-kci',ciHit+' / '+ciN+(ciN?' ('+Math.round(100*ciHit/ciN)+'%)':''))}
  /* ---------- 크기와 그리기 ---------- */
  function size() {
    var w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    cam.fov = w < 560 ? 46 : 34; cam.updateProjectionMatrix();
  }
  window.addEventListener('resize', function () { size(); kick(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { size(); kick(); }).observe(stage);
  size();

  function lerp(a, b, k) { return a + (b - a) * k; }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  var running = false, onScreen = true, last = 0;

  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    modeT += dt;
    if (mode !== 'infer' && mode !== 'ci' && modeT > 16 && !reduce && !dragging) { setMode(mode); }  // 다시 재생
    var k = 1 - Math.pow(0.02, dt);   // 부드럽게 따라가기

    // 카메라 목표
    if (mode === 'reg' || mode === 'joint' || mode === 'cond') {
      if (!userYaw && !reduce) yaw += dt * (mode === 'cond' ? 0.15 : 0.25);
      var rad = mode === 'joint' ? 18 : 19;
      tgtPos.set(Math.sin(yaw) * rad, mode === 'joint' ? 12 : 10, Math.cos(yaw) * rad); tgtLook.set(0, mode === 'joint' ? 1.5 : 3.0, 0);
    } else if (mode === 'infer' || mode === 'ci' || mode === 'test') {
      tgtPos.set(2.4, 4.2, 22); tgtLook.set(2.4, 3.8, 0);
    } else { tgtPos.set(0, 4.2, 21); tgtLook.set(0, 3.8, 0); }
    var zf = panel.classList.contains('big') ? 1.05 : 0.74; tgtPos.sub(tgtLook).multiplyScalar(zf).add(tgtLook);
    camPos.lerp(tgtPos, reduce ? 1 : k); camLook.lerp(tgtLook, reduce ? 1 : k);
    cam.position.copy(camPos); cam.lookAt(camLook);

    // 보이기·감추기 목표
    var want = { meanP: mode === 'basic' ? 1 : (mode === 'infer' || mode === 'ci') ? 0.5 : 0, band: mode === 'basic' ? 1 : 0, hist: mode === 'infer' ? 1 : 0, reg: mode === 'reg' ? 1 : 0, joint: mode === 'joint' ? 1 : 0, cov: mode === 'corr' ? 1 : 0, cond: mode === 'cond' ? 1 : 0, ci: mode === 'ci' ? 1 : 0, test: mode === 'test' ? 1 : 0 };
    for (var key in vis) vis[key] = reduce ? want[key] : lerp(vis[key], want[key], k);

    var rise = mode === 'basic' ? ease(modeT / 1.4) : 1;
    meanPlane.position.y = wy(M) * rise; meanPlane.material.opacity = 0.22 * vis.meanP; meanPlane.visible = vis.meanP > 0.01;
    band.position.y = wy(M); band.scale.y = Math.max(0.001, ease((modeT - 1.2) / 0.9) * (mode === 'basic' ? 1 : 0) || 0.001);
    band.material.opacity = 0.09 * vis.band; band.visible = vis.band > 0.01;
    meanLbl.position.set(5.9, wy(M) * rise, 5); meanLbl.material.opacity = vis.band; meanLbl2.material.opacity = Math.max(vis.hist, vis.ci);
    meanLine.geometry.setFromPoints([new T.Vector3(5.6, wy(M), 0), new T.Vector3(9.8, wy(M), 0)]);
    meanLine.material.opacity = Math.max(vis.hist, vis.ci); meanLine.visible = Math.max(vis.hist, vis.ci) > 0.01; meanLine.material.transparent = true;
    histGroup.visible = vis.hist > 0.01; histLbl.material.opacity = vis.hist;
    histGroup.children.forEach(function (c) { c.scale.setScalar(Math.max(0.001, vis.hist)); });
    regPlane.material.opacity = 0.28 * vis.reg; regPlane.visible = vis.reg > 0.01;
    regEdge.material.opacity = 0.9 * vis.reg; regEdge.visible = vis.reg > 0.01;
    var drop = mode === 'reg' ? ease(modeT / 1.6) : 1;
    regPlane.position.y = regEdge.position.y = (1 - drop) * 4;
    resid.visible = mode === 'reg' && modeT > 1.5;
    resid.children.forEach(function (l) { l.material.opacity = 0.55 * ease((modeT - 1.5) / 0.8); });
    lbAt.material.opacity = (mode === 'reg' || mode === 'joint' || mode === 'cond') ? 1 : 0.35;
    jointGroup.visible = vis.joint > 0.01; var grow = mode === 'joint' ? ease(modeT / 1.4) : 1;
    jointGroup.children.forEach(function (m) { var g2 = Math.max(0.001, grow * vis.joint); m.scale.y = g2; m.position.y = m.userData.h * g2 / 2; m.material.opacity = 0.85 * vis.joint; });
    covGroup.visible = vis.cov > 0.01; covV.visible = covH.visible = vis.cov > 0.01; covV.material.transparent = covH.material.transparent = true; covV.material.opacity = covH.material.opacity = vis.cov;
    covGroup.children.forEach(function (m, q) { m.material.opacity = 0.14 * vis.cov * ease((modeT - 1.0 - q * 0.04) / 0.5); });
    condBox.visible = condEdge.visible = vis.cond > 0.01; condBox.material.opacity = 0.09 * vis.cond; condEdge.material.opacity = 0.8 * vis.cond;
    cut70.visible = vis.cond > 0.01; cut70.material.opacity = 0.16 * vis.cond; condLbl.material.opacity = vis.cond; cutLbl.material.opacity = vis.cond;
    ciGroup.visible = vis.ci > 0.01; testGroup.visible = vis.test > 0.01; testGroup.children.forEach(function (c) { c.scale.setScalar(Math.max(0.001, vis.test)); });
    tLblA.material.opacity = tLblB.material.opacity = vis.test;

    // 점: 처음엔 위에서 내려와 자리 잡기
    dots.forEach(function (d, j) {
      var h = d.userData.home, a = mode === 'basic' ? ease((modeT - j * 0.012) / 0.9) : 1;
      var flat = mode === 'corr' ? ease(modeT / 1.0) : 0;
      d.position.set(h.x, lerp(h.y + 4, h.y, a), lerp(h.z, 0, flat));
      var col = C.blue, op = 1, dd = data[j];
      if (mode === 'infer' || mode === 'ci') { if (sample.indexOf(j) >= 0) col = C.amber; else { col = C.gray; op = 0.55; } }
      if (mode === 'joint') { op = 0; col = C.gray; }
      if (mode === 'corr') { col = (dd.st - Mst) * (dd.sc - M) > 0 ? C.blue : 0xc93a3a; }
      if (mode === 'cond') { var inC = dd.at >= 8, hi = dd.sc >= 70, ph = modeT > 2.2; col = hi ? C.amber : C.gray; op = (ph && !inC) ? 0.15 : (hi ? 1 : 0.6); }
      if (mode === 'test') { col = dd.at >= 7 ? C.blue : 0xc93a3a; op = 0.35; }
      d.material.color.setHex(col); d.material.opacity = op; d.visible = op > 0.01;
    });

    // 추론: 뽑기 진행
    if (mode === 'infer') {
      sampleT += dt * (reduce ? 0.6 : 1);
      if (!flying && sampleT > 0.35) drawSample();
      else if (flying) {
        var f = ease((sampleT - 0.45) / 0.55);
        flyer.position.lerpVectors(flyFrom, flyTo, f);
        if (sampleT > 1.05) landSample();
      }
      flyer.visible = flying;
    } else if (mode === 'ci') {
      sampleT += dt * (reduce ? 0.6 : 1.4);
      if (sampleT > 0.9) { ciSample(); sampleT = 0; }
      flyer.visible = false;
    } else { flyer.visible = false; sample = []; }

    renderer.render(scene, cam);
    requestAnimationFrame(frame);
  }
  function kick() { if (!running && onScreen && !document.hidden) { running = true; last = 0; requestAnimationFrame(frame); } }
  function stop() { running = false; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; if (onScreen) kick(); else stop(); }).observe(stage);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else kick(); });

  var big = panel.querySelector('.h3d-big');
  if (big) big.addEventListener('click', function () { var on = panel.classList.toggle('big'); big.textContent = on ? '작게' : '크게'; big.setAttribute('aria-pressed', on ? 'true' : 'false'); setTimeout(function () { size(); kick(); if (on) panel.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); }, 30); });
  setMode(fixed);
  return { setMode: setMode, panel: panel };
  }

  /* ---------- 요약 숫자 ---------- */
  setKpi('h3d-kn', N + '명'); setKpi('h3d-km', M.toFixed(1) + '점'); setKpi('h3d-ks', S.toFixed(1) + '점');
  setKpi('h3d-kr', rr.toFixed(2)); setKpi('h3d-kc', Math.round(100 * nHi / N) + '% → ' + Math.round(100 * nBoth / nCond) + '%');
  setKpi('h3d-kt', 't ' + tW.toFixed(2) + ' · p ' + pW.toFixed(3)); setKpi('h3d-kr2', Math.round(R2 * 100) + '%');
  var views = []; Array.prototype.forEach.call(panels, function (p) { views.push(View(p)); });
  window.__h3d = { views: views, B: B, R2: R2, M: M, S: S, r: rr, cond: [nHi, nCond, nBoth], test: [mA, mB, tW, pW] };  // 점검용
})();
