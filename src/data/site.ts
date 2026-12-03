export const SITE = {
  brand: '스튜디오 쾁쾁',
  title: '스튜디오 쾁쾁 — 무료 웹 게임 & 웹 서비스 쇼케이스 | Studio QwapQwap',
  description:
    '설치 없이 바로 즐기는 야구 시뮬레이션 낫아웃, 게임 박물관 겜자취, 2.5D 미스터리 호러 Project Velka, 방탈출 웹 게임까지. 스튜디오 쾁쾁(Studio QwapQwap)의 프로덕트와 포트폴리오.',
  author: '스튜디오 쾁쾁',
  handle: 'Studio-QwapQwap',
  studio: '스튜디오 쾁쾁',
  studioEn: 'Studio QwapQwap',
  affiliation: 'Studio QwapQwap · Indie Game & Web Service Studio',
  role: 'SOFTWARE & INDIE GAME STUDIO',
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
  { href: '/', label: 'Products' },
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
    description: '시뮬레이션·미스터리 호러·서사형 웹 게임 기획 및 개발',
  },
  'web-service': {
    label: 'Web & Service',
    ko: '웹 · 서비스',
    description: '실사용자 문제 해결을 위한 풀스택 웹 플랫폼과 업무 솔루션',
  },
  'ai-iot': {
    label: 'AI & IoT',
    ko: 'AI · IoT',
    description: '센서 데이터·환경 제어·AI 분석을 결합한 스마트 시스템',
  },
  university: {
    label: 'University',
    ko: '대학 프로젝트',
    description: '동서대학교 소프트웨어전공 팀 프로젝트 및 연구 활동',
  },
  concept: {
    label: 'Concept',
    ko: '기획 아카이브',
    description: '공개 가능한 신규 게임·서비스 콘셉트 및 시스템 설계',
  },
};

export const STATUS_META: Record<
  ProjectStatus,
  { label: string; ko: string; tone: string }
> = {
  released: {
    label: 'Released',
    ko: '출시 · 운영 중',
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
