/* ===== 실생활 애니메이션 차트 엔진 (LifeAnim v1) — 외부 라이브러리 없음 ===== */
(function(){
'use strict';
var COL={a:'#2a63c9',b:'#c93a3a',c:'#118a5a',d:'#a86f00',e:'#7445cf',f:'#c8407f',g:'#0f8494',k:'#1f2233',m:'#5f6479',grid:'#e6e9f1',soft:'rgba(42,99,201,.18)'};
var PAL=[COL.a,COL.b,COL.c,COL.d,COL.e,COL.f,COL.g];
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function R(seed){var a=seed|0;return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function G(r){var u=0;while(!u)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())}
function samp(s,r){var v;switch(s.t){
 case 'norm':v=s.m+s.s*G(r);break;
 case 'lognorm':v=Math.exp(s.m+s.s*G(r));if(s.scale)v*=s.scale;break;
 case 'exp':v=-s.m*Math.log(1-r());break;
 case 'unif':v=s.a+(s.b-s.a)*r();break;
 case 'mix':v=r()<s.p?samp(s.a,r):samp(s.b,r);break;
 case 'pois':{var L=Math.exp(-s.l),k=0,p=1;do{k++;p*=r();}while(p>L);v=k-1;break;}
 case 'binom':{v=0;for(var i=0;i<s.n;i++)if(r()<s.p)v++;break;}
 case 'bern':v=r()<s.p?1:0;break;
 case 'gamma':{var k2=s.k,sum=0;for(var j=0;j<k2;j++)sum+=-Math.log(1-r());v=sum*s.th;break;}
 case 'list':v=s.v[Math.floor(r()*s.v.length)];break;
 case 'neg':v=s.c-samp(s.of,r);break;
 case 'chisq':{v=0;for(var c2=0;c2<s.k;c2++){var zz=G(r);v+=zz*zz}break;}
 case 'tdist':{var ch=0;for(var c3=0;c3<s.k;c3++){var z3=G(r);ch+=z3*z3}v=G(r)/Math.sqrt(ch/s.k);break;}
 case 'fdist':{var a1=0,a2=0,i1;for(i1=0;i1<s.d1;i1++){var y1=G(r);a1+=y1*y1}for(i1=0;i1<s.d2;i1++){var y2=G(r);a2+=y2*y2}v=(a1/s.d1)/(a2/s.d2);break;}
 case 'cauchy':v=s.x0+s.g*Math.tan(Math.PI*(r()-0.5));break;
 case 'sum':{v=0;s.of.forEach(function(q){v+=samp(q,r)});break;}
 case 'min':{v=Infinity;s.of.forEach(function(q){v=Math.min(v,samp(q,r))});break;}
 case 'mean':{v=0;for(var mi=0;mi<s.n;mi++)v+=samp(s.of,r);v/=s.n;break;}
 default:v=0}
 if(s.add)v+=s.add; if(s.mul)v*=s.mul;
 if(s.min!=null&&v<s.min)v=s.min; if(s.max!=null&&v>s.max)v=s.max; if(s.round!=null){var q=Math.pow(10,s.round);v=Math.round(v*q)/q;}
 return v;}
function mean(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i];return a.length?s/a.length:0}
function sd(a,dd){var m=mean(a),s=0;for(var i=0;i<a.length;i++)s+=(a[i]-m)*(a[i]-m);return a.length>1?Math.sqrt(s/(a.length-(dd==null?1:dd))):0}
function quant(a,q){if(!a.length)return 0;var b=a.slice().sort(function(x,y){return x-y}),h=(b.length-1)*q,l=Math.floor(h);return b[l]+(b[Math.min(l+1,b.length-1)]-b[l])*(h-l)}
function corr(x,y){var mx=mean(x),my=mean(y),sxy=0,sxx=0,syy=0;for(var i=0;i<x.length;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)*(x[i]-mx);syy+=(y[i]-my)*(y[i]-my)}return sxx&&syy?sxy/Math.sqrt(sxx*syy):0}
/* 특수함수: 감마·베타 */
function lg(x){var c=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
 if(x<0.5)return Math.log(Math.PI/Math.sin(Math.PI*x))-lg(1-x);x-=1;var a=c[0],t=x+7.5;for(var i=1;i<9;i++)a+=c[i]/(x+i);return 0.5*Math.log(2*Math.PI)+(x+0.5)*Math.log(t)-t+Math.log(a)}
function bcf(a,b,x){var qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<1e-30)d=1e-30;d=1/d;var h=d;
 for(var m=1;m<200;m++){var m2=2*m,aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;h*=d*c;
 aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;var del=d*c;h*=del;if(Math.abs(del-1)<3e-12)break}return h}
function ibeta(x,a,b){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*bcf(a,b,x)/a:1-bt*bcf(b,a,1-x)/b}
function gincP(a,x){if(x<=0)return 0;if(x<a+1){var ap=a,s=1/a,d=s;for(var n=0;n<300;n++){ap++;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-12)break}return s*Math.exp(-x+a*Math.log(x)-lg(a))}
 var b=x+1-a,c=1e30,dd=1/b,h=dd;for(var i=1;i<300;i++){var an=-i*(i-a);b+=2;dd=an*dd+b;if(Math.abs(dd)<1e-30)dd=1e-30;c=b+an/c;if(Math.abs(c)<1e-30)c=1e-30;dd=1/dd;var del=dd*c;h*=del;if(Math.abs(del-1)<1e-12)break}return 1-Math.exp(-x+a*Math.log(x)-lg(a))*h}
function erf(x){var s=x<0?-1:1;x=Math.abs(x);var t=1/(1+0.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))}
function Phi(z){return 0.5*(1+erf(z/Math.SQRT2))}
function tcdf(t,v){var x=v/(v+t*t),p=0.5*ibeta(x,v/2,0.5);return t>0?1-p:p}
function fcdf(f,a,b){return f<=0?0:ibeta(a*f/(a*f+b),a/2,b/2)}
function chicdf(x,k){return gincP(k/2,x/2)}
function tq(p,v){var lo=-80,hi=80;for(var i=0;i<90;i++){var m=(lo+hi)/2;if(tcdf(m,v)<p)lo=m;else hi=m}return (lo+hi)/2}
function zq(p){var lo=-10,hi=10;for(var i=0;i<80;i++){var m=(lo+hi)/2;if(Phi(m)<p)lo=m;else hi=m}return (lo+hi)/2}
function lchoose(n,k){return lg(n+1)-lg(k+1)-lg(n-k+1)}
var PDF={
 norm:function(x,q){return Math.exp(-0.5*Math.pow((x-q.m)/q.s,2))/(q.s*Math.sqrt(2*Math.PI))},
 t:function(x,q){var v=q.df;return Math.exp(lg((v+1)/2)-lg(v/2)-0.5*Math.log(v*Math.PI)-(v+1)/2*Math.log(1+x*x/v))},
 chi:function(x,q){if(x<=0)return 0;var k=q.df;return Math.exp((k/2-1)*Math.log(x)-x/2-(k/2)*Math.log(2)-lg(k/2))},
 f:function(x,q){if(x<=0)return 0;var a=q.d1,b=q.d2;return Math.exp(lg((a+b)/2)-lg(a/2)-lg(b/2)+(a/2)*Math.log(a/b)+(a/2-1)*Math.log(x)-((a+b)/2)*Math.log(1+a*x/b))},
 expo:function(x,q){return x<0?0:Math.exp(-x/q.m)/q.m},
 unif:function(x,q){return x>=q.a&&x<=q.b?1/(q.b-q.a):0},
 binom:function(k,q){var n=Math.round(q.n);return k<0||k>n?0:Math.exp(lchoose(n,k)+k*Math.log(q.p)+(n-k)*Math.log(1-q.p))},
 pois:function(k,q){return k<0?0:Math.exp(k*Math.log(q.l)-q.l-lg(k+1))},
 geom:function(k,q){return k<1?0:Math.pow(1-q.p,k-1)*q.p},
 dunif:function(k,q){return k>=q.a&&k<=q.b?1/(q.b-q.a+1):0},
 negbin:function(k,q){var rr=Math.round(q.r);return k<0?0:Math.exp(lchoose(k+rr-1,k)+rr*Math.log(q.p)+k*Math.log(1-q.p))},
 hyper:function(k,q){var N=q.N,K=q.K,n=Math.round(q.n);if(k<Math.max(0,n-(N-K))||k>Math.min(n,K))return 0;return Math.exp(lchoose(K,k)+lchoose(N-K,n-k)-lchoose(N,n))},
 lognorm:function(x,q){return x<=0?0:Math.exp(-Math.pow(Math.log(x)-(q.m||0),2)/(2*q.s*q.s))/(x*q.s*Math.sqrt(2*Math.PI))},
 gam:function(x,q){return x<=0?0:Math.exp(q.r*Math.log(q.l)+(q.r-1)*Math.log(x)-q.l*x-lg(q.r))},
 beta:function(x,q){return x<=0||x>=1?0:Math.exp((q.a-1)*Math.log(x)+(q.b-1)*Math.log(1-x)+lg(q.a+q.b)-lg(q.a)-lg(q.b))},
 cauchy:function(x,q){return 1/(Math.PI*q.g*(1+Math.pow((x-(q.x0||0))/q.g,2)))},
 weibull:function(x,q){var l=q.l||1;return x<=0?0:q.k/l*Math.pow(x/l,q.k-1)*Math.exp(-Math.pow(x/l,q.k))},
 laplace:function(x,q){return Math.exp(-Math.abs(x-(q.m||0))/q.b)/(2*q.b)},
 expr:function(x,q){return x<0?0:q.l*Math.exp(-q.l*x)}
};
var DISC={binom:1,pois:1,geom:1,dunif:1,negbin:1,hyper:1};
function fmt(v,d){if(v==null||isNaN(v))return '–';d=d==null?2:d;var s=Math.abs(v)>=1000?Math.round(v).toLocaleString('ko-KR'):v.toFixed(d);return s}
function ease(x){return x<0?0:x>1?1:x}
/* ---- 그림판 ---- */
function Board(cv,h){this.cv=cv;this.h=h;}
Board.prototype.begin=function(){var c=this.cv,d=window.devicePixelRatio||1,w=c.clientWidth||600;
 if(c.width!==Math.round(w*d)||c.height!==Math.round(this.h*d)){c.width=Math.round(w*d);c.height=Math.round(this.h*d);c.style.height=this.h+'px'}
 var x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,this.h);var gg=x.createLinearGradient(0,0,0,this.h);gg.addColorStop(0,'#ffffff');gg.addColorStop(1,'#f6f8fd');x.fillStyle=gg;x.fillRect(0,0,w,this.h);this.w=w;this.x=x;x.font='12px "IBM Plex Sans KR",system-ui,sans-serif';return x};
