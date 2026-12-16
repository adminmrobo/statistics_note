/* ===== v2: 개념을 보여 주는 장면형 차트 ===== */
function txt(x,s,X,Y,o){o=o||{};x.save();x.font=(o.b?'bold ':'')+(o.sz||12)+'px "IBM Plex Sans KR",system-ui,sans-serif';x.fillStyle=o.c||COL.k;x.textAlign=o.a||'left';x.textBaseline=o.bl||'top';x.fillText(s,X,Y);x.restore()}
function panel(x,X,Y,W,H,title,col){x.save();x.fillStyle='#fff';x.strokeStyle=col||'#d6dbe7';x.lineWidth=1.5;if(x.roundRect){x.beginPath();x.roundRect(X,Y,W,H,10);x.fill();x.stroke()}else{x.fillRect(X,Y,W,H);x.strokeRect(X,Y,W,H)}x.restore();if(title)txt(x,title,X+8,Y+6,{b:1,c:col||COL.m})}
function lerp(a,b,t){return a+(b-a)*t}
function arrowTo(x,x0,y0,x1,y1,col){x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=1.8;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();var a=Math.atan2(y1-y0,x1-x0);x.beginPath();x.moveTo(x1,y1);x.lineTo(x1-8*Math.cos(a-0.4),y1-8*Math.sin(a-0.4));x.lineTo(x1-8*Math.cos(a+0.4),y1-8*Math.sin(a+0.4));x.closePath();x.fill();x.restore()}
function vcol(v,lo,hi){var t=Math.max(0,Math.min(1,(v-lo)/(hi-lo)));var a=[218,230,252],c=[42,99,201];return 'rgb('+a.map(function(z,i){return Math.round(z+(c[i]-z)*t)}).join(',')+')'}
/* (1) 모집단 → 표본 → 통계량 → 표본분포 */
T.popsample=function(o){var r=R(o.seed||31),cols=o.cols||20,rows=o.rows||12,N=cols*rows,pop=[],i,j;for(i=0;i<N;i++)pop.push(samp(o.d,r));
 var mu=mean(pop),sg=sd(pop,0),reps=o.reps||120,slow=o.slow||4,S=[];for(i=0;i<reps;i++){var idx=[],used={};while(idx.length<o.n){var q=Math.floor(r()*N);if(!used[q]){used[q]=1;idx.push(q)}}var v=idx.map(function(k){return pop[k]});S.push({idx:idx,m:mean(v),v:v})}
 var lo=o.bins[0],hi=o.bins[1],nb=o.bins[2],bw=(hi-lo)/nb,vlo=o.vr?o.vr[0]:Math.min.apply(null,pop),vhi=o.vr?o.vr[1]:Math.max.apply(null,pop);
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,pw=W*0.36,sw=W*0.2,hw=W-pw-sw-24;
  panel(x,4,4,pw,H-8,(o.popLabel||'모집단')+' · '+N+'개',COL.a);panel(x,pw+12,4,sw,H-8,'표본 (n = '+o.n+')',COL.b);panel(x,pw+sw+20,4,hw,H-8,'표본평균들의 분포',COL.e);
  var gx=14,gy=30,cw=(pw-20)/cols,ch=(H-70)/rows,rad=Math.min(cw,ch)*0.38;
  var cur,phase,done;if(p<0.45){var t=p/0.45*slow;cur=Math.min(slow-1,Math.floor(t));phase=t-cur;done=cur}else{var t2=(p-0.45)/0.5;cur=Math.min(reps-1,slow+Math.floor(ease(t2)*(reps-slow)));phase=1;done=cur+1}
  var sel={};S[cur].idx.forEach(function(k){sel[k]=1});
  for(i=0;i<N;i++){var cx=gx+(i%cols+0.5)*cw,cy=gy+(Math.floor(i/cols)+0.5)*ch;x.fillStyle=vcol(pop[i],vlo,vhi);x.beginPath();x.arc(cx,cy,rad,0,7);x.fill();if(sel[i]&&phase<1.01){x.strokeStyle=COL.b;x.lineWidth=2;x.beginPath();x.arc(cx,cy,rad+2.5,0,7);x.stroke()}}
  txt(x,'모평균 μ = '+fmt(mu,o.dg),14,H-34,{b:1,c:COL.a});txt(x,'모표준편차 σ = '+fmt(sg,o.dg),14,H-18,{c:COL.a,sz:11});
  /* 표본 상자 */
  var sx0=pw+20,sy0=32,slot=(H-110)/o.n;S[cur].idx.forEach(function(k,m){var cx=gx+(k%cols+0.5)*cw,cy=gy+(Math.floor(k/cols)+0.5)*ch,tx=sx0+14,ty=sy0+(m+0.5)*Math.min(slot,26),ff=Math.min(1,phase*2);
   var px=lerp(cx,tx,ff),py=lerp(cy,ty,ff);x.fillStyle=vcol(pop[k],vlo,vhi);x.beginPath();x.arc(px,py,Math.max(rad,6),0,7);x.fill();x.strokeStyle=COL.b;x.lineWidth=1.5;x.stroke();if(ff>=1)txt(x,fmt(pop[k],o.dg),tx+12,ty-7,{sz:11})});
  if(phase>0.5){txt(x,'x̄ = '+fmt(S[cur].m,o.dg),sx0+4,H-40,{b:1,c:COL.b,sz:15})}
  /* 표본평균 히스토그램 */
  var B2=new Board(b.cv,H);B2.x=x;B2.w=W;var hx0=pw+sw+20;B2.L=hx0+30;B2.T=34;B2.W=hw-40;B2.H=H-70;B2.x0=lo;B2.x1=hi;
  var cnt=new Array(nb).fill(0),ms=[];for(i=0;i<done+(phase>0.75?1:0)&&i<reps;i++){ms.push(S[i].m);var q2=Math.floor((S[i].m-lo)/bw);if(q2>=0&&q2<nb)cnt[q2]++}
  var my=Math.max(4,Math.max.apply(null,cnt)*1.15);B2.y0=0;B2.y1=my;x.strokeStyle='#9aa0b6';x.beginPath();x.moveTo(B2.L,B2.T+B2.H);x.lineTo(B2.L+B2.W,B2.T+B2.H);x.stroke();
  for(i=0;i<=4;i++){var u=lo+(hi-lo)*i/4;txt(x,fmtAx(u),B2.X(u),B2.T+B2.H+4,{a:'center',c:COL.m,sz:11})}
  x.fillStyle=hexA(COL.e,0.7);for(i=0;i<nb;i++){if(!cnt[i])continue;var a0=B2.X(lo+i*bw),yy=B2.Y(cnt[i]);x.fillRect(a0+1,yy,B2.X(lo+(i+1)*bw)-a0-2,B2.T+B2.H-yy)}
  vline(B2,mu,COL.a,'μ');
  return '표본 '+(cur+1)+'번째: x̄ = <b>'+fmt(S[cur].m,o.dg)+'</b> (모평균 μ = '+fmt(mu,o.dg)+')<br>지금까지 표본평균 '+ms.length+'개 · 그 평균 '+fmt(mean(ms),o.dg)+' · 그 표준편차 '+fmt(sd(ms),o.dg)+' (이론값 σ/√n = '+fmt(sg/Math.sqrt(o.n),o.dg)+')'}};
