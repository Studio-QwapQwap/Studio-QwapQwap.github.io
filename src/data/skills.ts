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
    subtitle: '반응형 UI, 상태 관리, Canvas 3D, 오프라인 PWA, 정적/하이브리드 웹 구축',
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
        name: 'Next.js 16 · Tailwind CSS',
        level: '주력',
        summary: '게임 위키·컬렉션 아카이브, 스트리밍 SSR, 국내 게임 거래 마켓 UI 구축',
        projects: [{ title: '겜자취', slug: 'gamejachwi' }],
      },
      {
        name: 'Vanilla JS · Canvas · Astro · PWA',
        level: '실무 활용',
        summary: '순수 Canvas 60fps 3D 주사위, 4MB 단일 HTML 웹 게임, 정적 사이트 및 Service Worker 구현',
        projects: [
          { title: '테모아 (TaleMoa)', slug: 'trpg-platform' },
          { title: '오후 4시 17분의 방', slug: 'room-0417' },
          { title: '끝담', slug: 'kkeutdam' },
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
    subtitle: '서버리스 엣지 배포, 관계형 DB 설계, 검색 최적화, 인증·스토리지 보안',
    items: [
      {
        name: 'Cloudflare Workers & D1',
        level: '주력',
        summary: '엣지 API 배포, HMAC-SHA256 세이브 서명 검증, D1 기반 D1/D7 코호트 분석',
        projects: [
          { title: '낫아웃', slug: 'not-out' },
          { title: '겜자취', slug: 'gamejachwi' },
        ],
      },
      {
        name: 'PostgreSQL · Prisma · Supabase',
        level: '주력',
        summary: '정규화 카탈로그·GRAC 등급·거래 마켓 스키마, pg_trgm 검색, 비공개 아바타 버킷 운영',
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
        summary: '소셜 OAuth 로그인, 서버 측 권한·프로필 공개 범위 검증, 거래 접근 제어 및 무결성 서명',
        projects: [
          { title: '겜자취', slug: 'gamejachwi' },
          { title: '낫아웃', slug: 'not-out' },
        ],
      },
      {
        name: 'Firebase Realtime Database',
        level: '실무 활용',
        summary: '아두이노 센서 데이터 실시간 동기화, 원격 제어 채널 및 보안 규칙 설계',
        projects: [{ title: 'ReptiLume', slug: 'reptilume' }],
      },
    ],
  },
  {
    id: 'game',
    title: 'Game Development & 3D',
    subtitle: 'Unity·Godot 엔진 개발, Blender/Three.js 3D 파이프라인, 시뮬레이션·서사 설계',
    items: [
      {
        name: 'Godot 4.7 · GDScript',
        level: '실무 활용',
        summary: '2.5D 쿼터뷰 탐색, 5개 맵 3D GLB 통합, Skeleton2D 리깅, 심리스 컷씬 및 GUT 테스트',
        projects: [{ title: 'Project Velka', slug: 'project-velka' }],
      },
      {
        name: 'Unity 6 (URP 2D) · C# · WebGL 2',
        level: '실무 활용',
        summary: '9:16 세로형 리듬 액션 전투·웨이브·보스 구현 및 정적 호스팅용 WebGL 분할 로더 구축',
        projects: [{ title: '오늘의 식재료는 보스입니다!', slug: 'boss-cuisine' }],
      },
      {
        name: 'Three.js · Blender (GLB)',
        level: '실무 활용',
        summary: 'Blender Python 스크립트로 9개 프로 구장 및 17-본 스킨드 3D 선수 제작·Three.js 지연 렌더링',
        projects: [
          { title: '낫아웃', slug: 'not-out' },
          { title: 'Project Velka', slug: 'project-velka' },
        ],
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
        summary: '4방향 방탈출 탐색, 테이블탑 세션 테이블, 외부 음원 없이 절차적 Web Audio 사운드 합성',
        projects: [
          { title: '오후 4시 17분의 방', slug: 'room-0417' },
          { title: '테모아 (TaleMoa)', slug: 'trpg-platform' },
          { title: 'Project Velka', slug: 'project-velka' },
        ],
      },
      {
        name: 'Electron Desktop Packaging',
        level: '프로젝트 적용',
        summary: '웹 기반 시뮬레이션 게임의 Windows 데스크톱·배포 빌드 파이프라인 구축',
        projects: [{ title: '낫아웃', slug: 'not-out' }],
      },
    ],
  },
  {
    id: 'ai-iot',
    title: 'AI, IoT & Cross-Platform',
    subtitle: '하드웨어 센서 연동, 온디바이스 이상 감지, AI 에이전트 스킬·검증 자동화',
    items: [
      {
        name: 'Flutter · Dart',
        level: '실무 활용',
        summary: '실시간 대시보드, 24시간 환경 추이 차트, LED 원격 제어 및 온디바이스 회귀 분석 구현',
        projects: [{ title: 'ReptiLume', slug: 'reptilume' }],
      },
      {
        name: 'Arduino UNO R4 WiFi · Embedded',
        level: '실무 활용',
        summary: 'DHT11 온습도 계측, PWM LED 제어, HTTPS REST 기반 클라우드 양방향 통신',
        projects: [
          { title: 'ReptiLume', slug: 'reptilume' },
          { title: 'ShowCare', slug: 'showcare' },
        ],
      },
      {
        name: 'Python · Validation & Anomaly Detection',
        level: '실무 활용',
        summary: '표준 라이브러리 기반 시나리오 JSON 자동 검증기, Isolation Forest 및 시계열 잔차 실험 검증',
        projects: [
          { title: '쾁쾁 시나리오 스킬', slug: 'qwapqwap-scenario-skill' },
          { title: 'ReptiLume', slug: 'reptilume' },
        ],
      },
      {
        name: 'AI Agent Skills & LLM Workflows',
        level: '주력',
        summary: '3장르 서사 설계·독립 검수 오픈소스 스킬(SKILL.md) 제작, IGDB 다국어 번역 자동화 파이프라인',
        projects: [
          { title: '쾁쾁 시나리오 스킬', slug: 'qwapqwap-scenario-skill' },
          { title: '겜자취', slug: 'gamejachwi' },
          { title: '모아비', slug: 'moabi' },
        ],
      },
    ],
  },
];
