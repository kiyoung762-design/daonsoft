# 다온소프트 (DAONSOFT) — 공식 홈페이지

> 도전하지 않으면, 결과도 없다.

다온소프트의 공식 회사 홈페이지입니다. 별도 빌드 도구 없이 동작하는 정적 사이트로, GitHub Pages에서 바로 서비스합니다.

- 라이브: <https://kiyoung762-design.github.io/daonsoft/>
- 영문 전용: <https://kiyoung762-design.github.io/daonsoft/en/>
- app-ads.txt: <https://kiyoung762-design.github.io/daonsoft/app-ads.txt>
- 저장소: `kiyoung762-design/daonsoft` (public, GitHub Pages — `main` / root)

## 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 홈페이지 본문 (한국어 기본 · 히어로 · 한눈에 보기 패널 · **다온소프트 앱 생태계** · 대표 앱 6종 · 전체 앱 6개 그룹 59개 · 회사 소개 · 개인정보처리방침 41개 · 문의(앱 내 문의·Google Play 개발자 문의 안내) · 푸터(법적 최소 표기 1곳)) |
| `en/index.html` | **영문 전용 진입 페이지** (`/en/`) — 첫 로딩부터 100% 영문(정적 HTML에 영문 미리 렌더), `html lang="en"`, 영문 title/OG/canonical, 자산은 `../assets/`·`../styles.css`·`../app.js` 공유 |
| `styles.css` | 디자인 시스템 (화이트 · 딥 네이비 `#0f172a` · 사파이어 블루 `#1d4ed8` · 시안 포인트 `#06b6d4`) + **앱 생태계 섹션**(딥 네이비 `#0a1124` · 로열 골드 `#f0c46c`) |
| `app.js` | `KO/EN` 전환, 카테고리 탭·그룹 숨김·검색, **생태계 클러스터 클릭 필터 + SVG 연결선**, 모바일 내비게이션, 스크롤 상태 |
| `app-ads.txt` | Google AdMob `app-ads.txt` — `google.com, pub-7932532790006409, DIRECT, f08c47fec0942fa0` |
| `assets/logo-combo.png` | 공식 CI 가로형 콤보 (히어로, KO) |
| `assets/logo-kr.png` / `assets/logo-en.png` | 한글·영문 가로형 CI |
| `assets/symbol-d.png` | 단독 D 심볼 (헤더·푸터 마크) |
| `assets/favicon.png`, `favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png` | 파비콘·터치 아이콘 |
| `assets/og-daonsoft.png` | Open Graph / Twitter 대표 이미지 (1200×630 · 확정 슬로건 + 59개 앱 수치) |
| `assets/apps/<slug>.png` | 각 앱 아이콘 128×128 (59개) |
| `.nojekyll` | GitHub Pages Jekyll 처리 비활성화 |

## 로컬에서 보기

```bash
# 저장소 루트에서
python3 -m http.server 8000
# http://localhost:8000/
```

## 주요 기능

- **공식 슬로건** — 히어로 첫 줄 · 생태계 코어 노드 · 메타/OG description · OG 이미지 · 푸터 브랜드 한 줄에 반영
  - KO: `도전하지 않으면, 결과도 없다.`
  - EN: `No challenge, no outcome.`
- **KO / EN 토글** — 헤더·생태계·소개·앱 59종 설명·사업자 정보·푸터가 전환되고, 선택 언어는 브라우저에 기억됩니다 (`localStorage: daonsoft-lang`).
- **영문 전용 주소 `/en/`** — JS 리다이렉트 없이 첫 화면부터 100% 영문으로 열리는 별도 진입 페이지(Google Play 심사관·해외 방문자용). `en/index.html`의 `KO` 버튼은 `../`(한국어 메인)로 이동하고, 한국어 메인은 `?lang=en` 파라미터로도 영문 표시됩니다. `hreflang`(`ko` ↔ `en` → 상호 연결, `x-default` → `/`) 설정 포함.
- **히어로 한눈에 보기 패널 (6개 수치)** — 라이브 앱 **59** · 공식 서식 **18,819** · 판례·결정 **124,862** · 고깃집 등록 **52,879** · 룩북 화보 **17,722** · 다온TV 영상 **2,302** (2026-12-31 실측 기준).
- **다온소프트 앱 생태계 (신규 · 히어로 바로 아래)** — 딥 네이비 + 로열 골드 톤의 허브 맵.
  - 중앙 코어 노드: `DAONSOFT ECOSYSTEM` + 슬로건 `도전하지 않으면, 결과도 없다.`
  - 6대 클러스터(실제 검증 수치·앱 이름): ⚖️ 법률·문서·금융(5) · 🎬 미디어·화보(2개 앱·18채널) · 📐 현장·B2B 프로(5) · ✈️ 라이프·여행·로컬(11) · 🔮 운명·스포츠·나눔(4) · 🎮 글로벌 게임(3)
  - 클러스터를 누르면 아래 `전체 앱` 섹션으로 스크롤되고 해당 클러스터의 앱 카드만 필터(`#ecoFilterBar` · `전체 앱 보기`로 해제).
  - 연결선은 `app.js`가 카드 위치를 실측해 SVG(`#ecoLines`)로 그림 — 데스크톱은 코어 ↔ 좌우 카드 곡선, 모바일(≤900px)은 왼쪽 세로 척추 + 가지.
  - **서로 키우는 연결 구조 (Cross-App Synergy) 4대 플라이휠** — 트래픽 순환 · 데이터·콘텐츠 결합 · 글로벌 멀티링구얼 확장 · 수익화 3트랙.
