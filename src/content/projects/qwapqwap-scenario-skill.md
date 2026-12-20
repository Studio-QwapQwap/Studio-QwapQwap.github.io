---
title: '쾁쾁 시나리오 스킬 (QwapQwap Scenario Skill)'
englishTitle: 'SCENARIO SKILL'
subtitle: '게임 · TRPG · 머더 미스터리 3장르를 하나의 공통 서사 엔진으로 설계·검수하는 오픈소스 AI 에이전트 스킬'
summary: '창작자 이끌어내기 인터뷰, 기억·비밀 원장(Memory/Secret Ledger), 3축 독립 검수, 표준 Python 3 자동 검증 스크립트를 담은 MIT 오픈소스 서사 제작 스킬입니다.'
category: 'ai-iot'
status: 'released'
featured: false
order: 7
period: '2026 — v2.0 공개 (MIT)'
team: '개인 개발 · 오픈소스'
roles:
  - '공통 서사 파이프라인 · 3장르 모듈 설계'
  - '기억·비밀 원장 & 3축 검수 루브릭 정의'
  - 'Python 3 자동 검증기(validate_scenario.py) 구현'
  - 'TaleMoa 호환 JSON 스키마 표준화'
stack:
  - 'Python 3 (Stdlib)'
  - 'Agent Skills (SKILL.md)'
  - 'JSON Schema'
  - 'Narrative Architecture'
  - 'Antigravity / Codex / Claude Code'
highlights:
  - '게임 · TRPG · 머더 미스터리 3개 장르를 하나의 공통 엔진 + 장르별 본질 모듈로 통합'
  - '기억·관계 원장(정보 비대칭·시점 분리)과 작성자-검수자 분리 3축 독립 검수 프로토콜'
  - '외부 패키지 의존성 없는 표준 라이브러리 Python 3 자동 검증 스크립트 및 3장르 샘플 제공'
coverStyle: 'poster'
accent: '#6366f1'
monogram: 'SKL'
repoUrl: 'https://github.com/Studio-QwapQwap/qwapqwap-scenario-skill'
---

## 1. 프로젝트 개요

**쾁쾁 시나리오 스킬 (QwapQwap Scenario Skill)**은 **게임 · TRPG · 머더 미스터리** 세 장르의 시나리오를 하나의 공통 서사 엔진으로 설계·집필하고, 작성자와 분리된 독립 검수 단계 및 Python 자동 검증 스크립트로 품질을 점검하는 **오픈소스 AI 에이전트 스킬(MIT License)**입니다.

## 2. 개발 배경

직접 게임(*Project Velka*, *오후 4시 17분의 방*)과 테이블탑 시나리오(*테모아*)를 만들며 AI를 보조 도구로 활용할 때, 세 가지 고질적인 문제를 반복해서 마주쳤습니다.

1. AI가 창작자의 의도를 묻지 않고 뻔한 초안을 한 번에 쏟아내는 문제
2. 캐릭터가 알지 못해야 할 비밀이나 미래 시점의 정보를 대사에 섞어 버리는 기억·시점 오염 문제
3. 작성한 모델이 스스로 검수할 때 논리적 빈틈(트릭·알리바이·단서 분산)과 서사적 완성도(수미상관·기승전결)를 놓치는 문제

이를 해결하기 위해 재사용 가능한 규칙·프롬프트·스키마·검증 코드를 구조화해 오픈소스로 정리했습니다.

## 3. 주요 기능

- **0단계 창작자 이끌어내기 인터뷰**: 초안을 바로 생성하지 않고 세계관·분량·난이도·멀티 엔딩 의도를 먼저 질문으로 구체화하는 프로토콜(`prompts/00_creator_interview.md`).
- **공통 엔진 + 3장르 본질 모듈**: `modules/game.md`(챕터·퀘스트·컷씬), `modules/trpg.md`(열린 상황·위기 시계·GM 자유도), `modules/murder-mystery.md`(단서 분산·트릭/알리바이/범인 3단 분리)로 장르별 핵심 문법을 분리.
- **기억·비밀 원장 (`memory-and-secrets.md`)**: 인물별 인지 시점과 정보 비대칭을 명시적으로 추적해 스포일러 누수나 캐릭터 기억 충돌을 방지.
- **3축 독립 검수 루브릭**: 작성자와 역할을 분리한 독립 검수자가 **축 1(논리적 빈틈)** · **축 2(서사의 맛·수미상관·기승전결)** · **축 3(장르 본질)**을 각각 판정.
- **Python 3 자동 검증기 (`scripts/validate_scenario.py`)**: 외부 의존성 없이 JSON 스키마 무결성, 단서·엔딩·기억 원장 규칙을 자동 검증하며 `테모아(TaleMoa)` 시나리오 포맷과 호환됩니다.

## 4. 담당 역할

공통 `SKILL.md` 프로토콜, 5단계 역할별 프롬프트, 3개 장르 모듈, 공통 스키마, Python 3 자동 검증 스크립트 및 3장르 검증 예제 작성, MIT 오픈소스 저장소 배포를 단독 수행했습니다.

## 5. 기술 스택

- **Skill Standard**: `SKILL.md` 기반 오픈 스킬 포맷 (Antigravity · Codex · Claude Code 호환)
- **Validator**: Python 3 표준 라이브러리 (`validate_scenario.py`), JSON Schema

## 6. 개발 성과

- **Stage 1–3 완료 및 공개 배포**: 공통 서사 엔진, 3장르 모듈, Python 자동 검증기와 `game_sample.json` / `trpg_sample.json` / `mm_sample.json` 예제를 완성해 공개 저장소로 배포했습니다.
- **실전 프로젝트 연계**: `테모아(TaleMoa)` 시나리오 스키마와 호환되도록 설계해 실제 창작·검수 워크플로우에 바로 투입할 수 있습니다.

## 7. 시연 및 참고 링크

- 공개 GitHub 저장소 (MIT): [Studio-QwapQwap/qwapqwap-scenario-skill](https://github.com/Studio-QwapQwap/qwapqwap-scenario-skill)
- 연계 플랫폼: [테모아 (TaleMoa)](/projects/trpg-platform)
