export interface ExperienceItem {
  period: string;
  category: 'Education' | 'Studio' | 'Project' | 'Award' | 'Field';
  title: string;
  organization: string;
  summary: string;
  details: string[];
  link?: { label: string; href: string };
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: '2025 — 현재',
    category: 'Studio',
    title: 'Founder & Lead Developer',
    organization: 'Studio 쾁쾁 (Studio QwapQwap)',
    summary:
      '게임과 웹 서비스를 직접 기획·개발·배포·운영하는 개인 개발 스튜디오를 운영하고 있습니다.',
    details: [
      '야구 시뮬레이션 게임 《낫아웃》 정식 출시 및 v2.51+ 지속 업데이트·운영자 텔레메트리 대시보드 운영',
      '게임 아카이브·컬렉션 플랫폼 《겜자취》 설계 및 Cloudflare Workers · Supabase 풀스택 개발',
      'Godot 4 기반 2.5D 미스터리 호러 《Project Velka》 세계관·시스템·데모 빌드 제작',
    ],
    link: { label: 'Studio 쾁쾁 GitHub', href: 'https://github.com/Studio-QwapQwap' },
  },
  {
    period: '2026',
    category: 'Award',
    title: '2026 saaskr 게임 어워드 출품작 제작',
    organization: '오후 4시 17분의 방 (The Room at 4:17)',
    summary:
      '단일 HTML 4MB 이하 제약 안에서 서사 중심 4방향 방탈출 웹 게임을 단독 기획·개발했습니다.',
    details: [
      '4방향 벽면 탐색, 확대 조사, 아이템 장착·조합, 기억 수첩, 다회차 엔딩 도감 구현',
      '외부 오디오 파일 없이 Web Audio API로 절차적 환경음·효과음 합성',
    ],
    link: { label: '프로젝트 상세 보기', href: '/projects/room-0417' },
  },
  {
    period: '2026',
    category: 'Project',
    title: 'AIoT 파충류 사육 환경 모니터링 시스템 개발',
    organization: 'ReptiLume (Geckora) · 대학 팀 프로젝트',
    summary:
      '하드웨어 센서 제약을 소프트웨어(303종 기준표·온디바이스 AI 이상 감지·원격 제어)로 보완한 AIoT 시스템입니다.',
    details: [
      'Arduino UNO R4 WiFi + DHT11 + PWM RGB LED 펌웨어와 Firebase Realtime Database 연동',
      'Flutter 크로스플랫폼 대시보드 및 선형 회귀 잔차 기반 온디바이스 이상 감지 실험 재현',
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
      '예약·픽업·QR 수령 확인·판매자 심사·정산·품질 신고까지 전체 서비스 라이프사이클 구현',
      '핵심 상태 전이 자동 테스트 작성 및 체험판 배포',
    ],
    link: { label: '프로젝트 상세 보기', href: '/projects/kkeutdam' },
  },
  {
    period: '2025 — 2026',
    category: 'Field',
    title: '현장 업무 경험 기반 케이터링 통합 운영 솔루션 설계·개발',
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
      '소프트웨어 공학, 알고리즘, 데이터베이스, AI·IoT 응용을 학습하며 실제 서비스와 게임 프로젝트로 연결하고 있습니다.',
    details: [
      '전공 팀 프로젝트를 단발성 과제로 끝내지 않고 데모 배포·아키텍처 문서화까지 완주',
      '학업·창업·인디 게임 개발을 잇는 장기 포트폴리오 및 개발 기록 체계 구축',
    ],
  },
];
