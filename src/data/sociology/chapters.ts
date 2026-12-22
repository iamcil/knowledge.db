import type { Chapter } from '../types';
import { SOCIOLOGY_CHAPTERS_PART_1 } from './chaptersPart1';
import { SOCIOLOGY_CHAPTERS_PART_2 } from './chaptersPart2';

export const SOCIOLOGY_PARTS: string[] = [
  'Theory, Culture & Inequality',
  'Institutions, Evolution & Society',
];

export const SOCIOLOGY_CHAPTERS: Chapter[] = [
  ...SOCIOLOGY_CHAPTERS_PART_1,
  ...SOCIOLOGY_CHAPTERS_PART_2,
];
