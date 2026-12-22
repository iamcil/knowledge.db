import type { Chapter } from '../types';
import { RELIGION_CHAPTERS_PART_1 } from './chaptersPart1';
import { RELIGION_CHAPTERS_PART_2 } from './chaptersPart2';

export const RELIGION_PARTS: string[] = [
  'Foundations & Comparative Study',
  'World Traditions & Modernity',
];

export const RELIGION_CHAPTERS: Chapter[] = [
  ...RELIGION_CHAPTERS_PART_1,
  ...RELIGION_CHAPTERS_PART_2,
];
