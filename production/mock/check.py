import re, collections
from fractions import Fraction as F
from math import isqrt
import os
import bank as B, bank55 as E5
REPO=os.environ.get('STAT_REPO',os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
D=F
def SQ(x):
    x=F(x); a,b=isqrt(x.numerator),isqrt(x.denominator); assert a*a==x.numerator and b*b==x.denominator,x; return F(a,b)
def COV(x,y): n=len(x); mx,my=sum(map(F,x))/n,sum(map(F,y))/n; return sum((F(a)-mx)*(F(b)-my) for a,b in zip(x,y))/n
def VAR(x): return COV(x,x)
def BAY(p,a,b): p,a,b=F(p),F(a),F(b); return a*p/(a*p+b*(1-p))
def EX(d): assert sum(map(F,d.values()))==1; return sum(F(k)*F(v) for k,v in d.items())
FORBID=[bytes.fromhex(h).decode() for h in ['ec82aceb8ba4eba6ac','eab480ed86b5','ecb9b8','ec8898ed8faceca790','ed86b5ed8faceca790']]
def run():
    qs=[]
    for c in '12':
        b=B.BANK[c]; assert (len(b['mc']),len(b['short']),len(b['calc']))==(20,15,15)
        print(c,'정답 번호',collections.Counter(q[3] for q in b['mc']))
        for i,q in enumerate(b['calc']):
            v=eval(q[5]); assert F(q[2])==v and re.fullmatch(r'-?\d+\.\d[1-9]',q[2]),(c,i,q[2],v)
        for k in b:
            for q in b[k]:
                qs.append(q[1]); s=str(q); assert not any(w in s for w in FORBID),(k,q[1])
                ep,a,_=q[-1]; assert f'id="{a}"' in open(REPO+'/'+B.EP[ep][0]).read(),(ep,a)
        for q in b['mc']:
            L=[len(o) for o in q[2]]; assert len(set(q[2]))==4
            if L[q[3]-1]==max(L) and L[q[3]-1]>1.25*sorted(L)[-2]: print('긴 정답',q[1][:30],L)
    assert len(set(qs))==100; print('100문항 통과')
    assert (len(E5.MC),len(E5.SHORT),len(E5.CALC))==(25,15,15)
    for l in (E5.MC,E5.SHORT,E5.CALC):
        for q in l:
            qs.append(q[2]); ep,a,_=q[-1]; assert f'id="{a}"' in open(REPO+'/'+B.EP[ep][0]).read(); assert not any(w in str(q) for w in FORBID),q[2]
    for q in E5.CALC: assert F(q[3])==eval(q[6]) and re.fullmatch(r'-?\d+\.\d[1-9]',q[3]),q[2]
    for q in E5.MC: assert len(set(q[3]))==4 and 1<=q[4]<=4
    assert len(set(qs))==155; print('55문항 통과')
if __name__=='__main__': run()
