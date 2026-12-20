---
title: '오늘의 식재료는 보스입니다!'
englishTitle: 'BOSS CUISINE'
subtitle: '살아 움직이는 거대 식재료를 프라이팬으로 사냥하고 요리하는 9:16 세로형 리듬 액션 요리 게임'
summary: 'Unity 6(2D URP)와 C#으로 제작해 WebGL 2로 브라우저에서 바로 플레이할 수 있는 세로형 리듬 핵앤슬래시 요리 액션 게임. 12개 챕터와 주문서·보스 사냥, 리듬 콤보, 가드·대시·필살기 전투 루프를 구현했습니다.'
category: 'game'
status: 'released'
featured: true
featuredOrder: 3
featuredTag: '03 · Unity WebGL 액션 게임'
showcase: true
showcaseOrder: 3
showcaseBadge: '리듬 액션 요리 게임 · 바로 플레이'
showcasePitch: '사냥이 곧 손질이고, 전투가 곧 요리다요! 살아 움직이는 거대 식재료를 프라이팬으로 탕탕 두드려 전설의 요리를 완성하는 세로형 액션 게임, 브라우저에서 바로 놀아보시라요~'
ctaLabel: '주방 입장하기'
ctaHref: '/boss-cuisine/'
ctaExternal: false
seoTitle: '오늘의 식재료는 보스입니다! (Boss Cuisine) - 무료 웹 리듬 액션 요리 게임 | 스튜디오 쾁쾁'
seoDescription: '살아 움직이는 거대 식재료를 프라이팬과 조리 기술로 사냥하고 요리하는 Unity WebGL 9:16 세로형 리듬 액션 요리 게임. 설치 없이 바로 플레이하세요.'
ogTitle: '오늘의 식재료는 보스입니다! (Boss Cuisine)'
ogDescription: '사냥이 곧 손질이고, 전투가 곧 요리다! Unity WebGL 9:16 세로형 리듬 액션 요리 게임.'
ogImage: '/images/banners/boss-cuisine.jpg'
ogImageAlt: '오늘의 식재료는 보스입니다! (Boss Cuisine) — 세로형 리듬 액션 요리 게임 배너'
order: 3
period: '2026 — WebGL 공개'
team: '개인 개발 · 스튜디오 쾁쾁'
roles:
  - '게임 시스템 · 전투/리듬 루프 기획'
  - 'Unity 6 (2D URP) · C# 개발'
  - 'WebGL 2 분할 로딩 · 모바일/PC 대응'
  - 'UI 연출 · 27트랙 사운드 매핑'
stack:
  - 'Unity 6 (URP 2D)'
  - 'C#'
  - 'WebGL 2'
  - 'HTML5 / Canvas'
  - 'Procedural UI & Audio'
highlights:
  - '9:16 세로형 고정 아레나 리듬 핵앤슬래시 전투 (프라이팬 공격 · 콤보 · 히트 게이지 · 저스트 가드 · 대시 · 필살기)'
  - '본편 10챕터 + 비밀 챕터 2개 구성, 12종 식재료 주문서와 보스 사냥 루프'
  - 'GitHub Pages 대용량 WebGL 분할 번들 병렬 로딩 및 인트로 영상 재생 파이프라인 구현'
accent: '#eb3d19'
cover: '/images/banners/boss-cuisine.jpg'
coverStyle: 'photo'
monogram: 'BC'
demoUrl: 'https://studio-qwapqwap.github.io/boss-cuisine/'
---

## 1. 프로젝트 개요

**오늘의 식재료는 보스입니다! (Boss Cuisine — Tonight's Special: Boss!)**는 어느 날 살아 움직이기 시작한 거대 식재료들을 프라이팬과 조리 기술로 사냥해 전설의 풀코스 요리를 완성하는 **9:16 세로형 리듬 핵앤슬래시 액션 게임**입니다. PC와 모바일 브라우저에서 별도 설치 없이 바로 플레이할 수 있도록 WebGL 2 빌드로 공개했습니다.

## 2. 개발 배경

**"사냥이 곧 손질이고, 전투가 곧 요리다."**라는 한 줄 콘셉트에서 출발했습니다. 검술 중심의 리듬 공격·연속 콤보·저스트 가드·필살기 전투 감각을 유쾌한 요리 판타지 테마로 재해석하고, 9:16 세로형 화면에서 한 손 드래그 이동과 터치·키보드 조작이 모두 자연스럽게 이어지는 짧은 호흡의 액션 게임을 만들고자 제작했습니다.

## 3. 주요 기능

- **리듬 기반 프라이팬 전투 & 히트(Heat) 시스템**: 박자에 맞춘 공격과 연속 콤보, 저스트 타이밍 가드, 대시 회피, 게이지를 모아 발동하는 차지 필살기로 리듬감 있는 전투 구현.
- **12챕터 식재료 사냥 & 주문서 루프**: 본편 10챕터와 비밀 챕터 2개로 구성되며, 12종 식재료 주문서를 채워 보스전에 도전하고 레시피 도감(Cookbook)을 채워가는 구조.
- **PC · 모바일 겸용 9:16 아레나**: 플로팅 드래그 이동과 독립 액션 라우팅으로 모바일 터치와 데스크톱 조작을 모두 지원.
- **사운드 & 로딩 연출**: 12개 챕터와 결과 화면에 27개 음악 트랙을 매핑하고, WebGL 번들을 다운로드하는 동안 스튜디오 쾁쾁 인트로 영상을 재생해 대기 체감을 줄였습니다.

## 4. 담당 역할

게임 기획서(`BossCuisine_GDD.md`) 작성, Unity 6(2D URP) 및 C# 전투·웨이브·보스·UI 시스템 구현, WebGL 2 분할 번들 로딩 플레이어(`/boss-cuisine/`) 구축까지 전 과정을 직접 진행했습니다.

## 5. 기술 스택

- **Engine**: Unity 6 (6000.6, 2D URP), C#
- **Web Deployment**: WebGL 2, 분할 바이너리(`.bin`) 병렬 fetch 로더, 반응형 9:16 컨테이너

## 6. 개발 성과

- **정적 호스팅 WebGL 배포 파이프라인 완성**: GitHub 파일 크기 제약을 고려해 Unity WebGL 데이터·WASM 번들을 3MB 단위 청크로 분할하고, 브라우저에서 4-워커 병렬 fetch 후 Blob URL로 조립해 `createUnityInstance`로 기동하는 커스텀 로더를 구현했습니다.
- **플레이 가능한 세로형 액션 빌드 공개**: 인트로 영상, 레시피 도감, 설정 UI, 챕터별 사운드까지 포함한 빌드를 공식 사이트 `/boss-cuisine/`에서 바로 실행할 수 있게 배포했습니다.

## 7. 시연 및 참고 링크

- 바로 플레이: [주방 입장하기 (/boss-cuisine/)](/boss-cuisine/)
- 안내: WebGL 2를 지원하는 PC·모바일 최신 브라우저에서 설치 없이 즐길 수 있습니다.
