/* 야구 단장실 사이트 설정
   온라인 랭킹과 구글 로그인 저장을 쓰려면 Firebase 프로젝트의 웹 앱 설정값을 아래에 붙여넣으세요.
   비워 두면 게임은 그대로 되고, 저장은 이 브라우저에만 됩니다 (랭킹은 꺼짐).
   ※ 이 값들은 공개되어도 괜찮은 값입니다. 보안은 firestore.rules가 담당합니다. */
window.GM_FIREBASE = {
  apiKey: "AIzaSyAnGHWt8TNqYSS2faVaiPEGPyVRfGj8FYA",
  authDomain: "baseball-gm-8dbe2.firebaseapp.com",
  projectId: "baseball-gm-8dbe2",
  storageBucket: "baseball-gm-8dbe2.firebasestorage.app",
  messagingSenderId: "1097093211728",
  appId: "1:1097093211728:web:628b77749b911eb71cd355"
};

/* 방문자 통계 (Google 애널리틱스 측정 ID, 예: "G-ABC123XYZ"). 비워 두면 통계를 모으지 않습니다. */
window.GM_GA_ID = "G-5WZLP4JZ3G";
