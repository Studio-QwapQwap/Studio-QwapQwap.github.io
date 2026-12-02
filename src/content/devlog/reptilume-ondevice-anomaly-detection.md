---
title: 'ReptiLume: 단일 DHT11 센서의 제약을 온디바이스 선형 회귀 잔차 분석으로 보완하기'
date: '2026-12-01'
project: 'ReptiLume (Geckora)'
projectSlug: 'reptilume'
tags: ['AIoT', 'Flutter', 'Arduino', 'Firebase', 'Anomaly Detection']
summary: '저가형 단일 온습도 센서와 시뮬레이션 LED 환경에서 실시간 제어 동기화와 온디바이스 이상 감지 재현 실험을 설계한 과정을 정리했습니다.'
---

## 문제 상황

대학 AIoT 팀 프로젝트 《ReptiLume》에서는 Arduino UNO R4 WiFi, 단일 DHT11 온습도 센서, 핫존/쿨존 시뮬레이션용 RGB LED 2개라는 제한된 하드웨어로 파충류 사육 환경 모니터링 시스템을 구현해야 했습니다.

단순히 "온도가 몇 도를 넘으면 경고"하는 임계값 규칙만으로는 서서히 진행되는 히터 고장이나 환기 이상을 미리 잡아내기 어렵고, 센서 1개라는 물리적 한계를 사용자에게 오해 없이 전달할 UX도 필요했습니다.

## 해결 과정

### 1. REST 기반 3-경로 실시간 동기화 규격
별도 복잡한 브로커 대신 Firebase Realtime Database 위에 세 가지 명확한 경로 계약을 정의했습니다.

- `/terrarium/current`: 아두이노가 측정한 온습도와 실제 적용된 LED PWM 값을 `PATCH`
- `/terrarium/control`: Flutter 앱 슬라이더·프리셋 변경 사항을 기록하면 아두이노가 `GET`으로 반영
- `/terrarium/history` & `/terrarium/ai_analysis`: 1시간 주기 추이 저장 및 AI 분석 결과 공유

### 2. 303종 사육 기준표 + 온디바이스 선형 회귀 잔차 분석
앱 번들에 303종 파충류 사육 조건표(`species.json`)를 내장해 종별 적정 범위를 즉시 비교하도록 했고, `HabitatAnalysis` 모듈에서 최근 시계열의 선형 회귀 추세선 대비 잔차(residual)를 계산해 급격한 이탈과 이상 패턴을 온디바이스에서 판별하도록 구현했습니다.

또한 서버/오프라인 비교용 Python Isolation Forest(`anomaly_iforest.py`)와 함께, 합성 시계열 데이터를 재생하는 단위 테스트(`synthetic_replay_test.dart`)를 작성해 결과를 언제든 재현할 수 있게 만들었습니다.

## 배운 점

하드웨어의 물리적 한계(단일 지점 측정, 시뮬레이션 LED)를 숨기지 않고 명확히 고지하면서, **도메인 데이터(303종 기준표)와 경량 온디바이스 분석으로 실용적 가치를 보완하는 설계**가 AIoT 프로젝트의 완성도를 크게 끌어올렸습니다.
