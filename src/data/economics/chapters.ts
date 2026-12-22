import type { Chapter } from '../types';
import { ECONOMICS_CHAPTERS_PART_1 } from './chaptersPart1';
import { ECONOMICS_CHAPTERS_PART_2 } from './chaptersPart2';

export const ECONOMICS_PARTS: string[] = [
  'Microeconomics & Incentives',
  'Macroeconomics & Policy',
];

export const ECONOMICS_CHAPTERS: Chapter[] = [
  ...ECONOMICS_CHAPTERS_PART_1,
  ...ECONOMICS_CHAPTERS_PART_2,
];
