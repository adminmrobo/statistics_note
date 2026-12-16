/* ===== v3: 조건부확률·확률나무·갈턴 보드·Z표·거짓 발견·n에 따른 표본분포 ===== */
/* (7) 조건부확률 — 사람을 세서 */
T.cond=function(o){var N=o.N||400,cols=o.cols||25,r=R(o.seed||71),nAB=Math.round(N*o.pAB),nA=Math.round(N*o.pA),nB=Math.round(N*o.pB),st=[],i;for(i=0;i<N;i++)st.push(i<nAB?3:i<nA?1:i<nA+nB-nAB?2:0);for(i=N-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=st[i];st[i]=st[j];st[j]=t}
 var LA=o.A||'A',LB=o.B||'B';
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,gw=W*0.55,rows=Math.ceil(N/cols),cw=(gw-20)/cols,ch=(H-44)/rows,ph=p<0.18?0:p<0.38?1:p<0.58?2:p<0.78?3:4;
  panel(x,4,4,gw,H-8,(o.uLabel||'전체')+' '+N+(o.unit||'명'),COL.m);
  for(i=0;i<N;i++){var s=st[i],c='#e3e6ee',inA=s===1||s===3,inB=s===2||s===3;
   if(ph>=1&&inA)c=hexA(COL.a,0.85);if(ph>=2&&inB)c=inA?COL.c:hexA(COL.d,0.85);if(ph>=3&&!inB)c='#f3f4f8';if(ph>=4&&!inA&&!inB)c='#f3f4f8';
   var cx=12+(i%cols)*cw,cy=30+Math.floor(i/cols)*ch;x.fillStyle=c;x.fillRect(cx,cy,cw-1.5,ch-1.5);if(ph>=3&&inB&&inA){x.strokeStyle=COL.k;x.lineWidth=1.2;x.strokeRect(cx,cy,cw-1.5,ch-1.5)}}
  var X0=gw+14,PW=W-X0-6;panel(x,X0,4,PW,H-8,'세어 보기',COL.e);var y=34;function L(t,v,c){txt(x,t,X0+10,y,{sz:12,c:COL.m});txt(x,v,X0+PW-10,y,{a:'right',b:1,c:c||COL.k,sz:13});y+=23}
  L('전체',String(N));if(ph>=1)L(LA,nA+' → P = '+fmt(nA/N,2),COL.a);if(ph>=2){L(LB,nB+' → P = '+fmt(nB/N,2),COL.d);L(LA+' 그리고 '+LB,nAB+' → P = '+fmt(nAB/N,2),COL.c)}
  if(ph>=3){y+=6;txt(x,LB+'만 남기면 (조건)',X0+10,y,{b:1});y+=22;txt(x,'P('+LA+' | '+LB+') = '+nAB+' ÷ '+nB+' = '+fmt(nAB/nB,3),X0+10,y,{b:1,c:COL.e,sz:13});y+=26}
  if(ph>=4){var ind=Math.abs(nAB/nB-nA/N)<0.02;txt(x,'P('+LA+') = '+fmt(nA/N,3)+(ind?' ≈ 같다 → 독립':' ≠ 다르다 → 종속'),X0+10,y,{b:1,c:ind?COL.c:COL.b,sz:12})}
  var cap=['전체를 깔아요',LA+'에 해당하는 사람(파랑)',LB+'에 해당하는 사람(노랑), 둘 다(초록)','조건 "'+LB+'" — '+LB+' 바깥은 지워요','조건이 확률을 바꾸는지 비교'];return cap[ph]+(ph>=3?' · P('+LA+'|'+LB+') = P('+LA+'∩'+LB+') ÷ P('+LB+') = <b>'+fmt(nAB/nB,3)+'</b>':'')}};
