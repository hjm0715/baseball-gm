# 야구 단장실 — 작업 인수인계

KBO 스타일 야구 단장 시뮬레이션 웹게임. 사이트: https://hjm0715.github.io/baseball-gm/

## 작업 규칙 (꼭 지킬 것)

- 사용자와는 **한국어**로 대화한다.
- **업데이트 내역(changelog)은 짧은 한 줄씩만.** 무엇이 바뀌었는지만 쓰고 세부 수치나 원리는 유저에게 알려주지 않는다.
  > "뭐가 변경 되었는지만 알려주고 유저들한테 세세한 내용을 알려주지마 업데이트시"
- **유저 전용 난이도 장치는 넣지 않는다.** 밸런스 변경은 리그 전체(AI 구단 포함)에 똑같이 적용한다. 목표는 "우승이 어렵게"이다.
  > "난이도 장치는 넣지마 그냥 우승이 어렵게만 만들면 돼"
- 커밋 작성자는 `hjm0715 <hjm0715@users.noreply.github.com>`. 개인 이메일은 어디에도 쓰지 않는다.
- 커밋 메시지, 코드, 문서에 AI 모델명을 넣지 않는다.
- 사용자를 대신해 외부 서비스에 글을 올리지 않는다.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `src/game.html` | **게임 원본** (HTML·CSS·JS 한 파일, 약 780KB). 수정은 여기서만 한다. claude.ai 아티팩트 버전과 같은 파일. |
| `build.py` | `src/game.html` → `index.html`(사이트용), `version.json`, `sitemap.xml` 생성. claude.ai 전용 문구를 사이트용으로 바꾼다. |
| `index.html` | 빌드 결과물. 직접 수정하지 않는다. |
| `config.js`, `firebase-adapter.js`, `firestore.rules` | 사이트 버전의 구글 로그인·클라우드 저장·랭킹(Firebase) |
| `analytics.js`, `sw.js`, `manifest.webmanifest` | 방문 통계, 서비스워커, PWA |
| `dev/` | 테스트 스크립트 (Playwright). 아래 참고 |

`build.py`의 치환 목록(`rep`)에 있는 문구를 `src/game.html`에서 바꾸면 빌드가 assert로 멈춘다. 그때는 `rep`도 같이 고친다.

## 코드 구조 (src/game.html)

- 바닐라 JS. 전역 상태 `S`(세이브 전체)와 화면 상태 `ui`.
- 화면의 모든 버튼은 `data-act` / `data-arg` 속성 → `act(a,v)`의 큰 `switch`에서 처리.
- `commit()` = 저장 + 다시 그리기. `news()` = 뉴스 추가(최근 40개 유지).
- 세이브는 `localStorage`(`LS_KEY`), claude.ai에서는 클라우드 저장, 사이트에서는 Firebase.
- 세이브 구조를 바꿀 때는 기존 세이브용 마이그레이션 플래그를 둔다(예: `S.dev1`).
- 테스트용 접근자 `window.__gm` (`__gm.S`로 상태 확인).
- 주요 흐름: `startSeason` → `simDay`(시즌) → 포스트시즌 → `enterReview`(구단주 평가) → 오프시즌(`doOff`: FA → `closeFA` → 2차 드래프트 → 신인 드래프트) → `newSeason`.

### 버전 / 업데이트 내역
- `const APP_VER='2026.12.18-122';` — 날짜 + 일련번호. 업데이트마다 번호를 올린다.
- 업데이트 내역 배열 맨 위에 새 항목을 추가한다:
  `{v:'2026.12.18-122',d:'12월 18일',t:'제목',items:['한 줄','한 줄']},`

## 수정하는 방법

1. 수정 전에 `src/game.html`을 백업해 둔다.
2. 큰 수정은 파이썬 스크립트로 정확한 문자열 치환을 하고, 각 치환이 정확히 n번 일어났는지 assert한다.
   ```python
   def R(a,b,n=1):
       global s; assert s.count(a)==n,(s.count(a),a[:60]); s=s.replace(a,b)
   ```
3. `APP_VER`를 올리고 업데이트 내역에 한 줄을 추가한다.
4. 테스트 → 배포.

