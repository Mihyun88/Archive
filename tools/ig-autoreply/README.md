# 인스타 댓글 자동 답글 (DM 막힘 대응)

대상 게시물의 **모든 새 댓글**에 "프로필 링크 → 「📥 댓글로 신청한 자료」 → '버튼'" 안내 답글을 달아요.
- 건너뛰기: goodsister4080·unnie_mind 댓글, 📢로 시작하는 고정 댓글, 이미 답글 단 댓글
- 아직 안 올린 릴스: `CAPKW`에 키워드 넣어 두면, 캡션에 「댓글에 '키워드'」 있는 새 게시물을 자동 감지해서 대상에 추가 (12/8 '급매' · 12/9 '협상' · '토허')
- 이사 꿀팁(DgPT-ZUhQIb)은 API 목록에서 숨겨져 있음 → 다시 뜨면 자동 추가 (11/25 이후 밀린 댓글까지)

## 토큰
코드에 토큰 없음. 환경 설정 → Network secrets에 `graph.facebook.com` / Authorization: Bearer 로 저장하면 프록시가 넣어 줌.

## 실행
```
cd tools/ig-autoreply && START=2026-12-01T05:02:54+0000 python3 watch.py >> watch.log 2>&1
```
(클라우드에선 백그라운드 최대 2시간 → 2시간마다 다시 켜기)

## 12/3 토큰 재연결 메모
- 메타 대시보드 사용 사례 → Instagram API → 「Instagram 로그인을 통한 API 설정」 → 토큰 생성 → **EAA…** 토큰이 나옴
- 이 토큰은 graph.instagram.com에서는 Invalid, **graph.facebook.com + IG 사용자 ID(17841407481072802)** 로 동작 → lib.py 기본값을 fb로 변경
- Network secrets: graph.facebook.com (Authorization / Bearer / 토큰) · 「토큰 생성」 다시 누르면 기존 토큰 무효 가능
- 실행: `cd tools/ig-autoreply && START=2026-12-01T05:02:54+0000 nohup python3 watch.py >> watch.log 2>&1 &`
