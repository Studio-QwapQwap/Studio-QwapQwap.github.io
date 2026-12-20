---
title: '낫아웃 (Not Out)'
englishTitle: 'NOT OUT'
subtitle: '고교 야구선수 육성과 KBO 기반 프로 구단 운영(GM)을 하나의 세계로 잇는 야구 시뮬레이션 게임'
summary: '전국 91개 고교 야구부 육성부터 1·2·3군 프로 구단 운영까지 연결된 웹·PWA·데스크톱 야구 시뮬레이션. v2.53+까지 지속 업데이트하며 Blender 5.3 · Three.js 기반 실제 9개 구장 3D 모델과 17-본 스킨드 3D 선수 그래픽을 통합하고 있습니다.'
category: 'game'
status: 'released'
featured: true
featuredOrder: 1
featuredTag: '01 · 실제 출시 및 지속 업데이트'
showcase: true
showcaseOrder: 1
showcaseBadge: '무료 웹 야구 게임 · 바로 플레이'
showcasePitch: '전국 91개 고교 야구부에서 선수를 직접 키우고, 드래프트를 거쳐 KBO 구단까지 굴려볼 수 있다요! 실제 9개 구장 3D 경기장까지 들어가는 중이라 더 생생하다요~ 설치 없이 한 판 해보시라요!'
ctaLabel: '바로 플레이'
ctaHref: 'https://not-out.studio-qwapqwap.workers.dev/#/'
ctaExternal: true
seoTitle: '낫아웃 (Not Out) - 무료 웹 야구 선수 육성 & KBO GM 시뮬레이션 | 스튜디오 쾁쾁'
seoDescription: '설치 없이 브라우저에서 바로 즐기는 고교야구 선수 육성 & KBO 구단 운영(GM) 시뮬레이션 게임. 스튜디오 쾁쾁에서 무료로 플레이하세요.'
ogTitle: '낫아웃 (Not Out) - 무료 웹 야구 시뮬레이션'
ogDescription: '전국 91개 고교 야구부부터 KBO 구단 운영까지, 설치 없이 바로 플레이!'
ogImage: '/images/banners/not-out.jpg'
ogImageAlt: '낫아웃 (Not Out) — 고교 야구선수 육성 & KBO 구단 운영 웹 시뮬레이션 게임 배너'
order: 1
period: '2025 — 현재 (v2.53+ 운영 중)'
team: '개인 개발 · 스튜디오 쾁쾁'
roles:
  - '게임 시스템·밸런스 설계'
  - '프런트엔드·시뮬레이션 엔진 개발'
  - 'Blender 3D 구장/선수 · Three.js 렌더러'
  - 'Cloudflare Workers/D1 운영 · 텔레메트리 분석'
stack:
  - 'React 19'
  - 'TypeScript'
  - 'Vite'
  - 'Three.js'
  - 'Blender 5.3 (GLB)'
  - 'Zustand'
  - 'Dexie (IndexedDB)'
  - 'Cloudflare Workers'
  - 'Cloudflare D1'
  - 'Electron'
  - 'PWA'
highlights:
  - '고교 육성(91개교) → 신인 드래프트 → 프로 GM 세계관 연동'
  - 'Blender 5.3 · Three.js 기반 실제 9개 프로 구장 3D 모델 및 17-본 스킨드 3D 선수(비WebGL SVG 폴백)'
  - '서버 HMAC-SHA256 서명 기반 .notout 밀봉 세이브 및 D1 코호트 텔레메트리 구축'
accent: '#10b981'
cover: '/images/banners/not-out.jpg'
coverStyle: 'photo'
monogram: 'NO'
demoUrl: 'https://not-out.studio-qwapqwap.workers.dev/#/'
---

## 1. 프로젝트 개요

**낫아웃(Not Out)**은 한국 고교야구 **선수 육성**과 한국 프로야구 기반 **구단 운영(GM)**을 하나의 세계관으로 연결한 야구 시뮬레이션 게임입니다. 설치 없이 브라우저에서 바로 플레이할 수 있으며, PWA 오프라인 실행과 Electron 데스크톱 빌드까지 지원합니다.

## 2. 개발 배경

