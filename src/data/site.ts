export const SITE = {
  brand: '스튜디오 쾁쾁',
  title: '스튜디오 쾁쾁 — 무료 웹 게임 & 웹 서비스 쇼케이스 | Studio QwapQwap',
  description:
    '설치 없이 바로 즐기는 야구 시뮬레이션 낫아웃, 게임 위키·다락 겜자취, 리듬 액션 요리 게임 오늘의 식재료는 보스입니다!, TRPG·머더 미스터리 플랫폼 테모아, 방탈출 웹 게임, 2.5D 미스터리 호러 Project Velka까지. 스튜디오 쾁쾁(Studio QwapQwap)의 작업물과 개발 포트폴리오.',
  author: '스튜디오 쾁쾁',
  handle: 'Studio-QwapQwap',
  studio: '스튜디오 쾁쾁',
  studioEn: 'Studio QwapQwap',
  affiliation: '동서대학교 소프트웨어전공 · Studio QwapQwap',
  role: 'SOFTWARE & INDIE GAME DEVELOPER',
  headline: '호기심을 물어와 새로운 가능성을 만듭니다.',
  email: 'studio.qwapqwap@gmail.com',
  githubMain: 'https://github.com/Studio-QwapQwap',
  githubStudio: 'https://github.com/Studio-QwapQwap',
  instagram: 'https://www.instagram.com/studio_qwapqwap/',
  threads: 'https://www.threads.com/@studio_qwapqwap',
  socialHandle: '@studio_qwapqwap',
  siteUrl: 'https://studio-qwapqwap.github.io',
} as const;

export const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const PORTFOLIO_TABS = [
  { href: '/portfolio', label: 'Overview' },
  { href: '/projects', label: 'All Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/experience', label: 'Experience' },
  { href: '/devlog', label: 'Dev Log' },
] as const;

export type ProjectCategory =
  | 'game'
  | 'web-service'
  | 'ai-iot'
  | 'university'
  | 'concept';

export type ProjectStatus =
  | 'released'
  | 'in-development'
  | 'prototype'
  | 'planning'
  | 'completed';

export const CATEGORY_META: Record<
  ProjectCategory,
  { label: string; ko: string; description: string }
> = {
  game: {
    label: 'Game',
    ko: '게임',
    description: '시뮬레이션·액션 요리·미스터리 호러·서사형 웹 게임 기획 및 개발',
  },
  'web-service': {
    label: 'Web & Service',
    ko: '웹 · 서비스',
    description: '실사용자 문제를 풀어내는 풀스택 웹 플랫폼, 테이블탑 도구, 업무 웹앱',
  },
  'ai-iot': {
    label: 'AI & IoT',
    ko: 'AI · IoT',
    description: 'AI 에이전트 워크플로우·검증 도구와 센서 기반 스마트 환경 시스템',
  },
  university: {
    label: 'University',
    ko: '대학 프로젝트',
    description: '동서대학교 소프트웨어전공 팀 프로젝트 및 연구·실험 활동',
  },
  concept: {
    label: 'Concept',
    ko: '기획 아카이브',
    description: '구현 전 단계의 게임·웹 도구 콘셉트와 시스템 설계 메모',
  },
};

export const STATUS_META: Record<
  ProjectStatus,
  { label: string; ko: string; tone: string }
> = {
  released: {
    label: 'Released',
    ko: '출시 · 공개',
    tone: 'emerald',
  },
  'in-development': {
    label: 'In Development',
    ko: '개발 중',
    tone: 'blue',
  },
  prototype: {
    label: 'Prototype',
    ko: '프로토타입',
    tone: 'violet',
  },
  planning: {
    label: 'Planning',
    ko: '기획 · 설계',
    tone: 'amber',
  },
  completed: {
    label: 'Completed',
    ko: '완료',
    tone: 'teal',
  },
};

export const CATEGORY_ORDER: ProjectCategory[] = [
  'game',
  'web-service',
  'ai-iot',
  'university',
  'concept',
];

export const STATUS_ORDER: ProjectStatus[] = [
  'released',
  'in-development',
  'prototype',
  'planning',
  'completed',
];
