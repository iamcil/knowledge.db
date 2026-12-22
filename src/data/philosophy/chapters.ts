import type { Chapter } from '../types';
import { PHILOSOPHY_CHAPTERS_PART_1 } from './chaptersPart1';
import { PHILOSOPHY_CHAPTERS_PART_2 } from './chaptersPart2';

export const PHILOSOPHY_PARTS: string[] = [
  'Foundations, Mind & Knowledge',
  'Ethics, Society, Language & Science',
];

export const PHILOSOPHY_CHAPTERS: Chapter[] = [
  ...PHILOSOPHY_CHAPTERS_PART_1,
  ...PHILOSOPHY_CHAPTERS_PART_2,
];
