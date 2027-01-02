import random
random.seed(7)
N=10000
# 페르소나 (팔로워+탐색 유입 기준 추정 비율, 관심도)
P=[('전세·월세 계약 앞둔 3040',0.22,1.0),('지금 전월세 사는 사람(계약 없음)',0.30,0.6),('매매 관심',0.13,0.45),('그냥 스크롤',0.35,0.15)]
# 변형: 3초 훅 강도(페르소나 관심도 곱), 초당 이탈, 길이, 정보가 처음 나오는 초, 저장/공유 성향
V={
 '예전 6/20 (특약 8가지·말로 3개)':dict(hook=.50,drop=.027,L=35,info=4,save=.09,share=.028,cmt=.040,tell='calib'),
 '예전 9/1 (상황극 30초 후 정보)':dict(hook=.53,drop=.027,L=47,info=32,save=.019,share=.006,cmt=.016,tell='calib'),
 'A 특약에 이 문장 있으면 도장 X (35초·종이+빨간펜)':dict(hook=.66,drop=.020,L=35,info=4,save=.085,share=.040,cmt=.045),
 'A\' 같은 구조, 첫 줄 "이 특약 한 줄 때문에 보증금 못 받는 분 많이 봤어요"':dict(hook=.62,drop=.021,L=35,info=5,save=.080,share=.036,cmt=.042),
 'B 인터넷 특약 점수 매기기 (50초)':dict(hook=.58,drop=.019,L=50,info=3,save=.060,share=.030,cmt=.050),
}
def run(v):
    watch=[];s3=0;done=0;save=share=cmt=0
    for _ in range(N):
        r=random.random();acc=0
        for name,p,interest in P:
            acc+=p
            if r<=acc: break
        stay3 = random.random() < min(.95, v['hook']*(0.55+0.6*interest))
        if not stay3:
            t=random.uniform(0.5,3);watch.append(t);continue
        s3+=1;t=3
        d=v['drop']*(1.25-0.6*interest)
        while t<v['L']:
            if random.random()<d: break
            t+=1
        t=min(t,v['L']);watch.append(t)
        saw_info = t>v['info']+3
        if t>=v['L']: done+=1
        if saw_info:
            if random.random()<v['save']*interest*1.6: save+=1
            if random.random()<v['share']*interest*1.6: share+=1
            if random.random()<v['cmt']*(1 if t>=v['L']-6 else .3)*interest*1.6: cmt+=1
    return dict(s3=s3/N,avg=sum(watch)/N,done=done/N,save=save/N,share=share/N,cmt=cmt/N,L=v['L'])
for k,v in V.items():
    r=run(v)
    print(f"{k}\n  3초 유지 {r['s3']:.0%} · 평균 {r['avg']:.1f}초/{r['L']}초 ({r['avg']/r['L']:.0%}) · 완주 {r['done']:.0%} · 저장 {r['save']:.1%} · 공유 {r['share']:.1%} · 댓글 {r['cmt']:.1%}")
