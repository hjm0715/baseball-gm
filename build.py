# src/game.html(원본, claude.ai 버전)로 index.html(사이트 버전)을 만듭니다. 게임 수정은 src/game.html에서 하고 이 스크립트를 실행하세요.
import os,hashlib,time
d=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(d,'src','game.html'),encoding='utf-8').read()
rep=[
 ('claude.ai에 로그인하지 않았거나 클라우드 저장을 쓸 수 없어서, 이 브라우저에만 저장돼요.','온라인 저장을 쓸 수 없어서, 이 브라우저에만 저장돼요.'),
 ('claude.ai에 로그인하면 게임이 계정에 저장돼서 다른 기기에서도 이어서 할 수 있어요.','게임은 자동으로 저장돼요. 구단 운영 탭에서 구글로 로그인하면 다른 기기에서도 이어서 할 수 있어요.'),
 ('claude.ai에 구글 계정 등으로 로그인한 상태라면, 어느 기기에서든 이 링크를 열어 같은 게임을 이어서 할 수 있어요. 세이브는 내 계정 전용이라 게임을 공유해도 다른 사람은 볼 수 없어요.','구글로 로그인하면 어느 기기에서든 같은 게임을 이어서 할 수 있어요. 로그인하지 않으면 이 브라우저에서만 이어집니다. 세이브는 나만 볼 수 있어요.'),
 ('랭킹은 claude.ai에 로그인하고 이 게임을 공유받은 사람끼리 볼 수 있어요. 지금은 로그인하지 않았거나 쓸 수 없는 환경이에요.','지금은 온라인 랭킹에 연결할 수 없어요. 잠시 후 다시 열어 주세요.'),
 ('기록을 올릴 권한이 없어요. 게임을 공유받을 때 "보기만 가능"보다 높은 권한이 필요해요.','기록을 올릴 권한이 없어요. 새로고침 후 다시 시도해 주세요.'),
 ('Claude 계정','온라인 계정'),
]
for a,b in rep:
    assert a in s,a[:40]
    s=s.replace(a,b)
VER=str(int(time.time()))
head='''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>야구 단장실 - KBO 스타일 야구 단장 시뮬레이션 게임</title>
<meta name="description" content="내가 프로야구 구단 단장이 되어 FA 영입, 트레이드, 외국인 선수, 신인 드래프트, 감독 계약까지 직접 운영하는 무료 웹 야구 단장 게임. 다른 단장들과 명예의 전당 랭킹을 겨뤄 보세요.">
<meta name="keywords" content="야구 게임, 야구 단장 게임, KBO 게임, 프로야구 매니지먼트, 단장 시뮬레이션, 웹게임">
<meta property="og:type" content="website">
<meta property="og:title" content="야구 단장실 - 내가 만드는 프로야구 구단">
<meta property="og:description" content="FA, 트레이드, 드래프트, 감독 계약까지. 구단주에게 잘리지 않고 왕조를 세워 보세요.">
<meta name="google-site-verification" content="9ZmrHLt9TmBhDECnWChvobTRk0gwQt_MeZTBHHliSsw" />
<link rel="canonical" href="https://hjm0715.github.io/baseball-gm/">
<meta property="og:url" content="https://hjm0715.github.io/baseball-gm/">
<meta name="theme-color" content="#0b2a5b">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%E2%9A%BE%3C/text%3E%3C/svg%3E">
<script src="config.js?v='''+VER+'''"></script>
<script src="firebase-adapter.js?v='''+VER+'''"></script>
<script src="analytics.js?v='''+VER+'''"></script>
<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>
</head>
<body>
'''
s=s.replace('<title>야구 단장실</title>\n','',1)
open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(head+s+'\n</body>\n</html>\n')
import re,json
mv=re.search(r"const APP_VER='([^']+)'",s);mt=re.search(r"\{v:'[^']+',d:'[^']*',t:'([^']*)'",s)
open(os.path.join(d,'version.json'),'w',encoding='utf-8').write(json.dumps({'v':mv.group(1) if mv else VER,'t':mt.group(1) if mt else ''},ensure_ascii=False))
print("index.html 생성 완료",len(s))
