import type { Chapter } from '../types';
import { LITERATURE_CHAPTERS_PART_1 } from './chaptersPart1';
import { LITERATURE_CHAPTERS_PART_2 } from './chaptersPart2';

export const LITERATURE_PARTS: string[] = [
  'Linguistics, Signs & Meaning',
  'Poetics, Narrative & World Literature',
];

export const LITERATURE_CHAPTERS: Chapter[] = [
  ...LITERATURE_CHAPTERS_PART_1,
  ...LITERATURE_CHAPTERS_PART_2,
];