/* (2) 베이즈 — 사람 1만 명으로 세기 */
T.bayespop=function(o){var N=o.N||10000,cols=o.cols||125,rows=Math.ceil(N/cols),r=R(o.seed||41),sick=Math.round(N*o.prev),tp=Math.round(sick*o.sens),fp=Math.round((N-sick)*(1-o.spec)),ord=[],i;for(i=0;i<N;i++)ord.push(i);for(i=N-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=ord[i];ord[i]=ord[j];ord[j]=t}
 var st=new Array(N).fill(0);for(i=0;i<sick;i++)st[ord[i]]=i<tp?2:1;for(i=sick;i<sick+fp;i++)st[ord[i]]=3; /*0 건강음성 1 병음성 2 병양성 3 건강양성*/
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,gw=W*0.6,cw=(gw-16)/cols,chh=(H-46)/rows;panel(x,4,4,gw,H-8,(o.popLabel||'사람')+' '+N.toLocaleString('ko-KR')+'명',COL.m);
  var ph=p<0.2?0:p<0.4?1:p<0.6?2:3;
  for(i=0;i<N;i++){var s=st[i],c='#dfe3ec';if(ph>=1&&(s===1||s===2))c=COL.b;if(ph>=2&&s===3)c=COL.d;if(ph>=2&&s===2)c='#7a0f0f';if(ph>=3&&s!==2&&s!==3)c='#eef0f5';if(ph>=3&&s===1)c='#f3c2c2';x.fillStyle=c;var cx=10+(i%cols)*cw,cy=30+Math.floor(i/cols)*chh;x.fillRect(cx,cy,Math.max(1,cw-0.6),Math.max(1,chh-0.6))}
  var X0=gw+14,PW=W-X0-6;panel(x,X0,4,PW,H-8,'자연 빈도로 세기',COL.e);var y=32;
  var L=[[ph>=0,'전체',N,COL.k],[ph>=1,'그중 '+(o.sickLabel||'실제 감염'),sick,COL.b],[ph>=2,'감염 중 양성 (민감도 '+Math.round(o.sens*100)+'%)',tp,'#7a0f0f'],[ph>=2,'비감염 중 양성 (위양성 '+fmt((1-o.spec)*100,0)+'%)',fp,COL.d]];
  L.forEach(function(l){if(!l[0])return;txt(x,l[1],X0+10,y,{sz:12,c:COL.m});txt(x,l[2].toLocaleString('ko-KR')+'명',X0+PW-10,y,{a:'right',b:1,c:l[3],sz:13});y+=24});
  if(ph>=3){var post=tp/(tp+fp),bx=X0+12,bw2=PW-24,by=y+14;txt(x,'양성 '+(tp+fp).toLocaleString('ko-KR')+'명만 모으면',bx,by-2,{b:1});by+=20;x.fillStyle='#7a0f0f';x.fillRect(bx,by,bw2*post,26);x.fillStyle=COL.d;x.fillRect(bx+bw2*post,by,bw2*(1-post),26);
   txt(x,'진짜 감염 '+tp,bx+4,by+6,{c:'#fff',b:1,sz:11});txt(x,'오진 '+fp,bx+bw2-4,by+6,{c:'#fff',b:1,sz:11,a:'right'});by+=40;txt(x,'P(감염 | 양성) = '+tp+' ÷ '+(tp+fp)+' = '+fmt(post*100,1)+'%',bx,by,{b:1,c:COL.e,sz:14})}
  var cap=['1단계 — 아직 아무도 모릅니다','2단계 — 실제 감염자(파랑)는 '+sick+'명뿐','3단계 — 검사: 감염자 중 양성(진한 빨강), 비감염자 중 오진 양성(주황)','4단계 — 양성만 모으면 대부분이 오진'];
  return cap[ph]+(ph>=3?'<br>베이즈 정리: P(감염|양성) = P(양성|감염)P(감염) / P(양성) = <b>'+fmt(100*tp/(tp+fp),1)+'%</b>':'')}};
