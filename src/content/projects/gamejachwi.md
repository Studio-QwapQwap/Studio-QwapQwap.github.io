---
title: '겜자취 (GameJachwi)'
englishTitle: 'GAMEJACHWI'
subtitle: '게임 위키 · 나만의 다락(컬렉션) · 국내 게임 거래 마켓을 하나로 잇는 게임 아카이브 플랫폼'
summary: '게임·플랫폼·제작사 정보와 국내 GRAC 등급·한국어 공략을 함께 탐색하고, 좋아하는 게임을 내 다락에 모으며 국내 게임 거래까지 연결하는 풀스택 웹 서비스. 정식 도메인(gamejachwi.com)으로 운영 중입니다.'
category: 'web-service'
status: 'released'
featured: true
featuredOrder: 2
featuredTag: '02 · 풀스택 웹 서비스 출시'
showcase: true
showcaseOrder: 2
showcaseBadge: '게임 위키 & 나만의 다락 · 정식 운영'
showcasePitch: '옛날 레트로 콘솔부터 최신 게임까지 위키처럼 쏙쏙 찾아보고, 내가 해 본 게임이랑 소장 목록을 나만의 다락에 차곡차곡 모으는 곳이다요! 이제 gamejachwi.com에서 바로 놀러 오시라요~'
ctaLabel: '다락 구경하기'
ctaHref: 'https://gamejachwi.com/'
ctaExternal: true
seoTitle: '겜자취 (GameJachwi) - 게임 위키와 나만의 다락 | 스튜디오 쾁쾁'
seoDescription: '게임·플랫폼·제작사의 정보를 함께 기록하고 좋아하는 게임을 내 다락에 모으는 게임 위키·아카이브 서비스 겜자취(gamejachwi.com).'
ogTitle: '겜자취 (GameJachwi) - 게임 위키와 나만의 다락'
ogDescription: '게임·콘솔·제작사 통합 위키와 나만의 게임 다락, 국내 게임 거래까지 — gamejachwi.com'
ogImage: '/images/banners/gamejachwi.jpg'
ogImageAlt: '겜자취 (GameJachwi) — 게임 위키와 나만의 다락 웹 서비스 배너'
order: 2
period: '2026 — 현재 (gamejachwi.com 운영 중)'
team: '개인 개발 · 스튜디오 쾁쾁'
roles:
  - '서비스 기획 · 정규화 DB 스키마 설계'
  - '풀스택 웹 개발 (Next.js 16 / Prisma)'
  - 'IGDB · GRAC 동기화 · AI 한국어 번역 파이프라인'
  - '국내 게임 마켓 · OAuth · 스토리지 보안 설계'
stack:
  - 'Next.js 16'
  - 'React 19'
  - 'TypeScript'
  - 'Tailwind CSS 4'
  - 'Prisma'
  - 'PostgreSQL (Supabase · pg_trgm)'
  - 'NextAuth (OAuth)'
  - 'Cloudflare Workers'
highlights:
  - '정식 도메인(gamejachwi.com) 오픈 · 정규화 카탈로그/하드웨어/국내 GRAC 연령등급 동기화'
  - '내 다락(컬렉션) 연동 국내 게임 거래 마켓 (사진·거래 메시지·모더레이션)'
  - '비공개 아바타 버킷 서버 검증 · pg_trgm 검색 및 홈 1-라운드트립 캐싱 최적화'
accent: '#3b82f6'
cover: '/images/banners/gamejachwi.jpg'
coverStyle: 'photo'
monogram: 'GJ'
demoUrl: 'https://gamejachwi.com/'
---

## 1. 프로젝트 개요

