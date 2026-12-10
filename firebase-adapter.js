/* Firebase(Firestore + 익명/구글 로그인)를 게임이 쓰는 저장소 인터페이스로 연결합니다. */
(function(){
  var cfg = window.GM_FIREBASE;
  if (!cfg || !cfg.apiKey || !cfg.projectId) return;
  var V = '10.12.2', B = 'https://www.gstatic.com/firebasejs/' + V + '/';
  var ready = null;
  function load(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
  function init(){
    if (ready) return ready;
    var libs = (window.firebase && window.firebase.firestore) ? Promise.resolve()
      : load(B+'firebase-app-compat.js').then(function(){return Promise.all([load(B+'firebase-auth-compat.js'),load(B+'firebase-firestore-compat.js')]);});
    ready = libs.then(async function(){
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      var auth = firebase.auth();
      var user = await new Promise(function(r){var un=auth.onAuthStateChanged(function(u){un();r(u);});});
      if (!user) user = (await auth.signInAnonymously()).user;
      window.gmSiteUser = {google: !user.isAnonymous, name: user.displayName || ''};
      return {fs: firebase.firestore(), uid: user.uid};
    });
    return ready;
  }
  function wrapDoc(d){return {exists:d.exists,id:d.id,data:function(){return d.data();}};}
  function col(fs, path){
    var c = fs.collection(path);
    return {
      doc: function(id){var r=c.doc(id);return {
        get: async function(){return wrapDoc(await r.get());},
        set: function(d){return r.set(JSON.parse(JSON.stringify(d)));},
        delete: function(){return r.delete();}
      };},
      top: async function(field, n){var q=await c.orderBy(field,'desc').limit(n).get();return {docs:q.docs.map(wrapDoc)};},
      onSnapshot: function(next, err){return c.onSnapshot(function(s){next({docs:s.docs.map(wrapDoc)});}, function(e){if(err)err({code:(e&&e.code)||'error'});});}
    };
  }
  window.gmSiteLogin = async function(){
    try{
      await init();
      var p = new firebase.auth.GoogleAuthProvider(), auth = firebase.auth(), u = auth.currentUser;
      try{
        if (u && u.isAnonymous) await u.linkWithPopup(p); else await auth.signInWithPopup(p);
      }catch(e){
        if (e.code === 'auth/credential-already-in-use' && e.credential) {
          // 게스트로 올라간 랭킹 기록은 지우고 구글 계정으로 옮겨 감 (게임은 이 기기에 남아 있어 로그인 후 다시 올라감)
          try{ if (u && u.isAnonymous) await firebase.firestore().collection('board').doc(u.uid).set({gm:'',moved:true,updated:Date.now()}); }catch(_){}
          await auth.signInWithCredential(e.credential);
        }
        else throw e;
      }
      location.reload();
    }catch(e){
      var c = e && e.code || '';
      if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return;
      if (c === 'auth/popup-blocked') { alert('브라우저가 로그인 창을 막았어요. 주소창 오른쪽의 팝업 차단 아이콘을 눌러 이 사이트의 팝업을 허용한 뒤 다시 눌러 주세요.'); return; }
      if (c === 'auth/network-request-failed') { alert('인터넷 연결이 불안정해서 로그인하지 못했어요. 잠시 후 다시 시도해 주세요.'); return; }
      if (c === 'auth/unauthorized-domain') { alert('이 주소에서는 로그인이 허용되지 않았어요. 사이트 관리자에게 알려 주세요.'); return; }
      alert('구글 로그인에 실패했어요. (' + (c || (e && e.message) || e) + ')');
    }
  };
  window.gmSiteLogout = async function(){
    await init();
    await firebase.auth().signOut();
  };
  window.claude = {use: async function(n){
    try{
      var x = await Promise.race([init(), new Promise(function(_,rej){setTimeout(function(){rej(new Error('timeout'));},12000);})]);
      if (n === 'db') return {collection: function(p){return col(x.fs, p);}};
      if (n === 'user') return {id: async function(){return x.uid;}};
    }catch(e){ console.warn('Firebase 연결 실패', e); }
    return null;
  }};
})();