Board.prototype.frame=function(o){var L=o.l||52,Rr=o.r||16,T=o.t||16,B=o.b||34;this.L=L;this.T=T;this.W=this.w-L-Rr;this.H=(o.h||this.h)-T-B;this.x0=o.x0;this.x1=o.x1;this.y0=o.y0;this.y1=o.y1;return this};
Board.prototype.X=function(v){return this.L+(v-this.x0)/(this.x1-this.x0)*this.W};
Board.prototype.Y=function(v){return this.T+this.H-(v-this.y0)/(this.y1-this.y0)*this.H};
Board.prototype.axes=function(o){var x=this.x,i;o=o||{};x.strokeStyle=COL.grid;x.lineWidth=1;x.fillStyle=COL.m;x.textAlign='right';x.textBaseline='middle';
 var ny=o.ny||4;for(i=0;i<=ny;i++){var v=this.y0+(this.y1-this.y0)*i/ny,yy=this.Y(v);x.beginPath();x.moveTo(this.L,yy);x.lineTo(this.L+this.W,yy);x.stroke();if(!o.noy)x.fillText((o.yf||fmtAx)(v),this.L-6,yy)}
 x.textAlign='center';x.textBaseline='top';if(!o.nox){var nx=o.nx||5;for(i=0;i<=nx;i++){var u=this.x0+(this.x1-this.x0)*i/nx;x.fillText((o.xf||fmtAx)(u),this.X(u),this.T+this.H+5)}}
 if(o.xl){x.fillStyle=COL.m;x.textAlign='right';x.fillText(o.xl,this.L+this.W,this.T+this.H+19)}
 if(o.yl){x.save();x.textAlign='left';x.textBaseline='top';x.fillText(o.yl,this.L+4,this.T-2);x.restore()}
 x.strokeStyle='#9aa0b6';x.beginPath();x.moveTo(this.L,this.T+this.H);x.lineTo(this.L+this.W,this.T+this.H);x.stroke()};
function fmtAx(v){var a=Math.abs(v);if(a>=10000)return Math.round(v/1000).toLocaleString('ko-KR')+'k';if(a>=100)return Math.round(v)+'';if(a>=10)return v.toFixed(0);if(a>=1)return v.toFixed(1);return v.toFixed(2)}
function vline(b,v,col,lab,row){var x=b.x,xx=b.X(v);if(xx<b.L-1||xx>b.L+b.W+1)return;x.strokeStyle=col;x.lineWidth=2;x.setLineDash([5,4]);x.beginPath();x.moveTo(xx,b.T);x.lineTo(xx,b.T+b.H);x.stroke();x.setLineDash([]);
 if(lab){x.fillStyle=col;x.font='bold 12px "IBM Plex Sans KR",system-ui,sans-serif';x.textAlign=xx>b.L+b.W*0.75?'right':'left';x.textBaseline='top';x.fillText(lab,xx+(x.textAlign==='right'?-4:4),b.T+2+(row||0)*15);x.font='12px "IBM Plex Sans KR",system-ui,sans-serif'}}
