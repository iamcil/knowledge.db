import type { Chapter } from '../types';
import { MEDICINE_CHAPTERS_PART_1 } from './chaptersPart1';
import { MEDICINE_CHAPTERS_PART_2 } from './chaptersPart2';

export const MEDICINE_PARTS: string[] = [
  'Foundations & Pathophysiology',
  'Therapeutics & Clinical Practice',
  'Population & Allied Health',
];

export const MEDICINE_CHAPTERS: Chapter[] = [
  ...MEDICINE_CHAPTERS_PART_1,
  ...MEDICINE_CHAPTERS_PART_2,
];
