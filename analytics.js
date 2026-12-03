/* Google 애널리틱스: config.js의 GM_GA_ID가 있을 때만 켜집니다. 게임 이벤트(game_start, play_session, season_complete)를 보냅니다. */
(function(){
  var id = window.GM_GA_ID;
  if (!id) return;
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id);
  window.gmTrack = function(name, params){ gtag('event', name, params || {}); };
})();
