import type { Chapter } from '../types';
import { ARTS_CHAPTERS_PART_1 } from './chaptersPart1';
import { ARTS_CHAPTERS_PART_2 } from './chaptersPart2';

export const ARTS_PARTS: string[] = [
  'Visual Arts & Music',
  'Architecture, Stage, Screen & Design',
];

export const ARTS_CHAPTERS: Chapter[] = [
  ...ARTS_CHAPTERS_PART_1,
  ...ARTS_CHAPTERS_PART_2,
];
