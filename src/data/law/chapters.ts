import type { Chapter } from '../types';
import { LAW_CHAPTERS_PART_1 } from './chaptersPart1';
import { LAW_CHAPTERS_PART_2 } from './chaptersPart2';

export const LAW_PARTS: string[] = [
  'Politics & Global Order',
  'Law & Legal Systems',
];

export const LAW_CHAPTERS: Chapter[] = [
  ...LAW_CHAPTERS_PART_1,
  ...LAW_CHAPTERS_PART_2,
];