## 테스트 (dev/)

Playwright(chromium)가 필요하다: `npm i playwright` 후 `npx playwright install chromium` (환경에 따라 이미 설치돼 있을 수 있음).

```bash
cd dev
python3 mkeco.py      # src/game.html로 teco.html 생성 (디버그 접근자 추가, 경질 끔)
node t59b.js          # 회귀 테스트: 실제 게임으로 2개 구단 x 3시즌. 마지막 줄이 "errors []"여야 한다
```

- `t59b.js`는 경질 없는 원본으로 돈다. 아무것도 안 하는 팀이 중간에 "fired"로 끝나는 건 정상이다.
- 나머지는 `teco.html`로 도는 기능별 테스트:
  - `tmia.js` FA 미아 유지
  - `tdev.js` 육성선수 / 시즌 리포트
  - `tult.js` 구단주 최후통첩
  - `tfin2.js` 재정(운영자금) 흐름
  - `tcomp3.js` FA 보상 선택
  - `tret.js` 해외 복귀 요구 조건
  - `toff.js` 오프시즌
  - `trestore.js` 단장 경력 복구 → 되돌리기 (직접 trest.html 생성)
- 팝업 처리: "건너뛰기" 버튼을 누르고 `[id*=upd]`(업데이트 안내)를 지운다.
- 시뮬레이션 버튼은 `data-act=sim`, `data-arg` 1/6/25/999.

## 배포

```bash
python3 build.py
git add -A
git -c user.name=hjm0715 -c user.email=hjm0715@users.noreply.github.com commit -m "v123: 내용"
git push origin main
```

푸시하면 GitHub Pages가 자동 배포한다(`gh api 'repos/hjm0715/baseball-gm/actions/runs?per_page=1'`로 완료 확인).
claude.ai 아티팩트 버전이 있다면 `src/game.html`로 같이 업데이트한다. 아티팩트는 게시판 db, 로그인 사용자(user), 파일 저장(downloads) 기능을 쓴다.

## 최근 변경 이력 (v115~v122)

- **v115** 2차 드래프트 보호선수 수: 팀별 대상자의 75%(최소 8, 최대 35). 연차는 `sd2Yr()`로 계산.
- **v116** 육성선수 제도(`dev*` 함수, 팀당 최대 15명, 30일 후 정식 등록) + 시즌 리포트 이미지(`rep*`, 1080x1350 캔버스).
- **v117** 구단주 최후통첩(`ult*`): 시즌 중 경질 전에 최소 10일 앞서 경고 팝업.
- **v118** 재정: 모기업 지원금 분할 지급(40% 선지급 + 일할), 관중 수입 상향, 운영 탭에 예상 손익(`finProj`).
- **v119** FA 보상 선택이 자동 처리되던 오류 수정: 홈 화면에서 보상선수/보상금을 고르기 전엔 새 시즌 진행 불가.
- **v120** 해외 복귀 선수 조건을 "N년 총액 X (연평균 Y)"로 표시(`termTxt`).
- **v121** 해외 복귀 요구 연봉 하향(`retSal`).
- **v124** 선발 휴식(`spRest`): 마지막 등판(30구+) 후 2일 이하 선발 불가, 3일 성적 x0.72·투구수 -30, 4일 x0.92·-10. 포스트시즌 포함. 홈 선발 옆 '⏳ 휴식 N일' 태그. 테스트 `dev/trest_sp.js`.
- **v123** 단장 경력 복구: 계정에 진행 중인 게임이 있으면 시작 화면에서 복구 카드 숨김, 경고 강화, 홈에 '복구 전 게임으로 되돌리기' 카드(계정 백업 또는 이 기기 백업).
- **v122** 시즌 시작 때 FA 미아가 삭제되던 오류 수정: 국내 FA는 OVR 40 이상 최대 80명 유지, 외국인 후보만 30명으로 정리. 제안이 없으면 5일마다 몸값 하락(시즌 중 최대 70%).

## 미결 아이디어 (사용자 답변 없음)

- 경질되지 않은 커리어 기록도 게시판(명예의 전당)에 남기기
- 2차 드래프트 보호선수 수를 고정 35명에 가깝게 되돌릴지
