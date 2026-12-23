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
| 증여 ⭐NEW 12/2 (맨 앞) | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/jeungyeo.png | https://www.notion.so/42af7921674681438e90c9fbeabb0b65 |
| 급매 ⭐NEW 12/8 (맨 앞) | ✍️ 썸네일 만들기 (make.html 같은 틀, 글자 「급매」) | https://www.notion.so/430f79216746812f9870fde84b0e5903 |
| 협상 ⭐NEW 12/9 | ✍️ 썸네일 만들기 (make.html 같은 틀, 글자 「협상」) | https://www.notion.so/431f7921674681cfb7e6cf95e3ab7e4b |
| 토허 ⭐NEW 12/9 (12/31 전 게시) | ✍️ 썸네일 만들기 (make.html 같은 틀, 글자 「토허」) | https://www.notion.so/3c0f79216746811680ead27fc2f34d43 |
- 이미지 alt = "○○ 자료 받기" · 각 링크에 utm_content=links_{키워드}
- 원본 HTML: assets/landing/thumbs/make.html (새 버튼 추가 시 같은 틀)

---

# UX v2 — 사용자 친화 + 카톡 친구 유도 + 분석 설계 (2026-12-01)

## 0. 누가 들어오나 (설계 기준)
| 유입 | 비중(추정) | 원하는 것 | 우리가 원하는 것 |
|---|---|---|---|
| 릴스 댓글 신청자 (전세·자취 세입자) | 대부분 | 신청한 자료 1개, 3초 안에 | 카톡 친구 추가 |
| 블로그·검색 (매수 검토) | 일부 | 시세·계산기·잔금 | 카톡 1:1 상담 (매수·매도) |
| 기존 고객·지인 | 소수 | 사무실 위치·전화 | 바로 연결 |
→ 원칙: **첫 화면 = 자료 받기**, 카톡 친구 추가는 **자료와 교환되는 가치**로, 매수·매도 상담은 **아래에서 걸러서**

## 1. 화면 구성 (모바일 기준, 위→아래)
```
① 헤더 (1줄)        착한언니복덕방 · 이대·신촌·마포 12년 · 공인중개사 4명
② 검색창 ⭐          [ 릴스에서 본 키워드 입력 (예: 등기) 🔍 ]
③ 자료 받기 그리드    썸네일 2열 · 최신에 NEW 배지 · "가장 많이 받은" 1개에 🔥
④ 카톡 친구 카드 ⭐   💛 친구 추가하면 새 자료 제일 먼저 → [카톡 친구 추가]
⑤ 상황별 도구        "어떤 상황이세요?" [전세·월세] [집 사기] [집 팔기] 탭 → 계산기 묶음
⑥ 1:1 상담 (매수·매도) 아파트 매수 / 매물 내놓기 → 카톡 1:1 (질문 템플릿 자동 입력)
⑦ 접기(아코디언)      사무실 2곳 · 시황·뉴스 · 블로그 · 협업 문의
⑧ 하단 고정 바 ⭐     [💛 카톡 친구 추가]  [📥 자료 전체]   ← 스크롤해도 항상 보임
```

### 사용자 친화 포인트
- **키워드 검색창**: 릴스 댓글 키워드 그대로 입력 → 해당 자료로 바로 이동 (자료가 20개 넘어가도 안 헤맴). 없는 키워드면 "카톡으로 물어보기" 안내
- **NEW / 🔥 배지**: 최신 릴스 자료를 왼쪽 위에, 클릭 1위에 🔥 → 고르는 시간 단축
- **카드 = 키워드 이름**: 썸네일 왼쪽 위 검정 딱지 = 댓글 키워드와 동일
- **누르기 쉬운 크기**: 버튼 높이 48px 이상, 카드 2열(엄지 닿는 폭), 글자 16px 이상
- **로딩**: 썸네일 WebP 변환(장당 80KB 이하), 첫 화면 이미지 4장만 먼저 로딩
- **정리**: 사무실·협업·뉴스는 접어서 → 첫 스크롤 길이 절반으로

## 2. 카톡 친구 유도 설계
| 위치 | 문구 | 이유 |
|---|---|---|
| ④ 카드 | 💛 **카톡 친구 추가하면 새 자료 제일 먼저 받아요** / 손안의 내 편 부동산 착한언니복덕방 | "광고 받기"가 아니라 **이득(먼저 받기)** 으로 |
| ⑧ 하단 고정 바 | 💛 카톡 친구 추가 | 어디서든 1탭 |
| 노션 자료 맨 아래 (기존 배너) | 채널 추가하기 → | 자료 다 읽은 순간 = 만족도 최고점 |
| 인스타 DM·캡션 | "카톡 친구 추가해 두면 DM 막혀도 자료 받아요" | DM 막힘 대비 통로 |

