import type { Chapter } from '../types';
import { GEOGRAPHY_CHAPTERS_PART_1 } from './chaptersPart1';
import { GEOGRAPHY_CHAPTERS_PART_2 } from './chaptersPart2';

export const GEOGRAPHY_PARTS: string[] = [
  'Earth, Maps & Spatial Tools',
  'Human, Economic & Urban Geography',
];

export const GEOGRAPHY_CHAPTERS: Chapter[] = [
  ...GEOGRAPHY_CHAPTERS_PART_1,
  ...GEOGRAPHY_CHAPTERS_PART_2,
];
