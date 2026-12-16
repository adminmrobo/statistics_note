import math, random
NAMES={'doc':'박사','robo':'주판봇','fly':'초파리 연구원','asst':'하루','sia':'시아','moa':'모아','x1':'X1','x2':'X2','x3':'X3'}
def C(title, field, q, ta, ex, chart, take, beats=None, cap=None):
    """title, 분야 태그, 학생 질문 (who,text), 조교 준비 (who,text), 해설 [(who,text)...], 차트 spec, 한 줄 정리"""
    if beats: chart=dict(chart, beats=beats)
    return dict(title=title, field=field, q=q, ta=ta, ex=ex, chart=chart, take=take, cap=cap)
def S(title, place, lines, hook):
    return dict(title=title, place=place, lines=lines, hook=hook)
def sim_running_mean(vals):
    out=[];s=0
    for i,v in enumerate(vals):
        s+=v; out.append(round(s/(i+1),4))
    return out
def tq975(df):
    from scipy import stats
    return float(stats.t.ppf(0.975,df))