**겜자취(GameJachwi)**는 **"게임 위키와 나만의 다락"**을 모토로, 과거 레트로 콘솔부터 최신 타이틀까지 게임·플랫폼·제작사 정보를 아카이빙하고, 사용자가 보유하거나 플레이한 게임을 내 다락(컬렉션)에 기록·공유·거래할 수 있는 풀스택 웹 플랫폼입니다. 정식 도메인 **[gamejachwi.com](https://gamejachwi.com/)**을 통해 운영하고 있습니다.

## 2. 개발 배경

한국어로 세대별 콘솔 기종, 개발사·유통사 계보, 지역별 출시 이력과 국내 심의(GRAC) 정보를 체계적으로 탐색하면서 동시에 개인 소장 목록과 플레이 기록을 정리할 수 있는 공간이 부족했습니다. 방대한 글로벌 게임 메타데이터(IGDB 등)를 한국어 환경에 맞게 정규화·번역하고, 게이머들이 서로의 다락을 구경하고 안전하게 거래까지 이어갈 수 있는 아카이브를 만들고자 개발했습니다.

## 3. 주요 기능

- **게임 · 플랫폼 · 회사 아카이브 (위키)**: 정규화된 카탈로그·하드웨어·지역별 출시 정보, 국내 GRAC 연령등급 우선 판정, 한국어 게임 설명 및 공략 연동.
- **통합 검색 (`pg_trgm`)**: 게임, 플랫폼, 회사, 유저, 공개 다락을 카테고리별로 빠르게 탐색할 수 있는 트라이그램 기반 검색.
- **나만의 다락 (컬렉션)**: 보유 상태, 플레이 상태, 구매 형태, 공개 범위, 메모, 개인 평점을 기록하고 테마별 그룹으로 정리.
- **국내 게임 거래 마켓 연동**: 내 다락에 등록된 보유 게임을 기반으로 사진 첨부, 거래 메시지, 접근 검증과 운영 모더레이션까지 연결된 국내 게임 거래 기능.
- **정보 추가 · 수정 건의 & 권리자 안내**: 누락된 게임/플랫폼/회사 정보를 유저가 직접 제보·수정 건의하고 사진 출처 및 권리자 문의를 투명하게 처리.

## 4. 담당 역할

정규화 데이터 모델링(Prisma/PostgreSQL), `pg_trgm` 검색 마이그레이션, IGDB·GRAC 동기화 및 Gemini 기반 한국어 설명 번역 파이프라인, NextAuth OAuth 인증, Supabase Storage 보안 설계, 국내 게임 마켓 구현, OpenNext 기반 Cloudflare Workers 배포 및 캐싱 최적화까지 전 스택을 담당했습니다.

## 5. 기술 스택

- **Web**: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Recharts, Zod
- **Data & Auth**: Prisma, PostgreSQL(Supabase, `pg_trgm`), NextAuth, Supabase Storage
- **Edge & Automation**: `@opennextjs/cloudflare` (Cloudflare Workers), IGDB/GRAC 동기화, Gemini/Anthropic SDK 기반 메타데이터 번역 스크립트

## 6. 개발 성과

- **정식 도메인 전환 및 성능 최적화**: `gamejachwi.com`으로 주소를 전환하고, 홈 공개 카드를 1회 DB 라운드트립과 한국 날짜 기준 캐싱·스트리밍 SSR로 개선해 초기 로딩 지연을 줄였습니다.
- **보안 중심 스토리지·권한 아키텍처**: 프로필 이미지는 비공개 `avatars` 버킷에 저장하고 요청마다 DB 공개 범위를 서버에서 검증하며, DB 권한·프라이버시 정책을 강화했습니다.
- **아카이브에서 거래까지 이어지는 실사용 루프**: 내 소장 컬렉션과 국내 게임 판매 등록·거래 메시지를 자연스럽게 연결했습니다.

## 7. 시연 및 참고 링크

- 라이브 서비스: [겜자취 (gamejachwi.com)](https://gamejachwi.com/)
- 참고 Dev Log: [비공개 아바타 버킷 분리와 IGDB 한국어 아카이브 파이프라인](/devlog/gamejachwi-igdb-and-supabase-security)
