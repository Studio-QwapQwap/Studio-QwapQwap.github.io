---
title: '테모아 (TaleMoa)'
englishTitle: 'TALEMOA'
subtitle: '오리지널 TRPG · 머더 미스터리 13편과 3D 주사위 세션 테이블을 브라우저에서 바로 즐기는 웹 플랫폼'
summary: 'TRPG 7편과 머더 미스터리 6편의 오리지널 시나리오를 탐색·등록·백업하고, 전용 5영역 세션 테이블과 순수 Canvas 60fps 3D 다면체 주사위 엔진으로 로그인 없이 바로 플레이하는 웹 플랫폼(v5.7)입니다.'
category: 'web-service'
status: 'released'
featured: false
showcase: true
showcaseOrder: 4
showcaseBadge: 'TRPG · 머더 미스터리 · 바로 플레이'
showcasePitch: '이야기를 모아, 세계를 연다요! 오리지널 TRPG 7편이랑 머더 미스터리 6편을 고르고, 3D 다면체 주사위가 데굴데굴 굴러가는 전용 세션 테이블에서 로그인 없이 바로 플레이해 보시라요~'
ctaLabel: '서고 열기'
ctaHref: 'https://studio-qwapqwap.github.io/talemoa/'
ctaExternal: true
seoTitle: '테모아 (TaleMoa) - TRPG · 머더 미스터리 시나리오 서고 & 3D 주사위 세션 테이블 | 스튜디오 쾁쾁'
seoDescription: '오리지널 TRPG 7편과 머더 미스터리 6편 시나리오를 탐색하고 Canvas 3D 다면체 주사위 세션 테이블에서 설치·로그인 없이 바로 플레이하는 웹 플랫폼 테모아(TaleMoa).'
ogTitle: '테모아 (TaleMoa) - TRPG · 머더 미스터리 온라인 플레이 플랫폼'
ogDescription: '오리지널 시나리오 13편, 5영역 세션 테이블, 순수 Canvas 3D 다면체 주사위 — 로그인 없이 브라우저에서 바로!'
ogImage: '/images/banners/talemoa.jpg'
ogImageAlt: '테모아 (TaleMoa) — Nocturnal Tabletop Archive TRPG 및 머더 미스터리 웹 플랫폼 배너'
order: 4
period: '2026 — v5.7 공개'
team: '개인 개발 · 오픈소스'
roles:
  - '서비스 기획 · Nocturnal Tabletop UI 디자인'
  - '오리지널 시나리오 13편 집필 · 데이터 구조화'
  - '순수 Canvas 60fps 3D 다면체 주사위 엔진 구현'
  - '전용 5영역 세션 테이블 · Web Audio 효과음 개발'
stack:
  - 'HTML5 / CSS3'
  - 'Vanilla JavaScript'
  - 'Canvas 3D Engine'
  - 'Web Audio API'
  - 'BroadcastChannel / LocalStorage'
  - 'GitHub Pages'
highlights:
  - 'TRPG 7편 · 머더 미스터리 6편 오리지널 시나리오 총 13편 서고 및 탐색·등록·JSON 백업/복구'
  - '외부 라이브러리 없이 구현한 60fps Canvas 3D 다면체 주사위 (d4·d6·d8·d10/d100·d12·d20)'
  - '결제·로그인·개인정보 수집 없는 프라이버시 우선 정적 웹 플랫폼 + 오픈소스 공개'
accent: '#c8a252'
cover: '/images/banners/talemoa.jpg'
coverStyle: 'photo'
monogram: 'TM'
demoUrl: 'https://studio-qwapqwap.github.io/talemoa/'
repoUrl: 'https://github.com/Studio-QwapQwap/talemoa'
---

## 1. 프로젝트 개요

