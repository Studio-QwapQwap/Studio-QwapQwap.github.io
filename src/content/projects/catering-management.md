---
title: '케이터링 관리 시스템'
englishTitle: 'CATERING OPERATIONS'
subtitle: '실제 출장 뷔페 현장 경험을 바탕으로 설계·구현한 인력·차량·기물·정산 통합 운영 웹앱'
summary: '출장 뷔페 현장의 중복 배정, 기물 누락, 정산 오류, 오프라인 환경 문제를 해결하기 위해 React · Node.js · SQLite · PWA로 구축한 운영 관리 솔루션입니다.'
category: 'web-service'
status: 'prototype'
featured: false
order: 7
period: '2025 — 2026'
team: '개인 기획 · 개발 · Studio 쾁쾁'
roles:
  - '현장 문제 분석 · 도메인 규칙 정의'
  - '프런트엔드 (React 19 / TypeScript)'
  - '백엔드 · DB (Node.js / SQLite)'
  - 'PWA 오프라인 큐 · 권한 제어 설계'
stack:
  - 'React 19'
  - 'TypeScript'
  - 'Vite'
  - 'Node.js'
  - 'SQLite'
  - 'PWA (Offline Queue)'
highlights:
  - '직원 동일 날짜 중복 배정 원천 차단 및 예외 우회 방지'
  - '역할별(관리자·책임자·운전자) 서버 데이터 필터링으로 급여 정보 보호'
  - '오프라인 입력 큐 저장 및 온라인 복구 시 충돌 감지·관리자 확인 흐름'
coverStyle: 'poster'
accent: '#0f766e'
monogram: 'CAT'
repoUrl: 'https://github.com/Studio-QwapQwap/Catering_Operations_System'
---

## 1. 프로젝트 개요

**케이터링 관리 시스템**은 실제 출장 뷔페(케이터링) 업무 현장의 운영 흐름을 기반으로 **행사 일정, 인력 배정, 차량 운행, 기물 준비 목록, 급여 정산**을 한곳에서 관리하는 한국어 웹 애플리케이션입니다.

## 2. 개발 배경

출장 뷔페 현장에서는 행사마다 인력·차량·기물이 유동적으로 바뀌며, 메신저와 엑셀로 수기 관리할 때 **같은 날 인력 중복 배정, 기물 준비 누락, 근로 시간 정산 착오, 행사장 네트워크 불안정으로 인한 입력 유실**이 반복적으로 발생합니다. 현장에서 직접 겪은 병목을 분석해, 실무 규칙을 코드 레벨에서 강제하는 시스템을 설계·구현했습니다.

## 3. 주요 기능

- **인력 배정 & 중복 방지**: 동일 날짜에 직원이 중복 배정되는 것을 시스템이 원천 차단하며, 부족 경고 예외 확정으로도 이 규칙을 우회할 수 없도록 설계.
- **기물 카테고리 & 행사 준비 목록**: 웨딩·연회 등 카테고리별 기물 보유 수량·단위·메모 관리 및 행사 준비 목록 일괄 추가.
- **정확한 인정 분 정산**: 자동 시간 반올림이나 임의 휴게 공제 없이 관리자가 입력한 인정 분 기준으로만 정산하며, 필수값 누락·원 미만 금액 확정 차단.
- **역할 기반 접근 제어(RBAC)**: 서버에서 역할별 응답을 필터링해 현장 책임자와 운전자에게는 민감한 급여 금액을 아예 반환하지 않도록 구현.
- **현장용 오프라인 PWA**: 조회된 자료를 기기에 캐싱하고 오프라인 입력을 큐에 보존한 뒤, 온라인 복구 시 서버 버전 충돌이 있으면 관리자 확인을 거쳐 안전하게 반영.

## 4. 담당 역할

현장 업무 프로세스 분석, 도메인 규칙 명세서(`케이터링 통합 관리 시스템.md`) 작성, React 프런트엔드 및 Node.js/SQLite 백엔드 구현, 자동화 테스트 작성까지 전 과정을 수행했습니다.

## 5. 기술 스택

- **Frontend**: React 19, TypeScript, Vite, PWA Service Worker
- **Backend & Storage**: Node.js 24, SQLite (`data/catering.sqlite`), 세션 쿠키 인증
- **Testing**: Node built-in test runner (`node --test`)

## 6. 개발 성과

- **실무 규칙의 시스템화**: 단순 CRUD를 넘어 중복 배정 차단, 오프라인 충돌 해결, 역할별 급여 비노출 같은 실제 운영 리스크를 코드와 테스트로 검증했습니다.
- **경량 자체 실행 패키징**: 별도 클라우드 의존 없이 Node.js 24 환경에서 단일 명령으로 즉시 구동 가능한 로컬/사내 운영 구조를 완성했습니다.

## 7. 시연 및 참고 링크

- 공개 GitHub 저장소: [Studio-QwapQwap/Catering_Operations_System](https://github.com/Studio-QwapQwap/Catering_Operations_System)
