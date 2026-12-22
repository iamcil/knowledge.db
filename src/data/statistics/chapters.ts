import type { Chapter } from '../types';
import { STATS_CHAPTERS_PART_1 } from './chaptersPart1';
import { STATS_CHAPTERS_PART_2 } from './chaptersPart2';

export const STATS_PARTS: string[] = [
  'Probability Foundations',
  'Description & Inference',
  'Bayesian & Linear Models',
  'Causality & Design',
];

export const STATS_CHAPTERS: Chapter[] = [
  ...STATS_CHAPTERS_PART_1,
  ...STATS_CHAPTERS_PART_2,
];
