import type { Chapter } from '../types';
import { HISTORY_CHAPTERS_PART_1 } from './chaptersPart1';
import { HISTORY_CHAPTERS_PART_2 } from './chaptersPart2';

export const HISTORY_PARTS: string[] = [
  'Foundations & Antiquity',
  'Modern & Comparative History',
];

export const HISTORY_CHAPTERS: Chapter[] = [
  ...HISTORY_CHAPTERS_PART_1,
  ...HISTORY_CHAPTERS_PART_2,
];