function hline(b,v,col,lab){var x=b.x,yy=b.Y(v);x.strokeStyle=col;x.lineWidth=1.5;x.setLineDash([5,4]);x.beginPath();x.moveTo(b.L,yy);x.lineTo(b.L+b.W,yy);x.stroke();x.setLineDash([]);if(lab){x.fillStyle=col;x.textAlign='left';x.textBaseline='bottom';x.fillText(lab,b.L+4,yy-2)}}
function legend(b,items){var x=b.x,xx=b.L+b.W;x.textAlign='right';x.textBaseline='top';for(var i=items.length-1;i>=0;i--){var w=x.measureText(items[i][0]).width;x.fillStyle=COL.k;x.fillText(items[i][0],xx,b.T-14<2?2:b.T-14);x.fillStyle=items[i][1];x.fillRect(xx-w-14,(b.T-14<2?2:b.T-14)+2,10,10);xx-=w+24}}
function hexA(c,a){var n=parseInt(c.slice(1),16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
/* ---- 차트 종류 ---- */
var T={};
/* 1) 히스토그램이 쌓이며 평균·중앙값이 움직임 */
T.hist=function(o){var r=R(o.seed||7),S=(o.series||[{d:o.d,n:o.n,label:o.label}]).map(function(s,i){var v=[];for(var k=0;k<s.n;k++)v.push(samp(s.d,r));(s.ev||[]).forEach(function(e){e.v.forEach(function(z){v.push({at:e.at,v:z})})});return {v:v,label:s.label,col:s.col||PAL[i]}});
 var lo=o.bins[0],hi=o.bins[1],nb=o.bins[2],bw=(hi-lo)/nb;
 return function(b,p){b.begin();var vis=S.map(function(s){var out=[],nn=s.v.filter(function(z){return typeof z==='number'}).length,k=Math.floor(ease(p/0.85)*nn),c=0;
   s.v.forEach(function(z){if(typeof z==='number'){if(c<k)out.push(z);c++}else if(p>=z.at)out.push(z.v)});return out});
  var cnt=vis.map(function(v){var c=new Array(nb).fill(0);v.forEach(function(z){var i=Math.floor((z-lo)/bw);if(i<0)i=0;if(i>=nb)i=nb-1;c[i]++});return c});
  var ymax=o.ymax||Math.max(5,Math.max.apply(null,cnt.map(function(c){return Math.max.apply(null,c)}))*1.15);
  b.frame({x0:lo,x1:hi,y0:0,y1:ymax,t:24});b.axes({xl:o.xl,yl:'빈도',xf:o.xf});
  cnt.forEach(function(c,si){b.x.fillStyle=hexA(S[si].col,S.length>1?0.45:0.7);for(var i=0;i<nb;i++){if(!c[i])continue;var x0=b.X(lo+i*bw),x1=b.X(lo+(i+1)*bw),y=b.Y(c[i]);b.x.fillRect(x0+1,y,x1-x0-2,b.T+b.H-y)}});
  if(o.pdf&&vis[0].length){var pq=o.pdf,nn=vis[0].length;b.x.strokeStyle=COL.d;b.x.lineWidth=2.4;b.x.beginPath();for(var zx=lo;zx<=hi;zx+=(hi-lo)/240){var yy=b.Y(Math.min(ymax,PDF[pq.kind](zx,pq)*nn*bw));zx===lo?b.x.moveTo(b.X(zx),yy):b.x.lineTo(b.X(zx),yy)}b.x.stroke();b.x.fillStyle=COL.d;b.x.font='bold 12px "IBM Plex Sans KR",system-ui,sans-serif';b.x.textAlign='right';b.x.textBaseline='top';b.x.fillText(pq.label||'이론 분포',b.L+b.W,b.T+2);b.x.font='12px "IBM Plex Sans KR",system-ui,sans-serif'}
  if(o.obs&&vis[0].length){var ob=o.obs,vv=vis[0],ext=vv.filter(function(z){return ob.side==='two'?Math.abs(z-(ob.c||0))>=Math.abs(ob.v-(ob.c||0)):ob.side==='left'?z<=ob.v:z>=ob.v}).length;
   cnt[0].forEach(function(c,ci){var mid=lo+(ci+0.5)*bw,inx=ob.side==='two'?Math.abs(mid-(ob.c||0))>=Math.abs(ob.v-(ob.c||0)):ob.side==='left'?mid<=ob.v:mid>=ob.v;if(inx&&c){var x0=b.X(lo+ci*bw),y=b.Y(c);b.x.fillStyle=hexA(COL.b,0.75);b.x.fillRect(x0+1,y,b.X(lo+(ci+1)*bw)-x0-2,b.T+b.H-y)}});
   vline(b,ob.v,COL.b,(ob.label||'관측값')+' '+fmt(ob.v,2),2);if(ob.side==='two')vline(b,2*(ob.c||0)-ob.v,COL.b);
   return 'n = '+vv.length+' · 관측값 이상으로 극단적인 경우 '+ext+'번 → 모의실험 p값 ≈ <b>'+fmt(ext/vv.length,3)+'</b>'+(ob.note?'<br>'+ob.note:'')}
  var rd=[],row=0;vis.forEach(function(v,si){if(!v.length)return;var m=mean(v),md=quant(v,0.5),tag=S.length>1?S[si].label+' ':'';
   if(o.marks!==false){if(!o.marks||o.marks.indexOf('mean')>=0)vline(b,m,S.length>1?S[si].col:COL.b,tag+'평균 '+fmt(m,o.dg),row++);if(!o.marks||o.marks.indexOf('median')>=0)vline(b,md,S.length>1?S[si].col:COL.c,tag+'중앙값 '+fmt(md,o.dg),row++)}
   rd.push((tag||'')+'n = '+v.length+' · 평균 '+fmt(m,o.dg)+' · 중앙값 '+fmt(md,o.dg)+' · 표준편차 '+fmt(sd(v),o.dg)+(o.cv?' · 변동계수 '+fmt(sd(v)/m,2):''))});
  if(S.length>1)legend(b,S.map(function(s){return [s.label,s.col]}));
  return rd.join('<br>')}};
/* 2) 표본평균의 분포 (중심극한정리) */
T.means=function(o){var r=R(o.seed||11),pop=[],i,j;for(i=0;i<3000;i++)pop.push(samp(o.d,r));var reps=o.reps||400,ms=[],last=[];for(i=0;i<reps;i++){var s=[];for(j=0;j<o.n;j++)s.push(samp(o.d,r));ms.push(mean(s));if(i===reps-1)last=s}
 var lo=o.bins[0],hi=o.bins[1],nb=o.bins[2],bw=(hi-lo)/nb,mu=mean(pop),sg=sd(pop,0);
 return function(b,p){b.begin();var k=Math.max(1,Math.floor(ease(p/0.9)*reps)),h=b.h,top=Math.round(h*0.38);
  var cp=new Array(nb).fill(0);pop.forEach(function(z){var q=Math.floor((z-lo)/bw);if(q>=0&&q<nb)cp[q]++});var mx=Math.max.apply(null,cp);
  b.frame({x0:lo,x1:hi,y0:0,y1:mx*1.1,t:18,h:top,b:6});b.x.fillStyle=COL.m;b.x.textAlign='left';b.x.textBaseline='top';b.x.fillText(o.popLabel||'모집단 분포',b.L+4,2);
  b.x.fillStyle='rgba(95,100,121,.28)';for(i=0;i<nb;i++){if(!cp[i])continue;var x0=b.X(lo+i*bw),x1=b.X(lo+(i+1)*bw),y=b.Y(cp[i]);b.x.fillRect(x0+1,y,x1-x0-2,b.T+b.H-y)}
  var cm=new Array(nb).fill(0);for(i=0;i<k;i++){var q2=Math.floor((ms[i]-lo)/bw);if(q2>=0&&q2<nb)cm[q2]++}var my=Math.max(4,Math.max.apply(null,cm)*1.15);
  var B2=new Board(b.cv,h);B2.x=b.x;B2.w=b.w;B2.frame({x0:lo,x1:hi,y0:0,y1:my,t:top+20});B2.axes({xl:o.xl,ny:3});B2.x.fillStyle=COL.k;B2.x.textAlign='left';B2.x.textBaseline='top';B2.x.fillText('표본평균(n = '+o.n+')의 분포 — '+k+'번 뽑음',B2.L+4,top+2);
  B2.x.fillStyle=hexA(COL.a,0.75);for(i=0;i<nb;i++){if(!cm[i])continue;var a0=B2.X(lo+i*bw),a1=B2.X(lo+(i+1)*bw),yy=B2.Y(cm[i]);B2.x.fillRect(a0+1,yy,a1-a0-2,B2.T+B2.H-yy)}
  var sub=ms.slice(0,k);vline(B2,mu,COL.b,'모평균 '+fmt(mu,o.dg));
  return '모평균 '+fmt(mu,o.dg)+' · 모표준편차 '+fmt(sg,o.dg)+'<br>표본평균들의 평균 '+fmt(mean(sub),o.dg)+' · 표본평균들의 표준편차 '+fmt(sd(sub),o.dg)+' (이론값 σ/√n = '+fmt(sg/Math.sqrt(o.n),o.dg)+')'}};
/* 3) 신뢰구간 100개 */
T.ci=function(o){var r=R(o.seed||5),reps=o.reps||60,rows=[],i,j,conf=o.conf||0.95;
 for(i=0;i<reps;i++){var s=[];for(j=0;j<o.n;j++)s.push(samp(o.d,r));var m=mean(s),se=(o.sigma?o.sigma:sd(s))/Math.sqrt(o.n),crit=o.crit||(o.method==='t'?tq(1-(1-conf)/2,o.n-1):zq(1-(1-conf)/2));rows.push([m-crit*se,m+crit*se,m])}
 return function(b,p){b.begin();var k=Math.max(1,Math.floor(ease(p/0.92)*reps));b.frame({x0:o.range[0],x1:o.range[1],y0:0,y1:reps,t:22,l:30});b.axes({noy:true,ny:1,xl:o.xl});
  var hit=0;for(i=0;i<k;i++){var q=rows[i],ok=q[0]<=o.mu&&o.mu<=q[1];if(ok)hit++;var yy=b.Y(reps-i-0.5);b.x.strokeStyle=ok?COL.c:COL.b;b.x.lineWidth=ok?1.6:2.4;b.x.beginPath();b.x.moveTo(b.X(q[0]),yy);b.x.lineTo(b.X(q[1]),yy);b.x.stroke();b.x.fillStyle=b.x.strokeStyle;b.x.fillRect(b.X(q[2])-1.5,yy-1.5,3,3)}
  vline(b,o.mu,COL.k,(o.muLabel||'참값')+' '+fmt(o.mu,o.dg));
  return '구간 '+k+'개 중 참값을 품은 구간 '+hit+'개 (<b>'+fmt(100*hit/k,1)+'%</b>) · 목표 신뢰수준 '+Math.round(conf*100)+'% · '+(o.method==='t'?'t':'z')+' 임계값 사용'}};
/* 4) 막대(프레임 사이를 부드럽게) */
T.bars=function(o){var F=o.frames,L=o.labels||[];return function(b,p){b.begin();var n=F.length,pos=ease(p/0.9)*(n-1),i=Math.min(n-2,Math.floor(pos)),f=n>1?pos-i:0;if(n===1){i=0;f=0}
  var cur=F[i].map(function(v,j){return n>1?v+(F[i+1][j]-v)*f:v*ease(p/0.6)}),ymax=o.ymax||Math.max.apply(null,F.map(function(a){return Math.max.apply(null,a)}))*1.15;
  b.frame({x0:0,x1:o.cats.length,y0:o.ymin||0,y1:ymax,t:24,b:40});b.axes({nox:true,yf:o.yf,yl:o.unit});
  var bw=b.W/o.cats.length;cur.forEach(function(v,j){var x0=b.L+j*bw+bw*0.15,w=bw*0.7,y=b.Y(Math.max(v,b.y0)),c=(o.colors&&o.colors[j])||(o.hi===j?COL.b:COL.a);b.x.fillStyle=c;b.x.fillRect(x0,y,w,b.T+b.H-y);
   b.x.fillStyle=COL.k;b.x.textAlign='center';b.x.textBaseline='bottom';b.x.fillText((o.vf?o.vf(v):fmt(v,o.dg==null?0:o.dg))+(o.suf||''),x0+w/2,y-2);b.x.textBaseline='top';b.x.fillStyle=COL.m;b.x.fillText(o.cats[j],x0+w/2,b.T+b.H+6)});
  var lab=L[Math.round(pos)]||'';if(lab){b.x.fillStyle=COL.e;b.x.font='bold 13px "IBM Plex Sans KR",system-ui,sans-serif';b.x.textAlign='left';b.x.textBaseline='top';b.x.fillText(lab,b.L+6,4)}
  var vals=o.cats.map(function(c,j){return c+' '+(o.vf?o.vf(cur[j]):fmt(cur[j],o.dg==null?0:o.dg))+(o.suf||'')}).join(' · ');return (lab?'지금 장면: <b>'+lab+'</b><br>':'')+vals}};
/* 5) 선 그래프가 그려짐 */
T.line=function(o){var S=o.series;if(o.gen){var r=R(o.seed||3);S=o.gen.map(function(g){var v=[],y=g.start;for(var i=0;i<g.n;i++){y=g.kind==='rw'?y*(1+g.mu+g.sd*G(r)):g.base+g.amp*Math.sin(i/g.per*2*Math.PI)+g.sd*G(r)+(g.trend||0)*i;v.push(y)}return {name:g.name,data:v,col:g.col}})}
 var n=Math.max.apply(null,S.map(function(s){return s.data.length})),all=[].concat.apply([],S.map(function(s){return s.data})),ymin=o.ymin!=null?o.ymin:Math.min.apply(null,all),ymax=o.ymax!=null?o.ymax:Math.max.apply(null,all),pad=(ymax-ymin)*0.08;
 return function(b,p){b.begin();var k=Math.max(2,Math.floor(ease(p/0.92)*n));b.frame({x0:0,x1:n-1,y0:ymin-pad,y1:ymax+pad,t:24});b.axes({xf:o.xlab?function(v){return o.xlab[Math.round(v)]||''}:function(v){return Math.round(v)+(o.xu||'')},xl:o.xl,yl:o.yl,yf:o.yf});
  (o.hl||[]).forEach(function(h){hline(b,h.v,h.col||COL.m,h.t)});
  S.forEach(function(s,si){b.x.strokeStyle=s.col||PAL[si];b.x.lineWidth=2;b.x.beginPath();for(var i=0;i<Math.min(k,s.data.length);i++){var xx=b.X(i),yy=b.Y(s.data[i]);i?b.x.lineTo(xx,yy):b.x.moveTo(xx,yy)}b.x.stroke();var li=Math.min(k,s.data.length)-1;b.x.fillStyle=s.col||PAL[si];b.x.beginPath();b.x.arc(b.X(li),b.Y(s.data[li]),3.5,0,7);b.x.fill()});
  if(S.length>1||S[0].name)legend(b,S.map(function(s,si){return [s.name||'',s.col||PAL[si]]}));
  var msg='';(o.marks||[]).forEach(function(m){if(k-1>=m.i){var xx=b.X(m.i);b.x.fillStyle=COL.d;b.x.beginPath();b.x.arc(xx,b.Y(S[m.s||0].data[m.i]),5,0,7);b.x.fill();msg=m.t}});
  return S.map(function(s){return (s.name?s.name+' ':'')+'현재 '+fmt(s.data[Math.min(k,s.data.length)-1],o.dg)+(o.unit||'')}).join(' · ')+(msg?'<br>▶ '+msg:'')}};
/* 6) 산점도 + 회귀선 + r */
T.scatter=function(o){var r=R(o.seed||9),g=o.gen,X=[],Y=[],i;for(i=0;i<g.n;i++){var z1=G(r),z2=G(r),x,y;if(g.kind==='quad'){x=g.mx+g.sx*(2*r()-1)*1.7;y=g.my+g.a*Math.pow((x-g.mx)/g.sx,2)*g.sy+g.sy*0.35*z2}else{x=g.mx+g.sx*z1;y=g.my+g.sy*(g.rho*z1+Math.sqrt(1-g.rho*g.rho)*z2)}X.push(x);Y.push(y)}
 (g.out||[]).forEach(function(q){X.push(q[0]);Y.push(q[1])});var N=X.length,nb=g.n;
 var xr=o.xr||[Math.min.apply(null,X),Math.max.apply(null,X)],yr=o.yr||[Math.min.apply(null,Y),Math.max.apply(null,Y)];
 return function(b,p){b.begin();var k=Math.max(2,Math.floor(ease(p/0.75)*nb));if(p>0.85)k=N;b.frame({x0:xr[0],x1:xr[1],y0:yr[0],y1:yr[1],t:24});b.axes({xl:o.xl,yl:o.yl});
  for(i=0;i<k;i++){b.x.fillStyle=i>=nb?COL.b:hexA(COL.a,0.75);b.x.beginPath();b.x.arc(b.X(X[i]),b.Y(Y[i]),i>=nb?5.5:3.2,0,7);b.x.fill()}
  var xs=X.slice(0,k),ys=Y.slice(0,k),rr=corr(xs,ys),mx=mean(xs),my=mean(ys),sxy=0,sxx=0;for(i=0;i<k;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sxx+=(xs[i]-mx)*(xs[i]-mx)}var bb=sxx?sxy/sxx:0;
  if(o.fit!==false){b.x.strokeStyle=COL.b;b.x.lineWidth=2;b.x.beginPath();b.x.moveTo(b.X(xr[0]),b.Y(my+bb*(xr[0]-mx)));b.x.lineTo(b.X(xr[1]),b.Y(my+bb*(xr[1]-mx)));b.x.stroke()}
  return '점 '+k+'개 · 상관계수 r = <b>'+fmt(rr,2)+'</b> · 공분산 '+fmt(sxy/k,o.dg)+(o.fit!==false?' · 기울기 '+fmt(bb,o.dg):'')}};
/* 7) 분포 곡선이 모양을 바꿈 + 넓이 칠하기 */
T.curve=function(o){var F=o.frames,kind=o.kind,disc=DISC[kind];return function(b,p){b.begin();var n=F.length,pos=ease(p/0.9)*(n-1),i=Math.min(Math.max(n-2,0),Math.floor(pos)),f=n>1?pos-i:0;var q={};
  Object.keys(F[i]).forEach(function(k){var a=F[i][k],c=n>1?F[i+1][k]:a;q[k]=typeof a==='number'?a+(c-a)*f:a});
  var x0=o.range[0],x1=o.range[1],pdf=PDF[kind],ymax=o.ymax;if(!ymax){ymax=0;F.forEach(function(fq){for(var z=x0;z<=x1;z+=(x1-x0)/200){var yv=pdf(disc?Math.round(z):z,fq);if(yv>ymax)ymax=yv}});ymax*=1.12}
  b.frame({x0:x0-(disc?0.6:0),x1:x1+(disc?0.6:0),y0:0,y1:ymax,t:24});b.axes({xl:o.xl,yf:function(v){return v.toFixed(2)},xf:disc?function(v){return Math.round(v)+''}:null});
  var sh=q.shade||o.shade,area=0;function inS(x){if(!sh)return false;if(sh.m==='right')return x>=sh.a;if(sh.m==='left')return x<=sh.a;if(sh.m==='two')return x<=-sh.a||x>=sh.a;if(sh.m==='btw')return x>=sh.a&&x<=sh.b;return false}
  if(o.ref){var rq=o.ref;b.x.strokeStyle='rgba(95,100,121,.6)';b.x.setLineDash([4,4]);b.x.lineWidth=1.5;b.x.beginPath();for(var z=x0;z<=x1;z+=(x1-x0)/300){var yy=b.Y(PDF[rq.kind](z,rq));z===x0?b.x.moveTo(b.X(z),yy):b.x.lineTo(b.X(z),yy)}b.x.stroke();b.x.setLineDash([])}
  if(disc){for(var k2=Math.ceil(x0);k2<=x1;k2++){var v=pdf(k2,q),s=inS(k2);if(s)area+=v;b.x.fillStyle=s?COL.b:hexA(COL.a,0.75);var bw=b.W/(x1-x0+1.2)*0.7,yy2=b.Y(v);b.x.fillRect(b.X(k2)-bw/2,yy2,bw,b.T+b.H-yy2)}}
  else{var st=(x1-x0)/400;b.x.fillStyle=hexA(COL.b,0.35);for(var z2=x0;z2<x1;z2+=st){var v2=pdf(z2+st/2,q);if(inS(z2+st/2)){area+=v2*st;var y2=b.Y(v2);b.x.fillRect(b.X(z2),y2,Math.max(1,b.X(z2+st)-b.X(z2)),b.T+b.H-y2)}}
   b.x.strokeStyle=COL.a;b.x.lineWidth=2.4;b.x.beginPath();for(var z3=x0;z3<=x1;z3+=st){var y3=b.Y(pdf(z3,q));z3===x0?b.x.moveTo(b.X(z3),y3):b.x.lineTo(b.X(z3),y3)}b.x.stroke()}
  if(o.ms){var sm=0,sm2=0,tot=0,stp=disc?1:(x1-x0)/400;for(var zz=disc?Math.ceil(x0):x0;zz<=x1;zz+=stp){var pv=pdf(zz,q)*(disc?1:stp);tot+=pv;sm+=zz*pv;sm2+=zz*zz*pv}var mu=sm/tot,sg=Math.sqrt(Math.max(0,sm2/tot-mu*mu));
   b.x.fillStyle='rgba(116,69,207,.10)';b.x.fillRect(b.X(Math.max(b.x0,mu-sg)),b.T,b.X(Math.min(b.x1,mu+sg))-b.X(Math.max(b.x0,mu-sg)),b.H);vline(b,mu,COL.e,'평균 '+fmt(mu,2)+' · 표준편차 '+fmt(sg,2),1)}
  if(o.ov){var oq={};Object.keys(o.ov[i]).forEach(function(k){var a=o.ov[i][k],c=n>1?o.ov[i+1][k]:a;oq[k]=typeof a==='number'?a+(c-a)*f:a});var ok=oq.kind,odisc=DISC[ok];b.x.strokeStyle=COL.b;b.x.lineWidth=2.4;b.x.setLineDash(odisc?[]:[6,4]);b.x.beginPath();var first=true;
   if(odisc){for(var kk=Math.ceil(x0);kk<=x1;kk++){var yv2=b.Y(PDF[ok](kk,oq));first?b.x.moveTo(b.X(kk),yv2):b.x.lineTo(b.X(kk),yv2);first=false;b.x.fillStyle=COL.b;b.x.fillRect(b.X(kk)-2.5,yv2-2.5,5,5)}}
   else{for(var zq=x0;zq<=x1;zq+=(x1-x0)/300){var yv3=b.Y(Math.min(b.y1,PDF[ok](zq,oq)));first?b.x.moveTo(b.X(zq),yv3):b.x.lineTo(b.X(zq),yv3);first=false}}b.x.stroke();b.x.setLineDash([]);
   if(o.ovLabel){b.x.fillStyle=COL.b;b.x.font='bold 12px "IBM Plex Sans KR",system-ui,sans-serif';b.x.textAlign='right';b.x.textBaseline='top';b.x.textAlign='left';b.x.fillText(o.ovLabel,b.L+6,b.T+16);b.x.font='12px "IBM Plex Sans KR",system-ui,sans-serif'}}
  if(sh){if(sh.m==='two'){vline(b,-sh.a,COL.b);vline(b,sh.a,COL.b,'±'+fmt(sh.a,2))}else if(sh.m==='btw'){vline(b,sh.a,COL.b,fmt(sh.a,2));vline(b,sh.b,COL.b,fmt(sh.b,2),1)}else vline(b,sh.a,COL.b,fmt(sh.a,2))}
  var lab=(o.labels||[])[Math.round(pos)]||'';if(lab){b.x.fillStyle=COL.e;b.x.font='bold 13px "IBM Plex Sans KR",system-ui,sans-serif';b.x.textAlign='left';b.x.textBaseline='top';b.x.fillText(lab,b.L+6,4)}
  var par=Object.keys(q).filter(function(k){return typeof q[k]==='number'}).map(function(k){var nm={m:'평균',s:'표준편차',df:'자유도',d1:'자유도1',d2:'자유도2',n:'n',p:'p',l:'λ',a:'a',b:'b'}[k]||k;return nm+' '+(k==='n'||k==='df'||k==='d1'||k==='d2'?Math.round(q[k]):fmt(q[k],2))}).join(' · ');
  return par+(sh?' · 칠한 넓이(확률) = <b>'+fmt(area,disc?3:3)+'</b>':'')}};
/* 8) 대수의 법칙 / 누적 손익 */
T.walk=function(o){var r=R(o.seed||21),paths=[],i,j,np=o.paths||3;for(j=0;j<np;j++){var a=[],c=0;for(i=1;i<=o.n;i++){var w=r()<o.p;if(o.mode==='cum'){c+=w?o.win:o.lose;a.push(c)}else{c+=w?1:0;a.push(c/i)}}paths.push(a)}
 return function(b,p){b.begin();var k=Math.max(2,Math.floor(ease(p/0.92)*o.n)),all=[].concat.apply([],paths),lo=o.mode==='cum'?Math.min(0,Math.min.apply(null,all)):0,hi=o.mode==='cum'?Math.max(0,Math.max.apply(null,all)):1;
  b.frame({x0:1,x1:o.n,y0:lo,y1:hi,t:24});b.axes({xl:o.xl||'시행 횟수',yl:o.yl,yf:o.mode==='cum'?null:function(v){return Math.round(v*100)+'%'}});
  if(o.mode==='cum'){hline(b,0,COL.m);var ev=o.p*o.win+(1-o.p)*o.lose;b.x.strokeStyle=COL.k;b.x.setLineDash([6,4]);b.x.lineWidth=1.5;b.x.beginPath();b.x.moveTo(b.X(1),b.Y(ev));b.x.lineTo(b.X(o.n),b.Y(ev*o.n));b.x.stroke();b.x.setLineDash([])}
  else hline(b,o.p,COL.b,'참 확률 '+Math.round(o.p*1000)/10+'%');
  paths.forEach(function(a,pi){b.x.strokeStyle=PAL[pi%PAL.length];b.x.lineWidth=1.8;b.x.beginPath();for(i=0;i<k;i++){var xx=b.X(i+1),yy=b.Y(a[i]);i?b.x.lineTo(xx,yy):b.x.moveTo(xx,yy)}b.x.stroke()});
  return k+'번째 · '+paths.map(function(a,pi){return '경로'+(pi+1)+' '+(o.mode==='cum'?fmt(a[k-1],0)+(o.unit||''):fmt(100*a[k-1],1)+'%')}).join(' · ')+(o.mode==='cum'?' · 기댓값 선 '+fmt((o.p*o.win+(1-o.p)*o.lose)*k,0)+(o.unit||''):'')}};
/* 9) 박스 플롯이 만들어짐 */
T.box=function(o){var r=R(o.seed||13),GR=o.groups.map(function(g){var v=[];for(var i=0;i<g.n;i++)v.push(samp(g.d,r));(g.out||[]).forEach(function(z){v.push(z)});return {v:v,label:g.label}});
 return function(b,p){b.begin();b.frame({x0:o.range[0],x1:o.range[1],y0:0,y1:GR.length,t:20,l:70});b.axes({noy:true,ny:1,xl:o.xl});var rd=[];
  GR.forEach(function(g,gi){var cy=b.Y(GR.length-gi-0.5),k=Math.floor(ease(p/0.55)*g.v.length),rr=R(gi+3);b.x.fillStyle=COL.k;b.x.textAlign='right';b.x.textBaseline='middle';b.x.fillText(g.label,b.L-8,cy);
   for(var i=0;i<k;i++){b.x.fillStyle=hexA(PAL[gi%PAL.length],0.35);b.x.beginPath();b.x.arc(b.X(g.v[i]),cy+(rr()-0.5)*b.H/GR.length*0.6,2.4,0,7);b.x.fill()}
   if(p>0.6){var al=ease((p-0.6)/0.25),q1=quant(g.v,0.25),q2=quant(g.v,0.5),q3=quant(g.v,0.75),iq=q3-q1,lf=q1-1.5*iq,uf=q3+1.5*iq,inn=g.v.filter(function(z){return z>=lf&&z<=uf}),wl=Math.min.apply(null,inn),wh=Math.max.apply(null,inn),hh=b.H/GR.length*0.42,outs=g.v.filter(function(z){return z<lf||z>uf});
    b.x.globalAlpha=al;b.x.strokeStyle=COL.k;b.x.lineWidth=1.6;b.x.fillStyle='rgba(255,255,255,.7)';b.x.fillRect(b.X(q1),cy-hh/2,b.X(q3)-b.X(q1),hh);b.x.strokeRect(b.X(q1),cy-hh/2,b.X(q3)-b.X(q1),hh);
    b.x.strokeStyle=COL.d;b.x.lineWidth=3;b.x.beginPath();b.x.moveTo(b.X(q2),cy-hh/2);b.x.lineTo(b.X(q2),cy+hh/2);b.x.stroke();b.x.strokeStyle=COL.k;b.x.lineWidth=1.4;b.x.beginPath();b.x.moveTo(b.X(wl),cy);b.x.lineTo(b.X(q1),cy);b.x.moveTo(b.X(q3),cy);b.x.lineTo(b.X(wh),cy);b.x.moveTo(b.X(wl),cy-hh/4);b.x.lineTo(b.X(wl),cy+hh/4);b.x.moveTo(b.X(wh),cy-hh/4);b.x.lineTo(b.X(wh),cy+hh/4);b.x.stroke();
    outs.forEach(function(z){b.x.strokeStyle=COL.b;b.x.lineWidth=2;b.x.beginPath();b.x.arc(b.X(z),cy,5,0,7);b.x.stroke()});b.x.globalAlpha=1;
    rd.push(g.label+': Q1 '+fmt(q1,o.dg)+' · 중앙값 '+fmt(q2,o.dg)+' · Q3 '+fmt(q3,o.dg)+' · 이상치 '+outs.length+'개')}});
  return rd.length?rd.join('<br>'):'점이 쌓이는 중… (모두 쌓이면 상자가 그려져요)'}};
/* 10) 캔들스틱 */
T.candle=function(o){var r=R(o.seed||17),c=o.start,C=[];for(var i=0;i<o.n;i++){var op=c,cl=op*(1+o.mu+o.vol*G(r)),hi=Math.max(op,cl)*(1+Math.abs(o.vol*0.6*G(r))),lo=Math.min(op,cl)*(1-Math.abs(o.vol*0.6*G(r))),vo=o.v0*(0.6+0.8*r())*(1+6*Math.abs(cl-op)/op);C.push([op,hi,lo,cl,vo]);c=cl}
 var lo2=Math.min.apply(null,C.map(function(a){return a[2]})),hi2=Math.max.apply(null,C.map(function(a){return a[1]})),vmax=Math.max.apply(null,C.map(function(a){return a[4]}));
 return function(b,p){b.begin();var k=Math.max(1,Math.floor(ease(p/0.92)*o.n)),hh=b.h;b.frame({x0:-0.5,x1:o.n-0.5,y0:lo2*0.99,y1:hi2*1.01,t:22,h:hh*0.72,b:4});b.axes({nox:true,yl:o.unit||'가격'});
  var bw=b.W/o.n*0.6;for(var i=0;i<k;i++){var a=C[i],up=a[3]>=a[0],col=up?(o.upCol||COL.c):(o.dnCol||COL.b),xx=b.X(i);b.x.strokeStyle=col;b.x.lineWidth=1.3;b.x.beginPath();b.x.moveTo(xx,b.Y(a[1]));b.x.lineTo(xx,b.Y(a[2]));b.x.stroke();
   if(o.ohlc){b.x.lineWidth=2;b.x.beginPath();b.x.moveTo(xx-bw/2,b.Y(a[0]));b.x.lineTo(xx,b.Y(a[0]));b.x.moveTo(xx,b.Y(a[3]));b.x.lineTo(xx+bw/2,b.Y(a[3]));b.x.stroke()}else{b.x.fillStyle=col;var y1=b.Y(Math.max(a[0],a[3])),y2=b.Y(Math.min(a[0],a[3]));b.x.fillRect(xx-bw/2,y1,bw,Math.max(1.5,y2-y1))}
   var vb=hh*0.2,vy=hh-6;b.x.fillStyle=hexA(col,0.55);b.x.fillRect(xx-bw/2,vy-vb*a[4]/vmax,bw,vb*a[4]/vmax)}
  var a2=C[k-1];return (k)+'번째 '+(o.per||'날')+' · 시가 '+fmt(a2[0],0)+' · 고가 '+fmt(a2[1],0)+' · 저가 '+fmt(a2[2],0)+' · 종가 <b>'+fmt(a2[3],0)+'</b> ('+(a2[3]>=a2[0]?'상승':'하락')+')'}};
/* 11) 히트맵 */
T.heat=function(o){var M=o.m,n=M.length,mm=o.cols?M[0].length:n;return function(b,p){b.begin();var tot=n*mm,k=Math.floor(ease(p/0.85)*tot),L=Math.max(60,Math.min(110,b.w*0.16)),cw=(b.w-L-20)/mm,ch=(b.h-50)/n;
  b.x.textBaseline='middle';for(var i=0;i<n;i++){b.x.fillStyle=COL.k;b.x.textAlign='right';b.x.fillText(o.rows[i],L-6,20+ch*(i+0.5));for(var j=0;j<mm;j++){if(i*mm+j>=k)continue;var v=M[i][j],t=(v-(o.lo==null?-1:o.lo))/((o.hi==null?1:o.hi)-(o.lo==null?-1:o.lo));t=Math.max(0,Math.min(1,t));
   var c1=[42,99,201],c2=[255,255,255],c3=[201,58,58],c=t<0.5?c1.map(function(z,q){return Math.round(z+(c2[q]-z)*t*2)}):c2.map(function(z,q){return Math.round(z+(c3[q]-z)*(t-0.5)*2)});b.x.fillStyle='rgb('+c.join(',')+')';b.x.fillRect(L+j*cw+1,20+i*ch+1,cw-2,ch-2);
   b.x.fillStyle=t>0.8||t<0.2?'#fff':COL.k;b.x.textAlign='center';b.x.fillText(fmt(v,o.dg==null?2:o.dg),L+j*cw+cw/2,20+ch*(i+0.5))}}
  b.x.fillStyle=COL.m;b.x.textAlign='center';b.x.textBaseline='top';for(var j2=0;j2<mm;j2++)b.x.fillText((o.colsL||o.rows)[j2],L+j2*cw+cw/2,b.h-26);
  return k>=tot?(o.note||'모두 채웠어요 — 붉을수록 크고, 푸를수록 작아요'):'색을 채우는 중… '+k+' / '+tot}};
/* 12) 여러 집단 비교 (t검정·분산분석) */
T.groups=function(o){var r=R(o.seed||19),GR=o.groups.map(function(g){var v=[];if(g.v)v=g.v.slice();else for(var i=0;i<g.n;i++)v.push(samp(g.d,r));return {v:v,label:g.label}});
 return function(b,p){b.begin();var allv=[].concat.apply([],GR.map(function(g){return g.v})),lo=o.range?o.range[0]:Math.min.apply(null,allv),hi=o.range?o.range[1]:Math.max.apply(null,allv);
  b.frame({x0:-0.5,x1:GR.length-0.5,y0:lo,y1:hi,t:24,b:40});b.axes({nox:true,yl:o.yl});var vis=GR.map(function(g){return g.v.slice(0,Math.max(1,Math.floor(ease(p/0.6)*g.v.length)))}),gm=mean([].concat.apply([],vis));
  vis.forEach(function(v,gi){var rr=R(gi+7),cx=b.X(gi);b.x.fillStyle=COL.m;b.x.textAlign='center';b.x.textBaseline='top';b.x.fillText(GR[gi].label,cx,b.T+b.H+8);
   v.forEach(function(z){b.x.fillStyle=hexA(PAL[gi%PAL.length],0.6);b.x.beginPath();b.x.arc(cx+(rr()-0.5)*b.W/GR.length*0.45,b.Y(z),3.3,0,7);b.x.fill()});
   if(p>0.62){var m=mean(v);b.x.strokeStyle=PAL[gi%PAL.length];b.x.lineWidth=3;b.x.beginPath();b.x.moveTo(cx-b.W/GR.length*0.3,b.Y(m));b.x.lineTo(cx+b.W/GR.length*0.3,b.Y(m));b.x.stroke();b.x.fillStyle=COL.k;b.x.textAlign='left';b.x.textBaseline='bottom';b.x.fillText('평균 '+fmt(m,o.dg),cx+b.W/GR.length*0.31,b.Y(m))}});
  if(p>0.62)hline(b,gm,COL.k,'전체 평균 '+fmt(gm,o.dg));
  if(p<0.62)return '자료가 쌓이는 중…';var k=vis.length,N=0,ssb=0,ssw=0;vis.forEach(function(v){var m=mean(v);N+=v.length;ssb+=v.length*(m-gm)*(m-gm);v.forEach(function(z){ssw+=(z-m)*(z-m)})});
  if(k===2&&!o.anova){var a=vis[0],c=vis[1],sp=Math.sqrt(((a.length-1)*Math.pow(sd(a),2)+(c.length-1)*Math.pow(sd(c),2))/(a.length+c.length-2)),t=(mean(a)-mean(c))/(sp*Math.sqrt(1/a.length+1/c.length)),df=a.length+c.length-2,pv=2*(1-tcdf(Math.abs(t),df));
   return '두 평균의 차 '+fmt(mean(a)-mean(c),o.dg)+' · t = '+fmt(t,2)+' (자유도 '+df+') · p값 = <b>'+(pv<0.001?'< 0.001':fmt(pv,3))+'</b> → '+(pv<0.05?'5%에서 유의한 차이':'5%에서 차이라 말하기 어려움')}
  var d1=k-1,d2=N-k,F=(ssb/d1)/(ssw/d2),pv2=1-fcdf(F,d1,d2);return '그룹 간 변동 '+fmt(ssb,1)+' · 그룹 내 변동 '+fmt(ssw,1)+' · F = <b>'+fmt(F,2)+'</b> (자유도 '+d1+', '+d2+') · p값 = <b>'+(pv2<0.001?'< 0.001':fmt(pv2,3))+'</b>'}};
/* 13) 짝지은 전후 비교 */
T.paired=function(o){var r=R(o.seed||23),B=[],A=[];for(var i=0;i<o.n;i++){var b0=samp(o.d,r);B.push(b0);A.push(b0+o.eff+o.esd*G(r))}var all=B.concat(A),lo=Math.min.apply(null,all),hi=Math.max.apply(null,all);
 return function(b,p){b.begin();b.frame({x0:-0.3,x1:1.3,y0:lo-(hi-lo)*0.05,y1:hi+(hi-lo)*0.05,t:24,b:36});b.axes({nox:true,yl:o.yl});var k=Math.max(1,Math.floor(ease(p/0.8)*o.n));
  b.x.fillStyle=COL.m;b.x.textAlign='center';b.x.textBaseline='top';b.x.fillText(o.lb||'전',b.X(0),b.T+b.H+8);b.x.fillText(o.la||'후',b.X(1),b.T+b.H+8);
  var d=[];for(var i=0;i<k;i++){var up=A[i]>B[i];d.push(A[i]-B[i]);b.x.strokeStyle=up?hexA(COL.c,0.7):hexA(COL.b,0.7);b.x.lineWidth=1.6;b.x.beginPath();b.x.moveTo(b.X(0),b.Y(B[i]));b.x.lineTo(b.X(1),b.Y(A[i]));b.x.stroke();b.x.fillStyle=COL.k;b.x.beginPath();b.x.arc(b.X(0),b.Y(B[i]),2.6,0,7);b.x.arc(b.X(1),b.Y(A[i]),2.6,0,7);b.x.fill()}
  var md=mean(d),sdd=sd(d),t=k>1?md/(sdd/Math.sqrt(k)):0,pv=k>1?2*(1-tcdf(Math.abs(t),k-1)):1;return k+'명 · 변화량 평균 '+fmt(md,o.dg)+' · 변화량 표준편차 '+fmt(sdd,o.dg)+(k>2?' · 대응 t = '+fmt(t,2)+' · p값 <b>'+(pv<0.001?'< 0.001':fmt(pv,3))+'</b>':'')}};
/* 14) 트리맵 / 파이 비교 */
T.tree=function(o){var items=o.items.slice().sort(function(a,c){return c[1]-a[1]}),tot=items.reduce(function(s,a){return s+a[1]},0);return function(b,p){b.begin();var al=ease(p/0.7),W=b.w*(o.pie?0.5:1)-20,H=b.h-20;
  function lay(list,x,y,w,h,vert){if(!list.length)return;if(list.length===1){draw(list[0],x,y,w,h);return}var s=list.reduce(function(q,a){return q+a[1]},0),half=0,i=0;while(i<list.length-1&&half+list[i][1]<=s/2){half+=list[i][1];i++}if(i===0){half=list[0][1];i=1}
   var f=half/s;if(vert){lay(list.slice(0,i),x,y,w*f,h,!vert);lay(list.slice(i),x+w*f,y,w*(1-f),h,!vert)}else{lay(list.slice(0,i),x,y,w,h*f,!vert);lay(list.slice(i),x,y+h*f,w,h*(1-f),!vert)}}
  function draw(a,x,y,w,h){var cx=x+w/2,cy=y+h/2,ww=w*al,hh=h*al;b.x.fillStyle=a[2]||PAL[items.indexOf(a)%PAL.length];b.x.fillRect(cx-ww/2+1,cy-hh/2+1,Math.max(0,ww-2),Math.max(0,hh-2));if(al>0.9&&w>40&&h>22){b.x.fillStyle='#fff';b.x.textAlign='center';b.x.textBaseline='middle';b.x.font='bold 12px "IBM Plex Sans KR",system-ui,sans-serif';b.x.fillText(a[0]+' '+fmt(100*a[1]/tot,1)+'%',cx,cy);b.x.font='12px "IBM Plex Sans KR",system-ui,sans-serif'}}
  lay(items,10,10,W,H,true);
  if(o.pie){var cx=b.w*0.75,cy=b.h/2,rad=Math.min(b.w*0.2,b.h*0.42),a0=-Math.PI/2;items.forEach(function(a,i){var ang=2*Math.PI*a[1]/tot*al;b.x.fillStyle=a[2]||PAL[i%PAL.length];b.x.beginPath();b.x.moveTo(cx,cy);b.x.arc(cx,cy,rad,a0,a0+ang);b.x.closePath();b.x.fill();b.x.strokeStyle='#fff';b.x.stroke();a0+=ang});b.x.fillStyle=COL.m;b.x.textAlign='center';b.x.textBaseline='bottom';b.x.fillText('같은 자료의 파이 차트',cx,b.h-2)}
  return items.map(function(a){return a[0]+' '+fmt(100*a[1]/tot,1)+'%'}).join(' · ')}};
/* 15) 네트워크 */
T.net=function(o){var r=R(o.seed||29),N=o.n,P=[],E=[],i,j;for(i=0;i<N;i++){var ang=2*Math.PI*i/N;P.push([0.5+0.38*Math.cos(ang)+0.06*G(r),0.5+0.38*Math.sin(ang)+0.06*G(r)])}
 if(o.edges)E=o.edges;else{for(i=0;i<N;i++)for(j=i+1;j<N;j++)if(r()<(o.dens||0.12)*(o.hub!=null&&(i===o.hub||j===o.hub)?5:1))E.push([i,j])}
 return function(b,p){b.begin();var k=Math.floor(ease(p/0.85)*E.length),deg=new Array(N).fill(0),W=b.w-40,H=b.h-30;
  for(var e=0;e<k;e++){var a=E[e];deg[a[0]]++;deg[a[1]]++;b.x.strokeStyle='rgba(42,99,201,.45)';b.x.lineWidth=1.4;b.x.beginPath();b.x.moveTo(20+P[a[0]][0]*W,15+P[a[0]][1]*H);b.x.lineTo(20+P[a[1]][0]*W,15+P[a[1]][1]*H);b.x.stroke()}
  var mx=0,mi=0;for(i=0;i<N;i++){if(deg[i]>mx){mx=deg[i];mi=i}b.x.fillStyle=deg[i]>=4?COL.b:COL.a;b.x.beginPath();b.x.arc(20+P[i][0]*W,15+P[i][1]*H,4+deg[i]*1.3,0,7);b.x.fill();if(o.names){b.x.fillStyle=COL.k;b.x.textAlign='center';b.x.textBaseline='bottom';b.x.fillText(o.names[i]||'',20+P[i][0]*W,15+P[i][1]*H-6-deg[i]*1.3)}}
  return '연결 '+k+'개 / 가능한 연결 '+(N*(N-1)/2)+'개 (밀도 '+fmt(k/(N*(N-1)/2)*100,1)+'%) · 가장 많이 연결된 점: '+(o.names?o.names[mi]:'#'+(mi+1))+' ('+mx+'개)'}};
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
   txt(x,'진짜 감염 '+tp,bx+4,by+6,{c:'#fff',b:1,sz:11});txt(x,'오진 '+fp,bx+bw2-4,by+6,{c:'#fff',b:1,sz:11,a:'right'});by+=40;txt(x,'P(감염 | 양성)',bx,by,{b:1,c:COL.e,sz:13});txt(x,'= '+tp+' ÷ '+(tp+fp)+' = '+fmt(post*100,1)+'%',bx,by+20,{b:1,c:COL.e,sz:14})}
  var cap=['1단계 — 아직 아무도 모릅니다','2단계 — 실제 감염자(파랑)는 '+sick+'명뿐','3단계 — 검사: 감염자 중 양성(진한 빨강), 비감염자 중 오진 양성(주황)','4단계 — 양성만 모으면 대부분이 오진'];
  return cap[ph]+(ph>=3?'<br>베이즈 정리: P(감염|양성) = P(양성|감염)P(감염) / P(양성) = <b>'+fmt(100*tp/(tp+fp),1)+'%</b>':'')}};
