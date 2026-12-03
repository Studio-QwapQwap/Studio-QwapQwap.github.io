---
title: '겜자취 (GameJachwi)'
englishTitle: 'GAMEJACHWI'
subtitle: '게임 박물관 · 개인 수집장 · 커뮤니티를 하나로 묶는 게임 정보 아카이브 플랫폼'
summary: '다양한 시대의 게임·콘솔·제작사 정보를 탐색하고 나만의 게임 컬렉션을 기록·공유하는 풀스택 웹 서비스. Next.js, Prisma, Supabase, Cloudflare Workers 기반으로 개발 중입니다.'
category: 'web-service'
status: 'in-development'
featured: true
featuredOrder: 2
featuredTag: '02 · 웹 서비스 개발'
showcase: true
showcaseOrder: 2
showcaseBadge: '게임 박물관 · 무료 웹 서비스'
showcasePitch: '옛날 레트로 콘솔부터 최신 게임까지 한눈에 구경하고, 내가 해 본 게임이랑 소장 목록을 차곡차곡 기록하고 나누는 게임 박물관이다요! 내 게임 자취를 남겨보시라요~'
ctaLabel: '체험하기'
ctaHref: 'https://gamejachwi.studio-qwapqwap.workers.dev/'
ctaExternal: true
seoTitle: '겜자취 (GameJachwi) - 게임 박물관 & 나만의 게임 컬렉션 아카이브 | 스튜디오 쾁쾁'
seoDescription: '레트로 콘솔부터 최신 타이틀까지 게임·플랫폼·제작사를 탐색하고 나만의 게임 수집장을 기록·공유하는 웹 서비스 겜자취를 무료로 체험해 보세요.'
ogTitle: '겜자취 (GameJachwi) - 게임 박물관 & 개인 수집장'
ogDescription: '게임·콘솔·제작사 통합 아카이브와 나만의 게임 컬렉션 기록, 브라우저에서 바로 체험하기!'
ogImage: '/images/og/og-gamejachwi.png'
ogImageAlt: '겜자취 (GameJachwi) — 게임 박물관과 나만의 게임 수집장 웹 서비스 배너'
order: 2
period: '2026 — 현재'
team: '개인 개발 · 스튜디오 쾁쾁'
roles:
  - '서비스 기획 · DB 스키마 설계'
  - '풀스택 웹 개발 (Next.js / Prisma)'
  - 'IGDB 동기화 · AI 번역 파이프라인'
  - 'OAuth 인증 · 클라우드 스토리지 보안'
stack:
  - 'Next.js 16'
  - 'React 19'
  - 'TypeScript'
  - 'Tailwind CSS 4'
  - 'Prisma'
  - 'PostgreSQL (Supabase)'
  - 'NextAuth (OAuth)'
  - 'Cloudflare Workers'
highlights:
  - '게임 · 플랫폼 · 개발사/유통사 통합 아카이브 및 다중 검색'
  - 'IGDB API 동기화 및 한국어 자동 번역 스크립트 파이프라인'
  - '비공개/공개 스토리지 버킷 분리와 프로필 공개 범위 서버 측 검증'
cover: '/images/projects/gamejachwi-lockup-light.svg'
coverDark: '/images/projects/gamejachwi-lockup-dark.svg'
coverStyle: 'brand'
accent: '#3b82f6'
monogram: 'GJ'
demoUrl: 'https://gamejachwi.studio-qwapqwap.workers.dev/'
---

## 1. 프로젝트 개요

**겜자취(GameJachwi)**는 과거 레트로 콘솔부터 최신 타이틀까지 게임·플랫폼·제작사 정보를 아카이빙하고, 사용자가 자신이 보유하거나 플레이한 게임을 컬렉션으로 기록·공유할 수 있는 웹 플랫폼입니다. **게임 박물관 + 개인 수집장 + 커뮤니티**의 세 가지 경험을 하나로 결합하는 것을 목표로 합니다.

## 2. 개발 배경

한국어로 세대별 콘솔 기종, 개발사·유통사 계보, 게임 출시 이력을 체계적으로 탐색하면서 동시에 개인 소장 목록과 플레이 기록을 정리할 수 있는 서비스가 부족했습니다. 해외 게임 데이터베이스(IGDB 등)의 방대한 메타데이터를 한국어 환경에 맞게 정제하고, 게이머들이 서로의 취향과 수집 기록을 나눌 수 있는 아카이브를 만들고자 개발을 시작했습니다.

## 3. 주요 기능

- **게임 · 플랫폼 · 회사 아카이브**: 출시 연도, 세대, 제조사, 장르, 개발사·유통사, 대표 프랜차이즈를 연결해 탐색하는 통합 데이터베이스.
- **통합 검색**: 상단 검색창에서 게임, 플랫폼, 회사, 유저, 공개 컬렉션을 카테고리별로 빠르게 탐색.
- **나만의 컬렉션**: 보유 상태, 플레이 상태, 구매 형태, 공개 범위, 메모, 개인 평점을 기록하는 개인 수집장.
- **커뮤니티 컬렉션 & 정보 건의**: 다른 유저의 공개 컬렉션과 테마 그룹 탐색, 누락된 게임/플랫폼/회사 정보 추가 및 오류 수정 건의 기능.

## 4. 담당 역할

데이터 모델링(Prisma/PostgreSQL), IGDB 동기화 및 AI 기반 한국어 번역 자동화 스크립트 작성, NextAuth OAuth 인증, Supabase Storage 보안 설계, OpenNext 기반 Cloudflare Workers 배포까지 전 스택을 담당했습니다.

## 5. 기술 스택

- **Web**: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Recharts, Zod
- **Data & Auth**: Prisma, PostgreSQL(Supabase), NextAuth, Supabase Storage
- **Edge & Automation**: `@opennextjs/cloudflare` (Cloudflare Workers), IGDB API 동기화, Gemini/Anthropic SDK 기반 메타데이터 번역 도구

## 6. 개발 성과

- **보안 중심 스토리지 아키텍처**: 프로필 사진은 비공개 `avatars` 버킷에 저장하고 `/api/avatars/...` 라우트에서 DB 공개 범위를 매 요청 검증한 뒤 전달하도록 설계해, 비공개 프로필 이미지 노출을 원천 차단했습니다.
- **사용자 피드백 기반 데이터 품질 개선**: 직접 정보를 추가·수정 건의할 수 있는 흐름과 프로필 공개/비공개 정책을 정교화하며 서비스 완성도를 높이고 있습니다.
- **엣지 배포 파이프라인 구축**: Next.js 풀스택 앱을 OpenNext 어댑터로 Cloudflare Workers에 배포해 운영 비용을 낮추고 빠른 응답 속도를 확보했습니다.

## 7. 시연 및 참고 링크

- 라이브 서비스: [겜자취 체험하기](https://gamejachwi.studio-qwapqwap.workers.dev/)
- 소스코드: 스튜디오 쾁쾁 비공개 저장소에서 관리 중