/* (8) 확률나무 */
T.ptree=function(o){return function(b,p){var x=b.begin(),W=b.w,H=b.h,x0=40,x1=W*0.33,x2=W*0.62,x3=W-12,yc=H/2,k=ease(p/0.9)*6,leaves=[],tot=0;
  txt(x,o.root||'시작',x0-30,yc-8,{b:1,sz:12});
  o.a.forEach(function(la,i){var ya=H*(i===0?0.27:0.73);if(k>i*0.5){arrowTo(x,x0+14,yc,x1-6,ya,COL.a);txt(x,la,x1,ya-9,{b:1,sz:12});txt(x,fmt(o.pa[i],3),(x0+x1)/2-10,(yc+ya)/2-(i?-4:16),{c:COL.a,sz:12,b:1})}
   o.b[i].forEach(function(lb,j){var yb=ya+(j===0?-1:1)*H*0.12,pr=o.pa[i]*o.pb[i][j],hl=(o.hl||[]).some(function(q){return q[0]===i&&q[1]===j});if(k>1+i*1.2+j*0.5){arrowTo(x,x1+x.measureText(la).width+16,ya,x2-6,yb,hl?COL.b:COL.d);txt(x,lb,x2,yb-9,{sz:12,b:hl});txt(x,fmt(o.pb[i][j],3),(x1+x2)/2+20,(ya+yb)/2-(j?-2:14),{c:COL.d,sz:11})}
    if(k>3.5+i*0.8+j*0.4){txt(x,'= '+fmt(pr,4),x3,yb-9,{a:'right',b:1,c:hl?COL.b:COL.k,sz:12});if(hl){tot+=pr;leaves.push(la+'·'+lb)}}})});
  if(o.ask&&k>5.5){var num=0;(o.num||[]).forEach(function(q){num+=o.pa[q[0]]*o.pb[q[0]][q[1]]});txt(x,o.ask+' = '+fmt(num,4)+' ÷ '+fmt(tot,4)+' = '+fmt(num/tot,3),12,H-22,{b:1,c:COL.e,sz:13});return '곱의 법칙으로 가지 끝 확률을 구하고, 빨간 가지를 더해 '+(o.hlLabel||'P(사건)')+' = <b>'+fmt(tot,4)+'</b><br>'+o.ask+' = <b>'+fmt(num/tot,3)+'</b>'}
  return k<3.5?'가지를 그리는 중 — 가지 위 숫자는 조건부확률':'가지 끝 = 가지 위 확률의 곱 (곱의 법칙)'+(tot?' · 빨간 가지의 합 '+(o.hlLabel||'')+' = <b>'+fmt(tot,4)+'</b>':'')}};
