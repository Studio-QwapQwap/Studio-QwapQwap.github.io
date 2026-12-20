---
title: 'ReptiLume'
englishTitle: 'REPTILUME'
subtitle: 'Arduino UNO R4 WiFi · Firebase · Flutter · 온디바이스 AI 기반 파충류 사육환경 AIoT 모니터'
summary: '단일 DHT11 센서와 RGB LED의 하드웨어 제약을 303종 파충류 사육 기준표, 온디바이스 선형 회귀 잔차 이상 감지, 원격 LED 제어 앱으로 보완한 대학 AIoT 팀 프로젝트입니다.'
category: 'university'
status: 'completed'
featured: false
order: 9
period: '2026'
team: '대학 팀 프로젝트 (동서대학교 소프트웨어전공)'
roles:
  - 'Arduino UNO R4 WiFi 펌웨어 개발'
  - 'Firebase Realtime Database 스키마·연동'
  - 'Flutter 실시간 모니터링·제어 앱 개발'
  - '온디바이스 AI 이상 감지 실험·재현'
stack:
  - 'Flutter'
  - 'Dart'
  - 'Arduino UNO R4 WiFi'
  - 'Firebase RTDB'
  - 'Python (Isolation Forest)'
  - 'DHT11 · PWM LED'
highlights:
  - 'UNO R4 WiFi ↔ Firebase RTDB ↔ Flutter 실시간 양방향 동기화'
  - '303종 파충류 한글·영문·학명 사육 조건 데이터베이스 내장'
  - '60분 실측 관측(MAE 온도 0.13°C·습도 0.42%p) 및 가상 급변 실험(9회) 온디바이스 회귀 잔차 검증'
cover: '/images/screenshots/reptilume-home.png'
coverStyle: 'photo'
accent: '#059669'
monogram: 'RPL'
screenshots:
  - src: '/images/screenshots/reptilume-home.png'
    caption: '홈 대시보드 — 실시간 온습도 게이지 및 연결 상태'
  - src: '/images/screenshots/reptilume-ai.png'
    caption: '온디바이스 AI 이상 감지 상세 카드 및 관리 안내'
  - src: '/images/screenshots/reptilume-env.png'
    caption: '24시간 온도·습도 인터랙티브 추이 차트'
  - src: '/images/screenshots/reptilume-control.png'
    caption: '핫존/쿨존 PWM LED 밝기 제어 및 주야간 주기 타임라인'
  - src: '/images/screenshots/reptilume-species.png'
    caption: '303종 파충류 한글·영문·학명 검색 및 종별 기준 선택'
---

## 1. 프로젝트 개요

**ReptiLume**는 파충류 사육장의 온도·습도 센서 데이터를 실시간으로 수집하고, 사육 중인 종(303종)의 적정 환경 기준과 비교해 이상 징후를 감지하며 조명(핫존/쿨존 시뮬레이션 LED)을 원격 제어할 수 있는 **AIoT 모니터링 시스템**입니다.

## 2. 개발 배경

파충류는 종마다 요구하는 적정 온도·습도·주야간 광 주기가 크게 다르지만, 입문자나 소규모 사육 환경에서는 저가형 단일 센서(DHT11)만으로도 환경을 체계적으로 파악하기 어렵습니다. **제한된 하드웨어 환경(UNO R4 WiFi + DHT11 + RGB LED 2개)을 소프트웨어와 온디바이스 AI로 보완**하는 것을 목표로 설계했습니다.

## 3. 주요 기능

- **실시간 홈 대시보드**: Firebase Realtime Database(`/terrarium/current`)와 연동해 실시간 온습도, 종별 권장 범위 게이지, 핫존/쿨존 LED 상태를 표시.
- **24시간 환경 추이 차트**: 1시간 자동 저장 및 수동 스냅샷(`/terrarium/history`) 기반 인터랙티브 시계열 그래프와 통계 요약.
- **PWM LED 원격 제어 & 주야간 스케줄**: 0–100% 슬라이더 및 프리셋으로 `/terrarium/control`을 갱신하면 아두이노가 폴링해 즉시 PWM 출력에 반영.
- **303종 파충류 기준 DB**: 한글명·영문명·학명 검색과 인기 파충류 빠른 선택 지원, 오프라인 데모 모드(`--dart-define=DEMO=true`) 제공.
- **온디바이스 AI 이상 감지**: `HabitatAnalysis` 선형 회귀 잔차 분석으로 급격한 온도·습도 이탈을 판별하고, 오프라인 Python Isolation Forest 모델과 비교 검증.

## 4. 담당 역할

아두이노 HTTPS REST 펌웨어(`ReptiLume.ino`), 팀 Firebase 연동 규격(`contracts/firebase-schema.md`) 및 보안 규칙 설계, Flutter 크로스플랫폼 앱 구현, 합성 시계열 이상 감지 재현 테스트와 논문 작성 자료 정리에 참여했습니다.

## 5. 기술 스택

- **Hardware / Firmware**: Arduino UNO R4 WiFi, DHT11, PWM RGB LED, ArduinoJson v7, NTPClient, ArduinoHttpClient
- **Cloud / App / AI**: Firebase Realtime Database, Flutter (Dart), Python (Isolation Forest), `flutter test` 합성 재현 실험

## 6. 개발 성과

- **하드웨어-클라우드-앱 엔드투엔드 완성**: 실제 보드 배선과 펌웨어, Firebase 검증 규칙, 웹·모바일 Flutter 앱까지 끊김 없이 연동했습니다.
- **재현 가능한 온디바이스 AI 검증 및 논문 정리**: 60분 실측 관측 구간(초기 12건 학습 + 48시점 평가, MAE 온도 0.13°C · 상대습도 0.42%p)과 가상 급변 실험 9회를 수행해 단순선형회귀 잔차 기반 이상 감지(`3s` 및 최소 임계폭 기준)의 동작과 한계를 정량 검증하고 논문 자료로 정리했습니다.

## 7. 시연 및 참고 링크

- 아래 갤러리에서 실제 구동 스크린샷 5종(홈, AI 분석, 환경 추이, 조명 제어, 303종 선택)을 확인할 수 있습니다.
