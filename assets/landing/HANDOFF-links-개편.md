# unnizip.kr/links 개편 요청 (인스타 세션 → 홈페이지 세션) · 2026-12-01

## 왜
- 인스타 자동 DM(소셜비즈)이 11/28부터 막힘 (게시물 일부 노출 제한 + 계정 자동 DM 한도)
- 댓글로 자료 신청한 사람들을 "프로필 링크"로 보내야 하는데, 지금 /links 에는 릴스 자료(등기·전세·꿀팁·자취·수리)가 없음
- 릴스 유입은 대부분 전세·자취 세입자인데 맨 위가 매수(잔금) 자료

## 바꿀 구성 (위→아래)
1. 헤더 (그대로)
2. ⭐ NEW 「📥 댓글로 신청한 자료, 여기서 받기」 — 썸네일 버튼 6개 (2열 그리드, 최신 릴스 자료가 왼쪽 위)
3. ⭐ NEW 「💛 카카오톡 채널 추가」 — "손안의 내 편 부동산 착한언니복덕방 / 채널 추가해 두고, 집 고민될 때 꺼내 보세요" → https://pf.kakao.com/_xcxoBxnX
4. 이런 고민 있죠? (계산기 4개, 그대로)
5. 「🏡 집 사고팔 때는 1:1 상담」 — 기존 1:1 카톡 상담을 여기로 이동, 대상 = 아파트 매수·매물 내놓기 실고객 ("내 계약 괜찮은지 물어보세요" 류 문구 X)
6. 잔금 D-30 · 청약 · 시황 · 블로그 · 사무실 2곳 · 협업 (그대로, 순서만 아래로)

## 썸네일 버튼 (800×800 PNG, 디자인 = /links 토큰: Jua · 검정 테두리 · 하드 섀도)
| 버튼(=댓글 키워드) | 이미지 | 링크 |
|---|---|---|
| 등기 | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/deunggi.png | https://www.notion.so/426f79216746818a8192c38a88ec1d63 |
| 전세 | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/jeonse.png | https://www.notion.so/426f792167468188b011d9e1e3cf6cf3 |
| 꿀팁 | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/ggultip.png | https://www.notion.so/41ff79216746810da4d9c5fb2d8183dd |
| 자취 | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/jachwi.png | 첫 자취방 가이드 노션 (409f…6cf59b0a) |
| 수리 | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/suri.png | ✍️ 대표님께 노션 링크 받기 |
| 잔금 | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/jangeum.png | https://unnizip.kr/guide/jangeum/ (기존) |
- 이미지 alt = "○○ 자료 받기" · 각 링크에 utm_content=links_{키워드}
- 원본 HTML: assets/landing/thumbs/make.html (새 버튼 추가 시 같은 틀)
