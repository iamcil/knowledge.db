import type { Chapter } from '../types';
import { MATH_CHAPTERS_PART_1 } from './chaptersPart1';
import { MATH_CHAPTERS_PART_2 } from './chaptersPart2';

export const MATH_PARTS: string[] = [
  'Number & Algebra',
  'Linear & Geometric Structure',
  'Calculus & Analysis',
  'Discrete & Applied',
];

export const MATH_CHAPTERS: Chapter[] = [
  ...MATH_CHAPTERS_PART_1,
  ...MATH_CHAPTERS_PART_2,
];
