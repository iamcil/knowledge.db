import type { Chapter } from '../types';
import { BIOLOGY_CHAPTERS_PART_1 } from './chaptersPart1';
import { BIOLOGY_CHAPTERS_PART_2 } from './chaptersPart2';

export const BIOLOGY_PARTS: string[] = [
  'Cells & Molecular Life',
  'Genetics & Evolution',
  'Organisms & Systems',
];

export const BIOLOGY_CHAPTERS: Chapter[] = [
  ...BIOLOGY_CHAPTERS_PART_1,
  ...BIOLOGY_CHAPTERS_PART_2,
];
