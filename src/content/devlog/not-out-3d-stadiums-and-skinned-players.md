---
title: '낫아웃: Blender 5.3 실제 9개 구장 3D 모델과 17-본 스킨드 선수 통합기'
date: '2026-12-20'
project: '낫아웃 (Not Out)'
projectSlug: 'not-out'
tags: ['Three.js', 'Blender', 'WebGL', 'TypeScript', 'Performance']
summary: '기존 SVG 원근 필드와 1:1 픽셀 동기화를 유지하면서 실제 9개 프로 구장 GLB와 단일 스킨드 메쉬 3D 선수를 Three.js로 지연 로딩 통합하고 비WebGL 폴백까지 확보한 과정을 기록합니다.'
---

## 문제 상황

《낫아웃》은 브라우저에서 가볍게 실행되는 것이 핵심 장점이라 경기 중계 화면을 SVG 원근 투영(`PerspectiveField`)으로 그려 왔습니다. 하지만 구장별 개성(잠실·고척돔·문학·수원·대전·대구·사직·창원·광주)과 투구·타격·주루 동작의 입체감을 높이는 데는 2D SVG만으로는 표현 한계가 있었습니다.

동시에 두 가지 제약은 반드시 지켜야 했습니다.

1. **초기 번들 비대화 금지**: 웹·모바일 진입 속도를 해치지 않으면서 WebGL을 지원하지 않거나 에셋 로딩 전인 환경에서도 경기 화면이 깨지지 않아야 했습니다.
2. **기존 카메라·동작 좌표와의 정합성**: 이미 구현된 투구 6동작·스윙 5동작·주루/슬라이딩 스켈레톤 좌표(`playerSkeleton.ts`)와 카메라 투영(`fieldCamera.ts`)을 새로 갈아엎지 않고 그대로 연결해야 했습니다.

## 해결 방법

### 1. Blender 5.3 스크립트 기반 9개 구장 GLB 생성
- 수작업 모델링 대신 `scripts/blender/build_stadiums.py`로 실제 9개 프로 구장과 표준 구장을 절차적으로 생성해 `public/assets/stadiums/*.glb`로 내보냈습니다.
- 구장별 잔디 깎기 패턴(체커·방사·동심원), 내야 흙과 입체 마운드, 관중석 단차·피크닉 잔디석·우드 테라스, LED 조명탑, 홈런 시 전환되는 라이브 전광판까지 재현하되, 실제 구단 로고나 광고 문구는 배제했습니다.

### 2. 단일 스킨드 메쉬 · 17-본 아머처 3D 선수 (`258.8 KB`)
- `scripts/blender/build_player_skinned.py`로 Catmull-Clark Subdivision을 적용한 단일 인체 메쉬(`PlayerBody`)와 17-본 아머처(`PlayerArmature`), 헬멧·모자·보호대·포수 장비·주심 볼백·글러브·메이플 배트 등 12종 본 부착 장비를 하나의 경량 GLB(`player_skinned.glb`, 258.8 KB)로 제작했습니다.
- 런타임에서는 `SkeletonUtils.clone`과 계층형 본 포징으로 `playerSkeleton.ts`의 기존 포즈를 그대로 구동하고, 1024×1024 유니폼 상의(등번호·직물·칼라·소매 띠)와 512×512 하의 캔버스 텍스처를 동적으로 입혔습니다.

### 3. Three.js 지연 로딩 & 무중단 SVG 폴백
- `stadium3d.ts`와 `useStadium3d.ts`가 `PerspectiveField`의 카메라 투영과 1:1 픽셀 동기화로 WebGL 캔버스를 겹쳐 그리도록 구성했습니다.
- GLB가 로드되기 전이나 SSR·비WebGL 환경에서는 기존 정적/원근 SVG(`StaticPark`)가 그대로 표시되어 사용자가 화면 공백을 겪지 않도록 했습니다.

## 결과 및 배운 점

- **재현 가능한 3D 에셋 파이프라인**: 구장과 선수를 Python(Blender) 스크립트로 코드화해 두니 파울 지역 폭이나 좌석 각도 수정 요청이 들어와도 스크립트 파라미터 조정과 재빌드로 일관되게 반영할 수 있었습니다.
- **색상 토큰과 디자인 회귀 검사**: 구장·유니폼 색상을 `parkColors.ts`·`fieldKits.ts`로 분리하고 자동 디자인 검사(`tests/design.cjs`)에 포함해, 3D/2D 그래픽 전반의 색상 하드코딩을 방지했습니다.