기존 야구 시뮬레이션 게임은 선수 개인 커리어와 구단 경영이 분리되어 있거나, 한국 고교야구·KBO 특유의 학사일정, 전국대회, 퓨처스/3군, 군 복무(상무), FA 보상 규정을 깊이 있게 다루지 못하는 경우가 많았습니다. **"내가 3년간 키운 고교 선수가 실제 프로 구단 신인 드래프트에 등장해 리그의 역사를 써 내려가는 경험"**을 웹에서 가볍고도 밀도 있게 구현하고자 프로젝트를 시작했습니다.

## 3. 주요 기능

- **고교 선수 육성 모드**: 전국 91개 고교 야구부와 학교별 유니폼·모자 디자인, 하루 3타임(오전/오후/야간) 선택, 5대 전국대회·전국체전, 투수·야수·투타겸업 포지션, 13명과의 인연 이벤트, 3학년 신인 드래프트 연동.
- **프로 구단 운영(GM) 모드**: 1군 10팀 · 퓨처스 12팀 · 구단별 3군(재활/잔류) 완전 조직, 단장·감독·통합 역할 분리와 업무 위임, 투구 단위 자체 물리 엔진, FA·2차 드래프트·연봉 협상·경쟁균형세·외국인/아시아쿼터·26개 코칭스태프 직책.
- **Blender 5.3 + Three.js 3D 경기 중계 그래픽 (v2.53.5 작업 중)**: 실제 9개 프로 구장(잠실·고척돔·문학·수원·대전·대구·사직·창원·광주)을 Blender 스크립트로 제작한 3D `.glb` 모델과 단일 스킨드 메쉬·17-본 아머처 3D 선수·장비·야구공을 Three.js로 렌더링. 비WebGL 환경이나 로드 전에는 기존 SVG 필드로 끊김 없이 폴백.
- **전담 비서 · 전력 분석 · 면담 시스템**: 경기 전 5개 영역 상대 전력 분석과 코칭스태프 전략 추천, 구단 관계자·선수 면담 및 약속 추적, 야구 용어 터치 도움말(`TermHint`).
- **안전한 기기 간 세이브 이동**: 전용 밀봉 포맷(`.notout`)과 Cloudflare Worker 서버 비밀키 HMAC-SHA256 서명을 통한 내보내기/불러오기.

## 4. 담당 역할

기획, 게임 밸런스 수식, UI/UX 디자인, 시뮬레이션 엔진 구현, Blender 3D 구장/선수 제작 및 Three.js 렌더러 통합, PWA/Electron 패키징, Cloudflare Workers·D1 텔레메트리 백엔드 구축, 출시 후 패치 운영까지 전 과정을 단독 수행했습니다.

## 5. 기술 스택

- **Client & 3D**: React 19, TypeScript, Vite, Three.js, Blender 5.3 (`GLB`), Zustand, React Router, Dexie(IndexedDB), PWA Service Worker
- **Edge & Data**: Cloudflare Workers, Cloudflare D1 (SQLite), HMAC-SHA256 무결성 검증 API
- **Desktop & QA**: Electron, Node `node:test` 기반 커리어/밸런스/디자인 토큰 자동화 테스트, Oxlint

## 6. 개발 성과

- **정식 출시 및 v2.53+ 지속 업데이트**: 출시 이후 플레이 패턴과 피드백을 바탕으로 1학년 과성장 보정, GM 4단계 튜토리얼, 모바일 390px 레이아웃 개선, 디자인 토큰 검사 확대, 3D 구장·선수 그래픽 고도화를 연속 배포하고 있습니다.
- **세이브 위변조 이중 방어**: 클라이언트 로컬 봉인(`saveSeal`)과 서버 HMAC-SHA256 서명, 학년·월별 능력치 상한 재계산을 적용해 통계 오염을 차단했습니다.
- **실측 텔레메트리 구축**: 3분 유휴 감지 플레이 타임 추적기와 `client_daily_visits` 코호트 쿼리를 구축해 모드별 이용 비중과 D1/D7 재방문율을 관측하며 개선 근거로 활용하고 있습니다.

## 7. 시연 및 참고 링크

- 라이브 서비스: [낫아웃 바로 플레이하기](https://not-out.studio-qwapqwap.workers.dev/#/)
- 참고 Dev Log: [3D 구장·17-본 스킨드 선수 통합기](/devlog/not-out-3d-stadiums-and-skinned-players) · [.notout 무결성 검증과 D1/D7 텔레메트리](/devlog/not-out-save-integrity-and-telemetry)
