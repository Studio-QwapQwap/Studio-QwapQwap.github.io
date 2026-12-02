export const SITE = {
  brand: 'SABI.DEV',
  title: 'SABI.DEV — 스튜디오 쾁쾁 | Software Developer & Game Creator',
  description:
    '아이디어를 실제 서비스로. 소프트웨어 개발자이자 인디 게임 제작자 스튜디오 쾁쾁(Studio-QwapQwap · Studio 쾁쾁)의 포트폴리오와 개발 기록.',
  author: '스튜디오 쾁쾁',
  handle: 'Studio-QwapQwap',
  studio: 'Studio 쾁쾁',
  studioEn: 'Studio QwapQwap',
  affiliation: '동서대학교 소프트웨어전공 · Studio 쾁쾁',
  role: 'SOFTWARE DEVELOPER & GAME CREATOR',
  headline: '아이디어를 실제 서비스로.',
  email: 'studio.qwapqwap@gmail.com',
  githubPersonal: 'https://github.com/Studio-QwapQwap',
  githubStudio: 'https://github.com/Studio-QwapQwap',
  siteUrl: 'https://studio-qwapqwap.github.io',
} as const;

export const NAV_ITEMS = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/experience', label: 'Experience' },
  { href: '/devlog', label: 'Dev Log' },
  { href: '/contact', label: 'Contact' },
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