/* (3) 확률변수 — 결과에 숫자를 붙이기 */
T.rvmap=function(o){var Om=o.out,K=Om.length,vals=[],i;Om.forEach(function(q){if(vals.indexOf(q[1])<0)vals.push(q[1])});vals.sort(function(a,c){return a-c});var tot=Om.reduce(function(s,q){return s+(q[2]==null?1/K:q[2])},0);
 return function(b,p){var x=b.begin(),W=b.w,H=b.h,lw=W*0.3,k=Math.min(K,Math.floor(ease(p/0.75)*K+0.0001)),cols=o.cols||Math.ceil(Math.sqrt(K)),rows=Math.ceil(K/cols);panel(x,4,4,lw,H-8,o.omLabel||'표본공간 (일어날 수 있는 결과)',COL.a);
  var tw=(lw-16)/cols,th=Math.min(34,(H-44)/rows),pm={};vals.forEach(function(v){pm[v]=0});
  var nlX0=lw+40,nlX1=W*0.62,nlY=H/2;txt(x,'확률변수 X',nlX0,14,{b:1,c:COL.e});x.strokeStyle=COL.k;x.lineWidth=1.5;x.beginPath();x.moveTo(nlX0,nlY);x.lineTo(nlX1,nlY);x.stroke();
  var vx=function(v){return vals.length===1?(nlX0+nlX1)/2:lerp(nlX0+14,nlX1-14,(v-vals[0])/(vals[vals.length-1]-vals[0]))};var gap=vals.length>1?(nlX1-nlX0-28)/(vals.length-1):99;vals.forEach(function(v,vi){x.fillStyle=COL.k;x.fillRect(vx(v)-1,nlY-5,2,10);if(gap>=18||vi%2===0)txt(x,String(v),vx(v),nlY+8+(gap<18?0:0),{a:'center',b:1,sz:gap<18?10:12})});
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
  b.frame({x0:-4,x1:Math.max(6,d+4),y0:0,y1:0.5,t:26});b.axes({yf:function(v){return v.toFixed(1)},xl:o.xl||'검정통계량'});var st=(b.x1-b.x0)/400,a=0,be=0;
  for(var z=b.x0;z<b.x1;z+=st){var p0=PDF.norm(z,{m:0,s:1}),p1=PDF.norm(z,{m:d,s:1});if(z>=c){a+=p0*st;x.fillStyle='rgba(201,58,58,.45)';x.fillRect(b.X(z),b.Y(p0),b.X(z+st)-b.X(z)+0.5,b.T+b.H-b.Y(p0));x.fillStyle='rgba(17,138,90,.18)';x.fillRect(b.X(z),b.Y(p1),b.X(z+st)-b.X(z)+0.5,b.T+b.H-b.Y(p1))}else{be+=p1*st;x.fillStyle='rgba(168,111,0,.35)';x.fillRect(b.X(z),b.Y(p1),b.X(z+st)-b.X(z)+0.5,b.T+b.H-b.Y(p1))}}
  [[0,COL.a,'H₀가 참일 때 (효과 없음)'],[d,COL.c,'H₁이 참일 때 (효과 있음)']].forEach(function(q,qi){x.strokeStyle=q[1];x.lineWidth=2.4;x.beginPath();for(var z=b.x0;z<=b.x1;z+=st){var yy=b.Y(PDF.norm(z,{m:q[0],s:1}));z===b.x0?x.moveTo(b.X(z),yy):x.lineTo(b.X(z),yy)}x.stroke();txt(x,q[2],b.X(q[0])+(qi?6:-6),b.Y(0.43),{a:qi?'left':'right',c:q[1],b:1,sz:11})});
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
  o.a.forEach(function(la,i){var ya=H*(i===0?0.27:0.73);if(k>i*0.5){arrowTo(x,x0+14,yc,x1-6,ya,COL.a);txt(x,la,x1,ya-9,{b:1,sz:12});if(!o.noP)txt(x,fmt(o.pa[i],3),(x0+x1)/2-10,(yc+ya)/2-(i?-4:16),{c:COL.a,sz:12,b:1})}
   o.b[i].forEach(function(lb,j){var yb=ya+(j===0?-1:1)*H*0.12,pr=o.pa[i]*o.pb[i][j],hl=(o.hl||[]).some(function(q){return q[0]===i&&q[1]===j});if(k>1+i*1.2+j*0.5){arrowTo(x,x1+x.measureText(la).width+16,ya,x2-6,yb,hl?COL.b:COL.d);txt(x,lb,x2,yb-9,{sz:12,b:hl});if(!o.noP)txt(x,fmt(o.pb[i][j],3),(x1+x2)/2+20,(ya+yb)/2-(j?-2:14),{c:COL.d,sz:11})}
    if(k>3.5+i*0.8+j*0.4&&!o.noP){txt(x,'= '+fmt(pr,4),x3,yb-9,{a:'right',b:1,c:hl?COL.b:COL.k,sz:12});if(hl){tot+=pr;leaves.push(la+'·'+lb)}}})});
  if(o.ask&&k>5.5){var num=0;(o.num||[]).forEach(function(q){num+=o.pa[q[0]]*o.pb[q[0]][q[1]]});txt(x,o.ask+' = '+fmt(num,4)+' ÷ '+fmt(tot,4)+' = '+fmt(num/tot,3),12,H-22,{b:1,c:COL.e,sz:13});return '곱의 법칙으로 가지 끝 확률을 구하고, 빨간 가지를 더해 '+(o.hlLabel||'P(사건)')+' = <b>'+fmt(tot,4)+'</b><br>'+o.ask+' = <b>'+fmt(num/tot,3)+'</b>'}
  if(o.noP)return '가지를 따라 내려가면 쓸 검정 통계량이 정해져요';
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

window.LifeAnim={T:T,mount:function(root){var spec=JSON.parse(root.querySelector('script[type="application/json"]').textContent),cv=root.querySelector('canvas'),out=root.querySelector('.lc-read'),cap=root.querySelector('.lc-beat'),bt=root.querySelector('.lc-play'),rs=root.querySelector('.lc-re'),sl=root.querySelector('.lc-sl');
 var board=new Board(cv,spec.h||300),draw=T[spec.type](spec),p=0,run=false,last=0,dur=spec.dur||7000;
 function paint(){var s=draw(board,p);if(out)out.innerHTML=s||'';if(sl)sl.value=Math.round(p*1000);if(cap&&spec.beats){var t='';spec.beats.forEach(function(q){if(p>=q[0])t=q[1]});cap.innerHTML=t}}
 function tick(ts){if(!run)return;if(!last)last=ts;p+= (ts-last)/dur;last=ts;if(p>=1){p=1;run=false;bt.textContent='▶ 다시 재생';}paint();if(run)requestAnimationFrame(tick)}
 function play(){if(p>=1)p=0;run=true;last=0;bt.textContent='⏸ 멈춤';requestAnimationFrame(tick)}
 bt.addEventListener('click',function(){if(run){run=false;bt.textContent='▶ 이어서';}else play()});
 rs.addEventListener('click',function(){p=0;run=false;play()});
 if(sl)sl.addEventListener('input',function(){run=false;bt.textContent='▶ 이어서';p=sl.value/1000;paint()});
 window.addEventListener('resize',function(){paint()});
 if(reduce){p=1;paint();bt.textContent='▶ 재생';return}
 p=0;paint();var io=('IntersectionObserver' in window)?new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting&&!run&&p===0){play();io.disconnect()}})},{threshold:0.45}):null;if(io)io.observe(root);else play()}};
function boot(){document.querySelectorAll('.lc-fig').forEach(function(f){try{LifeAnim.mount(f)}catch(e){var o=f.querySelector('.lc-read');if(o)o.textContent='차트를 그리지 못했어요: '+e.message}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
