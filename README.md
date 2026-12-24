# 다온소프트 (DAONSOFT) — 공식 홈페이지

> 거창하진 않습니다. 하지만 필요한 건 다 있습니다.

다온소프트의 공식 회사 홈페이지입니다. 별도 빌드 도구 없이 동작하는 정적 사이트로, GitHub Pages에서 바로 서비스합니다.

- 라이브: <https://kiyoung762-design.github.io/daonsoft/>
- 영문 전용: <https://kiyoung762-design.github.io/daonsoft/en/>
- 저장소: `kiyoung762-design/daonsoft` (public, GitHub Pages — `main` / root)

## 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 홈페이지 본문 (한국어 기본 · 히어로 · 대표 앱 · 전체 앱 · 회사 소개 · 개인정보처리방침 · 문의·사업자 정보 · 푸터) |
| `en/index.html` | **영문 전용 진입 페이지** (`/en/`) — 첫 로딩부터 100% 영문(정적 HTML에 영문 미리 렌더), `html lang="en"`, 영문 title/OG/canonical, 자산은 `../assets/`·`../styles.css`·`../app.js` 공유 |
| `styles.css` | 디자인 시스템 (화이트 · 딥 네이비 `#0f172a` · 사파이어 블루 `#1d4ed8` · 시안 민트 `#06b6d4`) |
| `app.js` | `KO/EN` 전환, 앱 카테고리 탭·검색, 이메일 복사, 모바일 내비게이션, 스크롤 상태 |
| `assets/logo-combo.png` | 공식 CI 가로형 콤보 (히어로, KO) |
| `assets/logo-kr.png` / `assets/logo-en.png` | 한글·영문 가로형 CI |
| `assets/symbol-d.png` | 단독 D 심볼 (헤더·푸터 마크) |
| `assets/favicon.png`, `favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png` | 파비콘·터치 아이콘 |
| `assets/og-daonsoft.png` | Open Graph / Twitter 대표 이미지 (1200×630) |
| `assets/apps/<slug>.png` | 각 앱 아이콘 128×128 (39개) |
| `.nojekyll` | GitHub Pages Jekyll 처리 비활성화 |

## 로컬에서 보기

```bash
# 저장소 루트에서
python3 -m http.server 8000
# http://localhost:8000/
```

## 주요 기능

- **공식 슬로건** — 히어로 첫 줄 · 메타/OG description · 푸터 브랜드 한 줄에 반영
  - KO: `거창하진 않습니다. 하지만 필요한 건 다 있습니다.`
  - EN: `Nothing grandiose. Just everything you need.`
- **KO / EN 토글** — 헤더·소개·앱 39종 설명·사업자 정보·푸터가 전환되고, 선택 언어는 브라우저에 기억됩니다 (`localStorage: daonsoft-lang`).
- **영문 전용 주소 `/en/`** — JS 리다이렉트 없이 첫 화면부터 100% 영문으로 열리는 별도 진입 페이지(Google Play 심사관·해외 방문자용). `en/index.html`의 `KO` 버튼은 `../`(한국어 메인)로 이동하고, 한국어 메인은 `?lang=en` 파라미터로도 영문 표시됩니다. `hreflang`(`ko` ↔ `en` → 상호 연결, `x-default` → `/`) 설정 포함.
- **대표 앱 6종** — 서식왕 · 세모판 · 사운드ON · 루미 (LUMI) · 급똥 · 현장견적 PRO
- **전체 앱 39개** — 카테고리 탭(`전체` / `대표·업무` / `생활·유틸` / `글로벌` / `영상·재미`) + 실시간 검색
- **개인정보처리방침** — `privacy.html` 이 실제로 열리는(HTTP 200) 앱 23종만 링크
- **문의** — `kiyoung762@gmail.com` (`mailto:` + 원클릭 복사 버튼)
- **접근성** — 시맨틱 마크업, 키보드 포커스, `aria-*`, `prefers-reduced-motion` 대응

