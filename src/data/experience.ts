export interface ExperienceItem {
  period: string;
  category: 'Education' | 'Personal' | 'Project' | 'Award' | 'Field';
  title: string;
  organization: string;
  summary: string;
  details: string[];
  link?: { label: string; href: string };
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: '2025 — 현재',
    category: 'Personal',
    title: '웹 서비스 · 인디 게임 · 오픈소스 도구 개인 개발',
    organization: '스튜디오 쾁쾁 (개인 프로젝트)',
    summary:
      '아이디어 구상부터 설계·구현·배포·유지보수까지 전 과정을 직접 진행하며 브라우저 게임, 풀스택 웹 서비스, 오픈소스 에이전트 스킬을 만들고 있습니다.',
    details: [
      '야구 시뮬레이션 《낫아웃》 출시 및 v2.53+ 지속 업데이트 (Blender 5.3 · Three.js 9개 구장 3D 모델 및 17-본 스킨드 선수 통합)',
      '게임 위키·컬렉션·국내 거래 플랫폼 《겜자취》 정식 도메인(gamejachwi.com) 오픈 및 Next.js · Prisma · Supabase 풀스택 구현',
      'Unity 6 WebGL 9:16 리듬 액션 요리 게임 《오늘의 식재료는 보스입니다!》 웹 공개 (/boss-cuisine/)',
      'TRPG·머더 미스터리 플랫폼 《테모아》 v5.7 및 MIT 오픈소스 《쾁쾁 시나리오 스킬》 공개 배포',
      'Godot 4.7 기반 2.5D 미스터리 호러 《Project Velka》 v0.39.1(5개 맵 3D GLB · 컷씬 · 챕터 1) 개발 중',
    ],
    link: { label: 'GitHub 저장소 둘러보기', href: 'https://github.com/Studio-QwapQwap' },
  },
  {
    period: '2026',
    category: 'Award',
    title: '2026 saaskr 게임 어워드 출품작 제작 및 웹 공개',
    organization: '오후 4시 17분의 방 (The Room at 4:17)',
    summary:
      '단일 HTML 4MB 이하 제약 안에서 서사 중심 4방향 방탈출 웹 게임을 단독 기획·개발하고 공식 사이트에 공개했습니다.',
    details: [
      '4방향 벽면 탐색, 확대 조사, 아이템 장착·조합, 기억 수첩, 다회차 엔딩 도감 구현',
      '외부 오디오 파일 없이 Web Audio API로 절차적 환경음·효과음 합성',
    ],
    link: { label: '프로젝트 상세 보기', href: '/projects/room-0417' },
  },
  {
    period: '2026',
    category: 'Project',
    title: 'AIoT 파충류 사육 환경 모니터링 시스템 개발 및 실험 검증',
    organization: 'ReptiLume · 대학 팀 프로젝트',
    summary:
      '하드웨어 센서 제약을 소프트웨어(303종 기준표·온디바이스 회귀 잔차 이상 감지·원격 제어)로 보완하고 실측·가상 실험 결과를 논문 자료로 정리했습니다.',
    details: [
      'Arduino UNO R4 WiFi + DHT11 + PWM RGB LED 펌웨어와 Firebase Realtime Database 연동',
      'Flutter 크로스플랫폼 대시보드 구현 및 60분 실측 관측(MAE 온도 0.13°C·습도 0.42%p)·가상 급변 실험 9회 검증',
    ],
    link: { label: '프로젝트 상세 보기', href: '/projects/reptilume' },
  },
  {
    period: '2026',
    category: 'Project',
    title: '동네 마감 음식 픽업 플랫폼 프로토타입 설계·구현',
    organization: '끝담 · 대학 팀 프로젝트',
    summary:
      '구매자·판매자·관리자 3자 거래 흐름을 실제 상태 전이로 검증 가능한 모바일 웹 프로토타입으로 구현했습니다.',
    details: [
      '예약·픽업·QR 수령 확인·판매자 심사·정산·품질 신고까지 전체 거래 라이프사이클 구현',
      '핵심 상태 전이 자동 테스트 작성 및 독립 실행 모바일 웹 프로토타입 구현 완료',
    ],
    link: { label: '프로젝트 상세 보기', href: '/projects/kkeutdam' },
  },
  {
    period: '2025 — 2026',
    category: 'Field',
    title: '현장 업무 경험 기반 케이터링 통합 운영 웹앱 설계·개발',
    organization: '케이터링 관리 시스템',
    summary:
      '실제 출장 뷔페 현장에서 겪은 인력 중복 배정·기물 누락·정산 오류 문제를 소프트웨어 규칙으로 해결했습니다.',
    details: [
      '동일 날짜 직원 중복 배정 차단, 인정 분 기준 정산, 역할별(관리자/책임자/운전자) 서버 데이터 필터링',
      '네트워크가 불안정한 현장을 고려한 PWA 오프라인 입력 큐 및 재연결 충돌 해결 구현',
    ],
    link: { label: '프로젝트 상세 보기', href: '/projects/catering-management' },
  },
  {
    period: '재학 중',
    category: 'Education',
    title: '소프트웨어전공 학사 과정',
    organization: '동서대학교 (Dongseo University)',
    summary:
      '소프트웨어 공학, 알고리즘, 데이터베이스, AI·IoT 응용을 학습하며 실제 동작하는 웹 서비스와 게임 프로젝트로 연결하고 있습니다.',
    details: [
      '전공 팀 프로젝트를 단발성 과제로 끝내지 않고 데모 배포·실험 검증·아키텍처 문서화까지 완주',
      '설계 의사결정과 트러블슈팅을 포트폴리오와 Dev Log에 꾸준히 기록',
    ],
  },
];