- **대표 앱 6종 카드** — 서식왕 · 세모판 · 다온TV · 도면ON · 운명(運命) · 룩북ON. 각 카드에 카테고리 배지 · 핵심 한마디 · 기능 불릿 3개 · 검증된 수치 배지 · `앱 열기` / `개인정보처리방침` 버튼.
- **전체 앱 59개, 6개 그룹** — `업무·현장`(7) / `법률·금융·교육`(6) / `생활·위치·건강`(16) / `글로벌·크리에이티브`(8) / `게임`(3) / `다온TV·영상 18채널`(19). 상단 탭으로 그룹을 고르고, 검색창으로 59개 전체를 즉시 검색. 각 카드에 이름 · 카테고리 배지 · 2줄 설명 · 주요 수치 태그 · `열기`(있을 경우 `개인정보`), 신작에는 `NEW` 배지.
- **다온TV 허브 카드** — 영상 그룹 맨 위에 전폭 다크 카드로 18개 채널 2,302편 안내, 아래에 18개 채널 앱 카드(컴팩트 최대 4열, 편수 배지).
- **개인정보처리방침** — `privacy.html` 이 실제로 열리는(HTTP 200) 앱 41종만 링크. “본 홈페이지는 회원가입·로그인이 없으며 방문자의 개인정보를 수집하지 않습니다.” 안내 포함(영문: “This website does not require sign-up or login and does not collect visitors' personal information.”).
- **자동 번역 오역 방지** — 앱 이름(`서식왕`, `사운드ON`, `다온소프트`, `도면ON`, `다온TV`, `룩북ON` 등)에 `translate="no"` 적용.
- **문의** — 공개 이메일 주소는 노출하지 않습니다. 각 앱 내 `문의하기` 또는 Google Play 스토어 개발자 문의 채널을 안내합니다.
- **접근성** — 시맨틱 마크업, 키보드 포커스, `aria-*`, `prefers-reduced-motion` 대응

## 최신 반영 현황 (2026-12-31)

- **라이브 앱 59개** (모두 `https://kiyoung762-design.github.io/<slug>/` HTTP 200 확인)
- **서식왕** 18,819종 · **세모판** v45 · 124,862건 · **고기없소** 52,879곳 · **산타박스** 680건(자동응모 76)
- **급똥** — 화장실 34,249곳 · 약국 21,814곳 · 로또 4,641곳
- **신작 등재** — **도면ON** v4.1(4대 설비 자동설계 · 공용 표준 장비일람표 · 명령어 65종 · 고속모드 · 3D · 견적 엑셀 · QR 공유) · **다온TV** v2(18채널 통합 · 2,302편) · **숨은돈레이더** v1.0.0(공식 창구 30곳) · **혼자회생** v1.0.0(서류 47항목) · **전국유소년농구대회** v11(대회 355개 · 결승 영상 165편) · **에어산출 PRO** v4.0
- **떠나YO 패밀리 6개국** — 떠나YO v15(3,202건) · DepartYO(232) · たびYO(4,049) · ReiseYO(1,094) · GoYO UK(312) · RoamYO(153) = 실측 특가 합계 9,042건
- **룩북ON** v34 — AI 오리지널 1,133장 + 인물·패션 화보 16,589장 = 합계 17,722장
- **운명(運命)** v20.5.3 — 4개국(KO/EN/JA/HI) · 조선 천문도 아우라
- **게임 3종 등재** — 모찌 캣 머지(11단계 · 20스테이지) · 별빛 용병단 v3.7.1(12종 · 100단계) · 스팟ON(24스테이지 · 240곳)
- **다온TV 18개 채널 (합계 2,302편)** — 사건파일 285 · 영화파일 186 · 춤쌤 163 · 먹방파일 160 · 홈런파일 159 · 낚시파일 149 · 썰파일 149 · 여행파일 148 · 꿀잼파일 138 · 웹툰파일 100 · 탐정추적파일 98 · 야구쌤 96 · 농구쌤 95 · 단편만화파일 76 · 사이다썰 76 · 어른의 상담실 76 · 불륜썰 74 · 명탐정파일 74
- **삭제된 앱 미포함** — 아키ON · 언더룩 · 고전만화방 · 이니셜랩 · 화이트해커 · 천검기 · 실패작 게임 4종(타일ON · 네온 아머 웨이브 · 아레나ON · 스트라이크ON)

## 앱 정보 갱신 방법

> `en/index.html`은 `index.html`의 구조·`data-ko`/`data-en` 쌍을 그대로 재사용해 만든 영문 프리렌더입니다. 문구를 고칠 때는 두 파일을 함께 맞춰 주세요(구조·문구를 바꿨다면 `en/index.html`도 같은 내용으로 갱신).

앱 목록·소개·링크는 `index.html`의 `.flag-card`(대표 앱)와 `.app-card`(전체 앱), `.eco-cluster`(생태계 클러스터)에 정적으로 들어 있습니다.
앱을 추가·수정할 때는 다음을 함께 맞춰 주세요.

1. `assets/apps/<slug>.png` — 앱 아이콘(정사각형 128×128) 추가
2. `index.html` / `en/index.html` — 해당 카드의 `href`(라이브 URL), `data-cat`, `data-id`, `data-search`, `data-ko`/`data-en` 문구 수정
3. 탭 옆 개수(`.tab-count`)와 그룹 머리말(`.group-count`), 상태 숫자(`#resultCount` 초기값), 히어로 수치·메타·JSON-LD 갱신
4. `privacy.html` 이 열리는 앱이면 `#privacy` 섹션의 `.privacy-link` 추가
5. 생태계 클러스터에 넣을 앱이면 `.eco-cluster` 의 `data-focus`(쉼표로 구분한 `data-id`)에 추가

앱 라이브 주소 규칙: `https://kiyoung762-design.github.io/<slug>/`
개인정보처리방침 규칙: `https://kiyoung762-design.github.io/<slug>/privacy.html`

## AdMob app-ads.txt

- 게시자 ID: `pub-7932532790006409`
- 내용(1줄): `google.com, pub-7932532790006409, DIRECT, f08c47fec0942fa0`
- 공개 주소: `https://kiyoung762-design.github.io/daonsoft/app-ads.txt`
- 참고: GitHub Pages **프로젝트 사이트**라 도메인 루트(`https://kiyoung762-design.github.io/app-ads.txt`)가 아닌 저장소 루트의 `/daonsoft/app-ads.txt` 경로로 게시됩니다.

## 사업자·조직 정보 (개인정보 최소화 · 맨 아래 footer 1곳에만 최소 표기)

- 상호: 다온소프트 (DAONSOFT) · 개인사업자
- 대표자: 김기영
- 사업자등록번호: 428-17-02859
- 통신판매업 신고번호: 제 2026-광주광산-1025 호
- D-U-N-S: 696454223
- 소재지(KO): 광주광역시 광산구
- 소재지(EN): Gwangsan-gu, Gwangju, Republic of Korea
- 문의 채널: 각 앱 내 `문의하기` · Google Play 스토어 개발자 문의 채널 (이메일 주소는 비공개)

> Google Play 조직 계정 등록(2026-12-26) 심사관 확인용 **공식 조직 웹사이트**.
> 2026-12-31 개인정보 최소화: 개인 휴대폰 번호와 상세 주소(도로명·동·호수·우편번호)는 홈페이지에서 완전히 삭제했습니다.
> 사업자 법적 표기(상호·사업자등록번호·통신판매업·D-U-N-S·대표·광주광역시 광산구)는 맨 아래 footer 한 곳에만 작게 유지하고,
> ABOUT·CONTACT·JSON-LD·meta/OG 에는 대표자 실명·지역명을 넣지 않습니다. 이메일 주소는 홈페이지·소스·README 어디에도 노출하지 않으며, 문의는 각 앱 내 `문의하기` 또는 Google Play 스토어 개발자 문의 채널로 안내합니다.

## 배포

`main` 브랜치 루트에 푸시하면 GitHub Pages가 자동으로 게시합니다.

```bash
gh api repos/kiyoung762-design/daonsoft/pages --jq '.html_url'   # 배포 상태 확인
```

© 2026 다온소프트 (DAONSOFT). All rights reserved.
