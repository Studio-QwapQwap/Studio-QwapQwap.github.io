export interface SkillItem {
  name: string;
  level: '주력' | '실무 활용' | '프로젝트 적용';
  summary: string;
  projects: { title: string; slug: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & Web App',
    subtitle: '반응형 UI, 상태 관리, 오프라인 PWA, 정적/하이브리드 웹 구축',
    items: [
      {
        name: 'TypeScript',
        level: '주력',
        summary: '복잡한 게임 시뮬레이션 도메인 모델, API 계약, 프런트엔드 타입 안전성 설계',
        projects: [
          { title: '낫아웃', slug: 'not-out' },
          { title: '겜자취', slug: 'gamejachwi' },
          { title: '케이터링 관리 시스템', slug: 'catering-management' },
        ],
      },
      {
        name: 'React 19 · Vite',
        level: '주력',
        summary: 'SPA 게임 인터페이스, 커스텀 디자인 토큰, 오프라인 우선 업무 웹앱 구현',
        projects: [
          { title: '낫아웃', slug: 'not-out' },
          { title: '케이터링 관리 시스템', slug: 'catering-management' },
        ],
      },
      {
        name: 'Next.js · Tailwind CSS',
        level: '주력',
        summary: '대규모 아카이브 검색·필터링, SSR/Edge 렌더링, 커뮤니티 컬렉션 UI 구축',
        projects: [{ title: '겜자취', slug: 'gamejachwi' }],
      },
      {
        name: 'Astro · HTML/CSS · PWA',
        level: '실무 활용',
        summary: '정적 콘텐츠 사이트, 단일 HTML 경량 게임 빌드, Service Worker 오프라인 지원',
        projects: [
          { title: '오후 4시 17분의 방', slug: 'room-0417' },
          { title: '끝담', slug: 'kkeutdam' },
          { title: 'TRPG·머더 미스터리 플랫폼', slug: 'trpg-platform' },
        ],
      },
      {
        name: 'Zustand · Dexie (IndexedDB)',
        level: '실무 활용',
        summary: '대용량 게임 세이브 로컬 영속화, 봉인 검증 및 백업/복원 파이프라인 구성',
        projects: [{ title: '낫아웃', slug: 'not-out' }],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend, Data & Cloud',
    subtitle: '서버리스 엣지 배포, 관계형 DB 설계, 인증·스토리지 보안, 텔레메트리',
    items: [
      {
        name: 'Cloudflare Workers & D1',
        level: '주력',
        summary: '엣지 API 운영, HMAC-SHA256 세이브 서명 검증, D1 기반 D1/D7 재방문율 분석',
        projects: [
          { title: '낫아웃', slug: 'not-out' },
          { title: '겜자취', slug: 'gamejachwi' },
        ],
      },
      {
        name: 'PostgreSQL · Prisma · Supabase',
        level: '주력',
        summary: '게임/플랫폼/회사 다대다 스키마 설계, 비공개·공개 버킷 분리 이미지 스토리지 운영',
        projects: [{ title: '겜자취', slug: 'gamejachwi' }],
      },
      {
        name: 'Node.js · SQLite',
        level: '실무 활용',
        summary: '경량 로컬/사내 운영 서버, 역할 기반 데이터 필터링 및 오프라인 충돌 해결 API',
        projects: [{ title: '케이터링 관리 시스템', slug: 'catering-management' }],
      },
      {
        name: 'NextAuth · OAuth · Security',
        level: '실무 활용',
        summary: '소셜 OAuth 로그인, 서버 측 권한 검증, 프로필 공개 범위 제어 및 무결성 서명',
        projects: [
          { title: '겜자취', slug: 'gamejachwi' },
          { title: '낫아웃', slug: 'not-out' },
        ],
      },
      {
        name: 'Firebase Realtime Database',
        level: '실무 활용',
        summary: '아두이노 센서 데이터 실시간 동기화, 원격 제어 채널 및 보안 규칙 설계',
        projects: [{ title: 'ReptiLume (Geckora)', slug: 'reptilume' }],
      },
    ],
  },
  {
    id: 'game',
    title: 'Game Development & Systems',
    subtitle: '게임 루프·밸런스 설계, 자체 시뮬레이션 엔진, Godot 2.5D 개발',
    items: [
      {
        name: 'Godot 4 · GDScript',
        level: '실무 활용',
        summary: '2.5D 쿼터뷰 탐색·조사 시스템, CharacterBody3D 물리, GUT 단위 테스트 구성',
        projects: [{ title: 'Project Velka', slug: 'project-velka' }],
      },
      {
        name: 'Simulation & Balance Design',
        level: '주력',
        summary: '투구 단위 물리 엔진, 3년 학사·성장 곡선 보정, 프로 리그·FA·드래프트 경제 설계',
        projects: [{ title: '낫아웃', slug: 'not-out' }],
      },
      {
        name: 'Interactive Narrative & Web Audio',
        level: '실무 활용',
        summary: '4방향 탐색, 기억 수첩·아이템 추리 기믹, 외부 음원 없이 절차적 Web Audio 사운드 구현',
        projects: [
          { title: '오후 4시 17분의 방', slug: 'room-0417' },
          { title: 'Project Velka', slug: 'project-velka' },
        ],
      },
      {
        name: 'Electron Desktop Packaging',
        level: '프로젝트 적용',
        summary: '웹 기반 시뮬레이션 게임의 Windows 데스크톱·Steam 배포 빌드 파이프라인 구축',
        projects: [{ title: '낫아웃', slug: 'not-out' }],
      },
    ],
  },
  {
    id: 'ai-iot',
    title: 'AI, IoT & Cross-Platform',
    subtitle: '하드웨어 센서 연동, 온디바이스 이상 감지, AI 자동화 파이프라인',
    items: [
      {
        name: 'Flutter · Dart',
        level: '실무 활용',
        summary: '실시간 대시보드, 24시간 환경 추이 차트, LED 원격 제어 및 온디바이스 AI 분석 구현',
        projects: [{ title: 'ReptiLume (Geckora)', slug: 'reptilume' }],
      },
      {
        name: 'Arduino UNO R4 WiFi · Embedded',
        level: '실무 활용',
        summary: 'DHT11 온습도 계측, PWM LED 제어, HTTPS REST 기반 클라우드 양방향 통신',
        projects: [
          { title: 'ReptiLume (Geckora)', slug: 'reptilume' },
          { title: 'ShowCare', slug: 'showcare' },
        ],
      },
      {
        name: 'Python · Anomaly Detection',
        level: '프로젝트 적용',
        summary: '선형 회귀 잔차 분석 및 Isolation Forest 기반 사육 환경 이상 감지 모델 검증',
        projects: [{ title: 'ReptiLume (Geckora)', slug: 'reptilume' }],
      },
      {
        name: 'LLM / AI-Assisted Workflows',
        level: '주력',
        summary: 'IGDB 다국어 데이터 번역 자동화, AI GM 설계, 에이전트 기반 멀티 프로젝트 개발 운영',
        projects: [
          { title: '겜자취', slug: 'gamejachwi' },
          { title: 'TRPG·머더 미스터리 플랫폼', slug: 'trpg-platform' },
          { title: '모아비', slug: 'moabi' },
        ],
      },
    ],
  },
];
