# 댓글 자동 답글: 대상 게시물의 모든 새 댓글에 "프로필 링크에서 자료 받기" 안내
import time,json,os,datetime
from lib import *
TARGET={  # media_id: 랜딩 버튼 이름
    '18138830017662658':'증여',  # 12/4 B2 결혼 증여 (파일럿)
 '17892589512479783':'등기','17897924202615067':'수리','18134339078499029':'잔금',
 '17944479099099251':'잔금','18021905204974193':'잔금','18109040555210291':'자취',
 '18384149266241796':'전세','18066426299795341':'자취',
 '17893599777469254':'전세',  # 12/2 신축빌라 전세 상황극(s6)
}
WAIT={'DgPT-ZUhQIb':'꿀팁'}  # 목록에서 숨겨진 이사 꿀팁: 다시 뜨면 자동 추가
CAPKW={'급매','협상','토허','6억','월급','절대','잔금','멈춰'}  # 아직 안 올린 릴스: 캡션에 댓글에 '키워드' 있는 새 게시물이 뜨면 자동 추가 (12/8 급매) · 12/9 협상(b6 매수) · 토허(h4)
MSG=[
"💛 지금 인스타 DM 발송이 원활하지 않아서요!\n프로필 링크 → 「📥 댓글로 신청한 자료」에서\n'{b}' 눌러 바로 받아 가세요 😊",
"댓글 고마워요! 🙏 요즘 DM이 잘 안 나가서\n프로필 링크에 자료를 모아 뒀어요.\n'{b}' 버튼 누르면 바로 열려요 💛",
"DM 대신 프로필 링크에서 바로 받으실 수 있어요! 📥\n'{b}' 눌러 주세요 😊\n팔로우해 두시면 새 자료도 먼저 볼 수 있어요 💛",
]
START=os.environ.get('START','2026-12-01T05:02:54+0000')
MSTART={}
SKIPU=('goodsister4080','unnie_mind')
SEEN='seen.json';seen=set(json.load(open(SEEN))) if os.path.exists(SEEN) else set()
def log(*a): print(datetime.datetime.now().strftime('%m-%d %H:%M'),*a,flush=True)
log('start',START)
i=0;loop=0
while True:
    if (WAIT or CAPKW) and loop%15==0:
        for m in g(f'{UID}/media?fields=id,permalink,caption,timestamp&limit=30').get('data',[]):
            for kw in list(CAPKW):
                if m['id'] not in TARGET and f"댓글에 '{kw}'" in m.get('caption','') and m.get('timestamp','')>='2026-12-08':
                    TARGET[m['id']]=kw;MSTART[m['id']]=m['timestamp'];CAPKW.discard(kw);log('FOUND',kw,m['id'])
            for sc in list(WAIT):
                if sc in m.get('permalink',''):
                    TARGET[m['id']]=WAIT.pop(sc);MSTART[m['id']]='2026-11-25T00:00:00+0000';log('FOUND',sc,m['id'])
    loop+=1
    for mid,b in TARGET.items():
        r=g(f"{mid}/comments?fields=id,text,timestamp,username,replies{{username}}&limit=50")
        if 'ERR' in r: log('ERR',mid[-4:],r['ERR'][:120]);continue
        for c in r.get('data',[]):
            t=c.get('text','').strip()
            if c['id'] in seen or c['timestamp']<MSTART.get(mid,START) or c.get('username') in SKIPU or t.startswith('📢'): continue
            if any(x.get('username')=='goodsister4080' for x in c.get('replies',{}).get('data',[])): seen.add(c['id']);continue
            seen.add(c['id'])
            res=post(f"{c['id']}/replies",{'message':MSG[i%3].format(b=b)});i+=1
            log('reply' if 'id' in res else 'FAIL',mid[-4:],t[:15],'' if 'id' in res else res)
            json.dump(list(seen),open(SEEN,'w'));time.sleep(25)
        json.dump(list(seen),open(SEEN,'w'))
    time.sleep(240)