/* (3) 확률변수 — 결과에 숫자를 붙이기 */
T.rvmap=function(o){var Om=o.out,K=Om.length,vals=[],i;Om.forEach(function(q){if(vals.indexOf(q[1])<0)vals.push(q[1])});vals.sort(function(a,c){return a-c});var tot=Om.reduce(function(s,q){return s+(q[2]==null?1/K:q[2])},0);
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,lw=W*0.3,k=Math.min(K,Math.floor(ease(p/0.75)*K+0.0001)),cols=o.cols||Math.ceil(Math.sqrt(K)),rows=Math.ceil(K/cols);panel(x,4,4,lw,H-8,o.omLabel||'표본공간 (일어날 수 있는 결과)',COL.a);
  var tw=(lw-16)/cols,th=Math.min(34,(H-44)/rows),pm={};vals.forEach(function(v){pm[v]=0});
  var nlX0=lw+40,nlX1=W*0.62,nlY=H/2;txt(x,'확률변수 X',nlX0,14,{b:1,c:COL.e});x.strokeStyle=COL.k;x.lineWidth=1.5;x.beginPath();x.moveTo(nlX0,nlY);x.lineTo(nlX1,nlY);x.stroke();
  var vx=function(v){return vals.length===1?(nlX0+nlX1)/2:lerp(nlX0+14,nlX1-14,(v-vals[0])/(vals[vals.length-1]-vals[0]))};vals.forEach(function(v){x.fillStyle=COL.k;x.fillRect(vx(v)-1,nlY-5,2,10);txt(x,String(v),vx(v),nlY+8,{a:'center',b:1})});
  for(i=0;i<K;i++){var q=Om[i],tx=10+(i%cols)*tw,ty=30+Math.floor(i/cols)*th,on=i<k,pr=q[2]==null?1/K:q[2];x.fillStyle=on?'#eef3fd':'#f6f7fb';x.fillRect(tx,ty,tw-3,th-3);x.strokeStyle=i===k-1?COL.b:'#d6dbe7';x.lineWidth=i===k-1?2:1;x.strokeRect(tx,ty,tw-3,th-3);txt(x,q[0],tx+(tw-3)/2,ty+(th-3)/2,{a:'center',bl:'middle',sz:Math.min(12,th*0.42),c:on?COL.k:'#aab'});
   if(on)pm[q[1]]+=pr;if(i===k-1)arrowTo(x,tx+tw-3,ty+th/2,vx(q[1]),nlY-6,COL.b)}
  var bx0=W*0.66,bwd=W-bx0-10;panel(x,bx0-6,4,bwd+12,H-8,'확률분포 P(X = x)',COL.e);var pmax=o.pmax||Math.max.apply(null,vals.map(function(v){var s=0;Om.forEach(function(q){if(q[1]===v)s+=(q[2]==null?1/K:q[2])});return s}))*1.2,bb=(bwd-10)/vals.length;
  vals.forEach(function(v,j){var hgt=(H-80)*pm[v]/pmax/tot,xx=bx0+6+j*bb;x.fillStyle=hexA(COL.e,0.75);x.fillRect(xx+bb*0.15,H-34-hgt,bb*0.7,hgt);txt(x,String(v),xx+bb/2,H-30,{a:'center',sz:11});if(pm[v]>0)txt(x,fmt(pm[v]/tot,3),xx+bb/2,H-48-hgt,{a:'center',sz:10,c:COL.m})});
  var E=0,E2=0;vals.forEach(function(v){E+=v*pm[v]/tot;E2+=v*v*pm[v]/tot});
  if(k>=K){var ex=bx0+6+((E-vals[0])/(vals[vals.length-1]-vals[0]||1))*(bb*(vals.length-1))+bb/2;x.fillStyle=COL.b;x.beginPath();x.moveTo(ex,H-34);x.lineTo(ex-7,H-22);x.lineTo(ex+7,H-22);x.closePath();x.fill();txt(x,'E[X] = '+fmt(E,2),ex,H-18,{a:'center',b:1,c:COL.b,sz:11})}
  return k<K?'결과를 하나씩 숫자로 옮기는 중… '+k+' / '+K:'모든 결과를 옮겼어요 — 기댓값 E[X] = <b>'+fmt(E,3)+'</b> · 분산 Var(X) = <b>'+fmt(E2-E*E,3)+'</b>'+(o.note?'<br>'+o.note:'')}};
