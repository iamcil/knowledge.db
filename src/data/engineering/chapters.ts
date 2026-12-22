import type { Chapter } from '../types';
import { ENGINEERING_CHAPTERS_PART_1 } from './chaptersPart1';
import { ENGINEERING_CHAPTERS_PART_2 } from './chaptersPart2';

export const ENGINEERING_PARTS: string[] = [
  'Mechanical & Aero',
  'Electrical & Signals',
  'Civil, Chem & Bio',
];

export const ENGINEERING_CHAPTERS: Chapter[] = [
  ...ENGINEERING_CHAPTERS_PART_1,
  ...ENGINEERING_CHAPTERS_PART_2,
];
