# 인스타 Graph API 도우미. 토큰은 코드에 없음:
# 환경 보안 키(graph.facebook.com Bearer)를 프록시가 넣어 줌. 없으면 IG_TOKEN 환경변수.
import os,json,urllib.request,urllib.parse
# IG_BASE=fb → graph.facebook.com(페이지 경유 토큰), 기본은 graph.instagram.com(인스타 로그인 토큰)
BASE='https://graph.facebook.com/v24.0' if os.environ.get('IG_BASE')=='fb' else 'https://graph.instagram.com/v24.0'
UID=os.environ.get('IG_UID','me')
TOK=os.environ.get('IG_TOKEN','proxy-injects')
def _req(url,data=None):
    if url.startswith('http'): u=url
    else: u=f"{BASE}/{url}"
    rq=urllib.request.Request(u,data=data,headers={'Authorization':'Bearer '+TOK})
    try: return json.load(urllib.request.urlopen(rq,timeout=30))
    except urllib.error.HTTPError as e: return {'ERR':e.read().decode()[:300]}
def g(p): return _req(p)
def post(p,data): return _req(p,urllib.parse.urlencode(data).encode())
