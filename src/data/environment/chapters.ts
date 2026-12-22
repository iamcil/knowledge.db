import type { Chapter } from '../types';
import { ENVIRONMENT_CHAPTERS_PART_1 } from './chaptersPart1';
import { ENVIRONMENT_CHAPTERS_PART_2 } from './chaptersPart2';

export const ENVIRONMENT_PARTS: string[] = [
  'Systems, Soil & Water',
  'Food & Living Resources',
  'Ecosystems & Sustainability',
];

export const ENVIRONMENT_CHAPTERS: Chapter[] = [
  ...ENVIRONMENT_CHAPTERS_PART_1,
  ...ENVIRONMENT_CHAPTERS_PART_2,
];