**테모아 (TaleMoa)**는 **"이야기를 모아, 세계를 연다."**를 주제로 만든 브라우저 기반 **TRPG · 머더 미스터리 창작 및 온라인 플레이 플랫폼 (v5.7)**입니다. 직접 창작한 오리지널 시나리오 13편(TRPG 7편 · 머더 미스터리 6편)을 탐색·등록·보관할 수 있으며, 전용 5영역 세션 테이블에서 장르 규칙에 맞춰 설치나 로그인 없이 바로 플레이할 수 있습니다.

## 2. 개발 배경

TRPG와 머더 미스터리는 시나리오 탐색, 규칙 준비, 주사위·단서 정리 과정이 여러 도구로 흩어져 있어 처음 접하기 어렵습니다. 단순한 시나리오 목록 프로토타입에서 출발해, **시나리오 서고 → 보관함(JSON 백업/복구) → 전용 5영역 플레이 테이블 → 3D 주사위 및 효과음**까지 한 흐름으로 완성한 경량 정적 웹 플랫폼으로 발전시켰습니다.

## 3. 주요 기능

- **시나리오 서고 (`index.html`)**: 검색, 유형(TRPG/머더 미스터리)·장르·인원(1~10인)·방식 필터, 정렬, 사용자 시나리오 등록 및 스키마 검증, `localStorage` 저장과 JSON 백업·검사·미리보기 복구 지원.
- **전용 5영역 세션 테이블 (`play.html`)**:
  - **TRPG 모드**: 분기 진행, 유저별 턴 순환, GM 전용 드로어, 성공/실패 판정 연동.
  - **머더 미스터리 모드**: 주사위 없이 단서 수집·심문·추궁·지목 흐름과 멀티 엔딩 지원.
- **순수 Canvas 60fps 3D 다면체 주사위 (`dice3d.js`)**: 외부 3D 엔진 없이 순수 Canvas로 `d4 · d6 · d8 · d10/d100 · d12 · d20` 다면체 회전과 판정 연출 구현.
- **절차적 Web Audio 효과음 (`sfx.js`)**: 외부 음원 파일 없이 나무 테이블 주사위 굴림음, 빗소리, UI 사운드를 실시간 합성.
- **프라이버시 우선 설계**: 결제, 회원가입, 유료 LLM API, 개인정보 수집을 배제하고 `BroadcastChannel` + `localStorage` 기반 다중 탭 방 동기화를 지원합니다.

## 4. 담당 역할

서비스 정보 구조(IA), Nocturnal Tabletop Archive(Obsidian · Parchment · Burnished Brass) 디자인 시스템, 오리지널 시나리오 13편 집필, Canvas 3D 주사위 엔진, 세션 테이블 및 JSON 백업/복구 파이프라인 구현까지 단독 진행했습니다.

## 5. 기술 스택

- **Core**: Vanilla JavaScript, HTML5, CSS3 (Custom Properties Design Tokens, 320px 반응형·접근성 대응)
- **Graphics & Audio**: Pure HTML5 Canvas 3D Projection (`dice3d.js`), Web Audio API (`sfx.js`)
- **State & Deploy**: `localStorage`, `BroadcastChannel`, JSON Schema Backup/Restore, GitHub Pages

## 6. 개발 성과

- **초기 UI 프로토타입에서 v5.7 라이브 플랫폼으로 완주**: 시나리오 파인더 시안 단계에서 출발해 오리지널 13편과 3D 주사위·세션 테이블까지 갖춘 공개 웹 서비스로 출시했습니다.
- **오픈소스 서사 도구 연계**: 자체 제작한 [쾁쾁 시나리오 스킬](/projects/qwapqwap-scenario-skill)과 JSON 스키마를 맞춰 신규 시나리오 작성 및 검증을 표준화했습니다.

## 7. 시연 및 참고 링크

- 라이브 서비스: [테모아 (TaleMoa) 서고 열기](https://studio-qwapqwap.github.io/talemoa/)
- 공개 GitHub 저장소: [Studio-QwapQwap/talemoa](https://github.com/Studio-QwapQwap/talemoa)
