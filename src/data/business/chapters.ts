import type { Chapter } from '../types';
import { BUSINESS_CHAPTERS_PART_1 } from './chaptersPart1';
import { BUSINESS_CHAPTERS_PART_2 } from './chaptersPart2';

export const BUSINESS_PARTS: string[] = [
  'Accounting & Finance',
  'Strategy, Marketing & Operations',
];

export const BUSINESS_CHAPTERS: Chapter[] = [
  ...BUSINESS_CHAPTERS_PART_1,
  ...BUSINESS_CHAPTERS_PART_2,
];