/* (9) 갈턴 보드 */
T.galton=function(o){var r=R(o.seed||81),Rw=o.rows||10,B=o.balls||300,pp=o.p==null?0.5:o.p,paths=[],i,j;for(i=0;i<B;i++){var pth=[0];for(j=0;j<Rw;j++)pth.push(pth[j]+(r()<pp?1:0));paths.push(pth)}
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,bw=W*0.58,top=20,pegH=(H*0.55)/Rw,cx=bw/2,dx=bw/(Rw+3),binY=top+Rw*pegH+10,binH=H-binY-24,cnt=new Array(Rw+1).fill(0),tt=ease(p/0.92)*(B+Rw*1.2);
  panel(x,4,4,bw,H-8,'갈턴 보드 — 못 '+Rw+'줄, 오른쪽 확률 '+pp,COL.m);
  for(i=0;i<Rw;i++)for(j=0;j<=i;j++){x.fillStyle='#9aa0b6';x.beginPath();x.arc(cx+(j-i/2)*dx,top+18+i*pegH,2.4,0,7);x.fill()}
  for(i=0;i<B;i++){var age=tt-i*1.0;if(age<0)break;var step=age*0.9;if(step>=Rw){cnt[paths[i][Rw]]++;continue}var s0=Math.floor(step),f=step-s0,xa=cx+(paths[i][s0]-s0/2)*dx,xb=cx+(paths[i][s0+1]-(s0+1)/2)*dx;x.fillStyle=COL.b;x.beginPath();x.arc(lerp(xa,xb,f),top+18+(s0+f)*pegH-4,3.2,0,7);x.fill()}
  var mx=Math.max(4,Math.max.apply(null,cnt));for(i=0;i<=Rw;i++){var hx=cx+(i-Rw/2)*dx,hh=binH*cnt[i]/mx;x.fillStyle=hexA(COL.a,0.75);x.fillRect(hx-dx*0.4,binY+binH-hh,dx*0.8,hh);x.strokeStyle='#d6dbe7';x.beginPath();x.moveTo(hx-dx/2,binY);x.lineTo(hx-dx/2,binY+binH);x.stroke();txt(x,String(i),hx,binY+binH+3,{a:'center',sz:10,c:COL.m})}
  var X0=bw+14,PW=W-X0-6,tot=cnt.reduce(function(a,c){return a+c},0);panel(x,X0,4,PW,H-8,'도착 위치 = 오른쪽으로 꺾인 횟수',COL.e);
  var bb=(PW-20)/(Rw+1),pm=0,th=[];for(i=0;i<=Rw;i++){th.push(PDF.binom(i,{n:Rw,p:pp}));pm=Math.max(pm,th[i])}
  for(i=0;i<=Rw;i++){var xx=X0+10+i*bb,h1=(H-90)*(tot?cnt[i]/tot:0)/pm/1.15,h2=(H-90)*th[i]/pm/1.15;x.fillStyle=hexA(COL.a,0.75);x.fillRect(xx+bb*0.12,H-40-h1,bb*0.76,h1);x.fillStyle=COL.b;x.fillRect(xx+bb*0.1,H-40-h2-1.5,bb*0.8,3)}
  txt(x,'막대 = 실험 비율, 빨간 선 = 이항 B('+Rw+', '+pp+')',X0+10,H-30,{sz:11,c:COL.m});
  var m=0;for(i=0;i<=Rw;i++)m+=i*cnt[i];return '떨어진 구슬 '+tot+'개 · 평균 도착 위치 '+fmt(tot?m/tot:0,2)+' (이론 np = '+fmt(Rw*pp,2)+') · 분산 이론 np(1 − p) = '+fmt(Rw*pp*(1-pp),2)}};