## 최신 반영 현황 (2026-12-24)

- **서식왕** 16,117종 · **세모판** 109,652건 · **고기없소** 46,919곳 · **산타박스** 1,070건
- **급똥** — 화장실 34,249곳 · 약국 21,814곳 · 로또 4,641곳
- **루미 (LUMI)** — 옛 레트로ON에서 브랜드명 갱신 (60fps GPU 카메라 · 비밀저장소 · 온디바이스 AI 스튜디오 4종)
- **신규 3종** — 차밥(`fuel-on`) · 운명(運命)(`saju-on`) · 담생(來生)(`damsaeng`)
- **영상모음 최신 편수** — 사건파일 225 · 영화파일 164 · 춤쌤 139 · 먹방파일 110 · 홈런파일 109 · 낚시파일 109 · 썰파일 109 · 여행파일 108 · 꿀잼파일 98 (그 외 형제 5종 76편)
- **게임 5종**(모찌 캣 머지 · 네온 아머: 웨이브 · 스팟ON · 아레나ON · 스트라이크ON)은 기영님 등록 보류 지시에 따라 **미노출 유지**

## 앱 정보 갱신 방법

> `en/index.html`은 `index.html`의 구조·`data-ko`/`data-en` 쌍을 그대로 재사용해 만든 영문 프리렌더입니다. 문구를 고칠 때는 두 파일을 함께 맞춰 주세요(구조·문구를 바꿨다면 `en/index.html`도 같은 내용으로 갱신).

앱 목록·소개·링크는 `index.html`의 `.flag-card`(대표 앱)와 `.app-card`(전체 앱)에 정적으로 들어 있습니다.
앱을 추가·수정할 때는 다음을 함께 맞춰 주세요.

1. `assets/apps/<slug>.png` — 앱 아이콘(정사각형 128×128) 추가
2. `index.html` — 해당 카드의 `href`(라이브 URL), `data-cat`, `data-search`, `data-ko`/`data-en` 문구 수정
3. 탭 옆 개수(`.tab-count`)와 상태 숫자(`#resultCount` 초기값) 갱신
4. `privacy.html` 이 열리는 앱이면 `#privacy` 섹션의 `.privacy-link` 추가

앱 라이브 주소 규칙: `https://kiyoung762-design.github.io/<slug>/`  
개인정보처리방침 규칙: `https://kiyoung762-design.github.io/<slug>/privacy.html`

## 사업자·조직 정보 (표기 그대로 유지 · Google Play 조직 계정 / D-U-N-S 일치)

- 상호: 다온소프트 (DAONSOFT) · 개인사업자
- 대표자: 김기영 (Giyeong Kim)
- 사업자등록번호: 428-17-02859
- 통신판매업 신고번호: 제 2026-광주광산-1025 호 (신고기관: 전남광주통합특별시 광산구 · 2026-12-21)
- D-U-N-S: 696454223
- 소재지(KO): 광주광역시 광산구 수등로258번길 10, 104동 1203호
- 소재지(EN): 104-1203, 10 Sudeung-ro 258beon-gil, Gwangsan-gu, Jeonnam-Gwangju, 62300, Republic of Korea
- 공식 이메일: kiyoung762@gmail.com
- 공식 전화: +82 10-3603-1800

> Google Play 조직 계정 등록(2026-12-26) 심사관 확인용 **공식 조직 웹사이트**. 영문 상호·주소·대표자·전화는 D-U-N-S 기록과 한 글자도 다르지 않게 유지합니다.

## 배포

`main` 브랜치 루트에 푸시하면 GitHub Pages가 자동으로 게시합니다.

```bash
gh api repos/kiyoung762-design/daonsoft/pages --jq '.html_url'   # 배포 상태 확인
```

© 2026 다온소프트 (DAONSOFT). All rights reserved.
