# 야구 단장실 - 내 사이트로 배포하기

이 폴더(`site`)만 올리면 누구나 주소로 접속해서 게임할 수 있어요. claude.ai 로그인은 필요 없어요.

| 파일 | 역할 |
|---|---|
| index.html | 게임 본체 |
| config.js | Firebase 설정 (온라인 랭킹·구글 로그인용, 선택) |
| firebase-adapter.js | 게임과 Firebase를 이어주는 코드 (수정할 필요 없음) |
| firestore.rules | Firebase 보안 규칙 (Firebase 콘솔에 붙여넣기) |
| robots.txt | 검색엔진 수집 허용 |

## 1단계: 사이트 올리기 (5분, 무료)

### 방법 A. Netlify Drop (가장 쉬움)
1. https://app.netlify.com/drop 접속
2. `site` 폴더를 통째로 끌어다 놓기
3. `https://무작위이름.netlify.app` 주소가 바로 생김
4. 무료 가입 후 Site settings → Change site name 에서 `baseball-gm` 같은 이름으로 바꾸기

### 방법 B. GitHub Pages
1. GitHub에서 새 저장소(public) 만들기
2. `site` 폴더 안의 파일들을 업로드
3. Settings → Pages → Branch를 `main` / `/(root)` 로 저장
4. `https://내아이디.github.io/저장소이름/` 주소가 생김

여기까지만 해도 게임은 완전히 돌아가요. 저장은 각자 브라우저에 돼요.

## 2단계: 온라인 랭킹 + 구글 로그인 켜기 (선택, 무료)

1. https://console.firebase.google.com 에서 프로젝트 만들기 (Google Analytics는 꺼도 됨)
2. **Authentication** → 시작하기 → 로그인 방법에서 **익명** 과 **Google** 사용 설정
3. Authentication → 설정 → **승인된 도메인**에 내 사이트 주소 추가 (예: `baseball-gm.netlify.app`)
4. **Firestore Database** → 데이터베이스 만들기 → 위치 `asia-northeast3 (서울)` → 프로덕션 모드
5. Firestore → **규칙** 탭에 `firestore.rules` 내용을 그대로 붙여넣고 게시
6. 프로젝트 설정(톱니바퀴) → 내 앱 → 웹 앱(`</>`) 추가 → 나오는 `firebaseConfig`의 값을 `config.js`에 복사
   ```js
   window.GM_FIREBASE = {
     apiKey: "AIza...",
     authDomain: "내프로젝트.firebaseapp.com",
     projectId: "내프로젝트",
     appId: "1:123:web:abc"
   };
   ```
7. 바뀐 `config.js`를 포함해 다시 올리기 (Netlify는 Deploys 탭에 폴더를 다시 끌어다 놓기)

이제 접속자 모두가 같은 명예의 전당에서 경쟁하고, 구단 운영 탭의 "구글로 로그인"으로 다른 기기에서도 이어서 할 수 있어요.
Firebase 무료 요금제(Spark)로 하루 수천 명 정도는 충분해요.

## 3단계: 검색에 나오게 하기 (선택)

- **구글**: https://search.google.com/search-console → 속성 추가 → 내 주소 입력 → 안내대로 소유 확인 (HTML 태그 방식이면 `index.html`의 `<head>` 안에 받은 `<meta>` 한 줄 추가)
- **네이버**: https://searchadvisor.naver.com → 사이트 등록 → 같은 방식으로 소유 확인 → "웹 페이지 수집" 요청
- 검색 결과에 실제로 뜨기까지는 며칠~몇 주 걸려요.

## 참고
- claude.ai 버전과 이 사이트 버전은 저장과 랭킹이 서로 따로예요. 지금 claude.ai에서 하던 게임은 구단 운영 탭의 "저장 코드 복사"로 코드를 복사한 뒤, 사이트의 같은 칸에 붙여넣고 "불러오기"를 누르면 옮겨져요.
- 게임 원본은 `src/game.html`이에요. 고친 뒤 `python3 build.py`를 실행하면 사이트용 `index.html`이 새로 만들어지고, 올리면(push) 1~2분 뒤 사이트에 반영돼요.