/* (4) 공분산 — 편차 곱의 넓이 */
T.covrect=function(o){var r=R(o.seed||51),g=o.gen,X=[],Y=[],i;for(i=0;i<g.n;i++){var z1=G(r),z2=G(r);X.push(g.mx+g.sx*z1);Y.push(g.my+g.sy*(g.rho*z1+Math.sqrt(1-g.rho*g.rho)*z2))}var mx=mean(X),my=mean(Y);
 var xr=o.xr||[Math.min.apply(null,X),Math.max.apply(null,X)],yr=o.yr||[Math.min.apply(null,Y),Math.max.apply(null,Y)];
 return function(b,p){var x=b.begin(),W=b.w,H=b.h;b.frame({x0:xr[0],x1:xr[1],y0:yr[0],y1:yr[1],t:24,r:W*0.3});b.axes({xl:o.xl,yl:o.yl});var k=Math.max(1,Math.floor(ease(p/0.85)*g.n)),pos=0,neg=0;
  x.strokeStyle=COL.m;x.setLineDash([4,4]);x.beginPath();x.moveTo(b.X(mx),b.T);x.lineTo(b.X(mx),b.T+b.H);x.moveTo(b.L,b.Y(my));x.lineTo(b.L+b.W,b.Y(my));x.stroke();x.setLineDash([]);txt(x,'x̄',b.X(mx)+3,b.T,{c:COL.m});txt(x,'ȳ',b.L+b.W-10,b.Y(my)-16,{c:COL.m});
  for(i=0;i<k;i++){var d=(X[i]-mx)*(Y[i]-my);if(d>0)pos+=d;else neg+=d;var last=i===k-1;x.fillStyle=d>0?'rgba(42,99,201,'+(last?0.35:0.08)+')':'rgba(201,58,58,'+(last?0.35:0.08)+')';x.fillRect(Math.min(b.X(mx),b.X(X[i])),Math.min(b.Y(my),b.Y(Y[i])),Math.abs(b.X(X[i])-b.X(mx)),Math.abs(b.Y(Y[i])-b.Y(my)));
   x.fillStyle=d>0?COL.a:COL.b;x.beginPath();x.arc(b.X(X[i]),b.Y(Y[i]),last?5:3.2,0,7);x.fill()}
  var P0=b.L+b.W+20,PW=W-P0-6;panel(x,P0,4,PW,H-8,'편차 곱의 합',COL.e);var mxv=Math.max(pos,-neg,1),bh=H-110;
  x.fillStyle=hexA(COL.a,0.8);x.fillRect(P0+PW*0.18,40+bh*(1-pos/mxv)*0.5,PW*0.25,bh*pos/mxv*0.5);x.fillStyle=hexA(COL.b,0.8);x.fillRect(P0+PW*0.57,40+bh*0.5,PW*0.25,bh*(-neg)/mxv*0.5);x.strokeStyle=COL.k;x.beginPath();x.moveTo(P0+10,40+bh*0.5);x.lineTo(P0+PW-10,40+bh*0.5);x.stroke();
  txt(x,'+ 합',P0+PW*0.3,H-62,{a:'center',c:COL.a,b:1});txt(x,'− 합',P0+PW*0.7,H-62,{a:'center',c:COL.b,b:1});var cv2=(pos+neg)/k;txt(x,'공분산 = '+fmt(cv2,1),P0+PW/2,H-40,{a:'center',b:1,c:COL.e,sz:13});
  var xs=X.slice(0,k),ys=Y.slice(0,k);return '점 '+k+'개 · 파란 넓이(같은 방향) 합 '+fmt(pos,0)+' · 빨간 넓이(반대 방향) 합 '+fmt(neg,0)+'<br>공분산 = 합 ÷ n = <b>'+fmt(cv2,2)+'</b> · 상관계수 r = 공분산 ÷ (σx·σy) = <b>'+fmt(corr(xs,ys),2)+'</b>'}};