/* (10) Z표 읽기 */
T.ztable=function(o){var F=o.frames;return function(b,p){var x=b.begin(),W=b.w,H=b.h,n=F.length,pos=ease(p/0.9)*(n-1),i=Math.min(Math.max(n-2,0),Math.floor(pos)),f=n>1?pos-i:0,z=n>1?lerp(F[i],F[i+1],f):F[0];z=Math.round(z*100)/100;
  var B2=new Board(b.cv,H);B2.x=x;B2.w=W;B2.L=40;B2.T=28;B2.W=W*0.48-50;B2.H=H-70;B2.x0=-3.6;B2.x1=3.6;B2.y0=0;B2.y1=0.44;var st=0.02;
  x.fillStyle=hexA(COL.a,0.35);for(var u=-3.6;u<z;u+=st){var yv=PDF.norm(u,{m:0,s:1});x.fillRect(B2.X(u),B2.Y(yv),B2.X(u+st)-B2.X(u)+0.5,B2.T+B2.H-B2.Y(yv))}
  x.strokeStyle=COL.a;x.lineWidth=2.2;x.beginPath();for(u=-3.6;u<=3.6;u+=st){var yy=B2.Y(PDF.norm(u,{m:0,s:1}));u===-3.6?x.moveTo(B2.X(u),yy):x.lineTo(B2.X(u),yy)}x.stroke();x.strokeStyle='#9aa0b6';x.beginPath();x.moveTo(B2.L,B2.T+B2.H);x.lineTo(B2.L+B2.W,B2.T+B2.H);x.stroke();
  [-3,-2,-1,0,1,2,3].forEach(function(t){txt(x,String(t),B2.X(t),B2.T+B2.H+4,{a:'center',sz:11,c:COL.m})});vline(B2,z,COL.b,'z = '+z.toFixed(2));txt(x,'왼쪽 넓이 = P(Z ≤ '+z.toFixed(2)+')',B2.L,6,{b:1,c:COL.a});
  var X0=W*0.5,TW=W-X0-8,az=Math.abs(z),row=Math.floor(az*10+1e-9)/10,col=Math.round((az-row)*100),rows=[];for(var rr=-3;rr<=3;rr++){var rv=Math.round((row+rr*0.1)*10)/10;if(rv>=0&&rv<=3.4)rows.push(rv)}
  panel(x,X0,4,TW,H-8,'표준정규분포표 (왼쪽 넓이)',COL.e);var cw=(TW-46)/10,rh=(H-60)/(rows.length+1);txt(x,'z',X0+10,32,{b:1,sz:11});for(var c2=0;c2<10;c2++)txt(x,'.0'+c2,X0+40+c2*cw+cw/2,32,{a:'center',sz:10,b:1,c:c2===col?COL.b:COL.m});
  rows.forEach(function(rv,ri){var yy=32+(ri+1)*rh;txt(x,rv.toFixed(1),X0+10,yy,{sz:11,b:1,c:Math.abs(rv-row)<1e-9?COL.b:COL.m});for(var c3=0;c3<10;c3++){var val=Phi(rv+c3/100),hit=Math.abs(rv-row)<1e-9&&c3===col;if(hit||Math.abs(rv-row)<1e-9||c3===col){x.fillStyle=hit?'rgba(201,58,58,.22)':'rgba(116,69,207,.07)';x.fillRect(X0+40+c3*cw,yy-3,cw-1,rh-2)}txt(x,val.toFixed(4).slice(1),X0+40+c3*cw+cw/2,yy,{a:'center',sz:Math.min(10,cw/3.6),c:hit?COL.b:COL.k,b:hit})}});
  var Pz=Phi(z);return 'z = '+z.toFixed(2)+' → 표에서 '+row.toFixed(1)+' 줄, .0'+col+' 열'+(z<0?' (음수는 1 − 표값)':'')+' → P(Z ≤ z) = <b>'+Pz.toFixed(4)+'</b> · 오른쪽 넓이 '+(1-Pz).toFixed(4)+(o.two?' · 양쪽 꼬리 '+(2*(1-Phi(Math.abs(z)))).toFixed(4):'')}};