- **카톡 채널 웰컴 메시지**(채널 관리자센터 설정): 친구 추가 즉시 → "📥 자료 모음 바로가기(unnizip.kr/links#free) + 이번 주 새 자료 1개"
- **❌ 피하기**: "내 계약 괜찮은지 물어보세요"(체리피커 문의 유발) · 친구 추가 강제(자료 잠금) → 이탈↑
- 매수·매도 1:1은 별도 버튼: 누르면 카톡 대화창에 템플릿 자동 입력 → "매수 / 지역: / 예산: / 입주 희망일:" (실고객만 남김)

## 3. 분석 설계 (사이트 분석 입장)
### 3-1. 유입 추적 (UTM)
- 인스타 프로필 링크: `?utm_source=ig&utm_medium=social&utm_content=link_in_bio` (지금 그대로)
- 릴스·캡션·DM에서 안내할 때: `utm_content=reel_{키워드}` (예: reel_deunggi) → **어느 릴스가 사이트 방문을 만들었는지**
- 블로그: `utm_source=naver_blog&utm_campaign={글 slug}`
- 노션 → 사이트/카톡 링크에도 `utm_source=notion&utm_content={페이지}`

### 3-2. 이벤트 (GA4 기준)
| 이벤트 | 파라미터 | 질문 |
|---|---|---|
| page_view | utm_* | 어디서 왔나 |
| search_keyword | keyword, found(Y/N) | 사람들이 뭘 찾나 · **없는 키워드 = 다음 콘텐츠 후보** |
| click_resource | keyword, position | 어떤 자료가 인기, 위치 효과 |
| click_kakao_add | location(card/bar/notion) | 친구 추가 어디서 제일 많이 |
| click_consult | type(매수/매도) | 실고객 문의 |
| click_tool | tool(budget/market/cost/rent) | 계산기 수요 |
| scroll_depth | 25/50/75/100 | 아래까지 보나 |

### 3-3. 퍼널 & 목표 (첫 달 기준값 잡고 조정)
```
방문 100 → 자료 클릭 40+ → 카톡 친구 추가 8+ → 매수·매도 상담 1+
```
- 주간 체크: ①방문 상위 utm_content ②자료 클릭 순위 ③카톡 추가율(click_kakao_add ÷ 방문) ④검색했는데 없던 키워드
- 카톡 채널 관리자센터 "일별 친구 수"와 릴스 게시일 겹쳐 보기 → 어떤 릴스가 친구를 늘리는지

### 3-4. A/B 테스트 후보 (트래픽 쌓이면 1개씩)
1. 카톡 카드 문구: "새 자료 제일 먼저" vs "DM 막혀도 자료 받기"
2. 하단 고정 바 있음/없음 → 친구 추가율
3. 자료 그리드 2열 vs 1열 큰 카드 → 자료 클릭률

## 4. 작업 순서 (홈페이지 세션용)
1. 자료 그리드 + 카톡 카드 + 하단 고정 바 (DM 막힘 대응, 급함)
2. UTM·GA4 이벤트 심기
3. 키워드 검색창 · 상황별 탭 · 아코디언
4. 카톡 채널 웰컴 메시지 (대표님이 관리자센터에서)


## 12/2 업데이트 — DM 대신 「팔로우 + 프로필 링크」
- 「📥 댓글로 신청한 자료」 섹션 제목 아래 안내 문구를 이렇게 바꿔 주세요:
  > 💛 팔로우해 두시면 프로필 링크에서 **언제든** 자료를 다시 볼 수 있어요
- 소셜비즈(DM) 안내 문구가 있으면 빼기 (DM 발송이 막혀 있어서 안 씀)
- 새 버튼 **증여** 추가 (위 표, 최신 릴스라 그리드 맨 앞) · 검색 키워드: 증여, 부모님, 결혼, 혼인

---

# 12/23 업데이트 요청 (인스타 세션 → 홈페이지 세션)

## 지금 /links 「댓글로 신청한 자료」에 없는 것
| 버튼 | 썸네일 | 링크 | 위치 |
|---|---|---|---|
| **2027** ⭐NEW (12/23 카드뉴스, '2027' 댓글) | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/2027.png | https://www.notion.so/43ff79216746813e9f70e1375e93e0a9 | 맨 앞 (왼쪽 위) |
| **협상** ⭐NEW (12/22 릴스, '협상' 댓글) | https://raw.githubusercontent.com/mihyun88/Archive/main/assets/landing/thumbs/hyeopsang.png | https://www.notion.so/43df79216746817fbb5df6d98618422b | 두 번째 |
- ⚠️ 협상 링크는 **43df (최신)** — 위 표의 431f(12/9 옛날 페이지) 말고 이걸로
- utm_content=links_2027 / links_hyeopsang
- NEW 배지: 증여 → 2027·협상으로 이동 (증여는 배지 빼기)
- 검색창 키워드에 「2027」「협상」「네고」 추가