/* (5) 1종·2종 오류와 검정력 */
T.errors=function(o){var F=o.frames;return function(b,p){var x=b.begin(),n=F.length,pos=ease(p/0.9)*(n-1),i=Math.min(Math.max(n-2,0),Math.floor(pos)),f=n>1?pos-i:0,c=n>1?lerp(F[i].c,F[i+1].c,f):F[0].c,d=n>1?lerp(F[i].d,F[i+1].d,f):F[0].d;
  b.frame({x0:-4,x1:Math.max(6,d+4),y0:0,y1:0.48,t:26});b.axes({yf:function(v){return v.toFixed(1)},xl:o.xl||'검정통계량'});var st=(b.x1-b.x0)/400,a=0,be=0;
  for(var z=b.x0;z<b.x1;z+=st){var p0=PDF.norm(z,{m:0,s:1}),p1=PDF.norm(z,{m:d,s:1});if(z>=c){a+=p0*st;x.fillStyle='rgba(201,58,58,.45)';x.fillRect(b.X(z),b.Y(p0),b.X(z+st)-b.X(z)+0.5,b.T+b.H-b.Y(p0));x.fillStyle='rgba(17,138,90,.18)';x.fillRect(b.X(z),b.Y(p1),b.X(z+st)-b.X(z)+0.5,b.T+b.H-b.Y(p1))}else{be+=p1*st;x.fillStyle='rgba(168,111,0,.35)';x.fillRect(b.X(z),b.Y(p1),b.X(z+st)-b.X(z)+0.5,b.T+b.H-b.Y(p1))}}
  [[0,COL.a,'H₀가 참일 때 (효과 없음)'],[d,COL.c,'H₁이 참일 때 (효과 있음)']].forEach(function(q,qi){x.strokeStyle=q[1];x.lineWidth=2.4;x.beginPath();for(var z=b.x0;z<=b.x1;z+=st){var yy=b.Y(PDF.norm(z,{m:q[0],s:1}));z===b.x0?x.moveTo(b.X(z),yy):x.lineTo(b.X(z),yy)}x.stroke();txt(x,q[2],b.X(q[0]),b.Y(0.41)-qi*14,{a:'center',c:q[1],b:1,sz:11})});
  vline(b,c,COL.k,'기준 '+fmt(c,2));var lab=(o.labels||[])[Math.round(pos)]||'';if(lab)txt(x,lab,b.L+6,4,{b:1,c:COL.e,sz:13});
  return '<span style="color:#c93a3a">■</span> α(1종 오류) = <b>'+fmt(a,3)+'</b> · <span style="color:#a86f00">■</span> β(2종 오류) = <b>'+fmt(be,3)+'</b> · <span style="color:#118a5a">■</span> 검정력 1 − β = <b>'+fmt(1-be,3)+'</b>'}};