/* (11) 거짓 발견 비율 */
T.fdr=function(o){var N=o.N||100,cols=o.cols||20,r=R(o.seed||91),T1=o.trueN,pw=o.power,al=o.alpha,st=[],i;var tp=Math.round(T1*pw),fp=Math.round((N-T1)*al);for(i=0;i<N;i++)st.push(i<tp?3:i<T1?2:i<T1+fp?1:0);for(i=N-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=st[i];st[i]=st[j];st[j]=t}
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,gw=W*0.58,rows=Math.ceil(N/cols),cw=(gw-20)/cols,ch=(H-44)/rows,ph=p<0.25?0:p<0.5?1:p<0.75?2:3;panel(x,4,4,gw,H-8,'가설 '+N+'개 — 진짜 효과는 '+T1+'개뿐',COL.m);
  for(i=0;i<N;i++){var s=st[i],real=s>=2,sig=s===3||s===1,cx=12+(i%cols)*cw,cy=30+Math.floor(i/cols)*ch,c='#e3e6ee';if(ph>=0&&real)c='#cfe0fb';if(ph>=1&&sig)c=real?COL.c:COL.b;if(ph>=3&&!sig)c='#f4f5f9';x.fillStyle=c;x.fillRect(cx,cy,cw-2,ch-2);if(real){x.strokeStyle=COL.a;x.lineWidth=1.6;x.strokeRect(cx+0.8,cy+0.8,cw-3.6,ch-3.6)}}
  var X0=gw+14,PW=W-X0-6;panel(x,X0,4,PW,H-8,'"유의"로 나온 것들',COL.e);var y=34;function L(t,v,c){txt(x,t,X0+10,y,{sz:12,c:COL.m});txt(x,v,X0+PW-10,y,{a:'right',b:1,c:c,sz:13});y+=23}
  L('진짜 효과 (파란 테두리)',T1+'개',COL.a);if(ph>=1){L('진짜 효과를 찾음 (검정력 '+Math.round(pw*100)+'%)',tp+'개',COL.c);L('효과 없는데 "유의" (α '+Math.round(al*100)+'%)',fp+'개',COL.b)}
  if(ph>=2){y+=8;var fd=fp/(tp+fp);txt(x,'거짓 발견 비율',X0+10,y,{b:1});y+=20;txt(x,fp+' ÷ '+(tp+fp)+' = '+fmt(fd*100,0)+'%',X0+10,y,{b:1,c:COL.b,sz:16})}
  return ['진짜 효과가 있는 가설은 '+T1+'개(파란 테두리)','검정: 초록 = 진짜를 맞힘, 빨강 = 우연히 "유의"','"유의" '+(tp+fp)+'개 중 '+fp+'개는 거짓 — 거짓 발견 비율 <b>'+fmt(100*fp/(tp+fp),0)+'%</b>','유의한 것만 남기면 — 기각했다고 다 진짜는 아니에요'][ph]}};
/* (12) n이 커질 때 표본평균의 분포 */
T.meansn=function(o){var r=R(o.seed||101),reps=o.reps||600,sets=o.ns.map(function(n){var m=[];for(var i=0;i<reps;i++){var s=0;for(var j=0;j<n;j++)s+=samp(o.d,r);m.push(s/n)}return m}),pop=[];for(var i=0;i<4000;i++)pop.push(samp(o.d,r));var mu=mean(pop),sg=sd(pop,0),lo=o.bins[0],hi=o.bins[1],nb=o.bins[2],bw=(hi-lo)/nb;
 return function(b,p){var x=b.begin(),k=Math.min(o.ns.length-1,Math.floor(ease(p/0.95)*o.ns.length)),m=sets[k],n=o.ns[k],cnt=new Array(nb).fill(0);m.forEach(function(v){var q=Math.floor((v-lo)/bw);if(q>=0&&q<nb)cnt[q]++});var ymax=Math.max.apply(null,cnt)*1.2;
  b.frame({x0:lo,x1:hi,y0:0,y1:ymax,t:26});b.axes({xl:o.xl,yl:'빈도'});x.fillStyle=hexA(COL.e,0.7);for(var i=0;i<nb;i++){if(!cnt[i])continue;var a0=b.X(lo+i*bw),yy=b.Y(cnt[i]);x.fillRect(a0+1,yy,b.X(lo+(i+1)*bw)-a0-2,b.T+b.H-yy)}
  var s2=sg/Math.sqrt(n);x.strokeStyle=COL.b;x.lineWidth=2.2;x.setLineDash([6,4]);x.beginPath();for(var z=lo;z<=hi;z+=(hi-lo)/240){var yv=b.Y(Math.min(ymax,PDF.norm(z,{m:mu,s:s2})*reps*bw));z===lo?x.moveTo(b.X(z),yv):x.lineTo(b.X(z),yv)}x.stroke();x.setLineDash([]);
  txt(x,'n = '+n,b.L+6,4,{b:1,c:COL.e,sz:14});txt(x,'점선 = 정규 N(μ, σ²/n)',b.L+b.W,4,{a:'right',c:COL.b,sz:11,b:1});vline(b,mu,COL.k);
  return '표본 크기 n = '+n+' · 표본평균 '+reps+'개 · 그 표준편차 '+fmt(sd(m),3)+' (σ/√n = '+fmt(s2,3)+')'}};