/* (6) 여러 번 검정하면 — 거짓 경보 */
T.multitest=function(o){var r=R(o.seed||61),k=o.k||20,R2=o.rows||30,al=o.alpha||0.05,M=[],i,j;for(i=0;i<R2;i++){var row=[];for(j=0;j<k;j++)row.push(r()<al);M.push(row)}
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,gw=W*0.62,cw=(gw-20)/k,ch=(H-50)/R2,done=Math.floor(ease(p/0.9)*R2*k),flag=0,rows=0;panel(x,4,4,gw,H-8,'연구 '+R2+'번 × 검정 '+k+'개 (모두 효과 없음)',COL.m);
  for(i=0;i<R2;i++){var any=false;for(j=0;j<k;j++){var id=i*k+j;if(id>=done)continue;var hit=M[i][j];if(hit)any=true;x.fillStyle=hit?COL.b:'#dfe3ec';x.fillRect(12+j*cw,30+i*ch,cw-1.5,ch-1.5)}if(done>=(i+1)*k){rows++;if(any){flag++;x.fillStyle=COL.b;txt(x,'!',12+k*cw+2,30+i*ch-1,{b:1,c:COL.b,sz:Math.min(13,ch)})}}}
  var X0=gw+14,PW=W-X0-6;panel(x,X0,4,PW,H-8,'적어도 한 번 "유의"',COL.b);var rate=rows?flag/rows:0,th=1-Math.pow(1-al,k);
  var by=H-30,bh=H-90;x.fillStyle=hexA(COL.b,0.75);x.fillRect(X0+PW*0.25,by-bh*rate,PW*0.2,bh*rate);x.fillStyle=hexA(COL.m,0.5);x.fillRect(X0+PW*0.55,by-bh*th,PW*0.2,bh*th);txt(x,'실험',X0+PW*0.35,by+4,{a:'center',sz:11});txt(x,'이론',X0+PW*0.65,by+4,{a:'center',sz:11});
  txt(x,fmt(rate*100,0)+'%',X0+PW*0.35,by-bh*rate-16,{a:'center',b:1,c:COL.b});txt(x,fmt(th*100,0)+'%',X0+PW*0.65,by-bh*th-16,{a:'center',b:1,c:COL.m});
  return '빨간 사각형 = 우연히 p < '+al+'이 나온 검정 · 연구 '+rows+'번 중 '+flag+'번에서 적어도 하나가 "유의" (<b>'+fmt(rate*100,1)+'%</b>, 이론값 1 − 0.95^'+k+' = '+fmt(th*100,1)+'%)'}};
