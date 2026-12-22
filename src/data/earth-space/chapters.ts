import type { Chapter } from '../types';
import { EARTH_SPACE_CHAPTERS_PART_1 } from './chaptersPart1';
import { EARTH_SPACE_CHAPTERS_PART_2 } from './chaptersPart2';

export const EARTH_SPACE_PARTS: string[] = [
  'Solid Earth & Time',
  'Atmosphere & Hydrosphere',
  'Space & Cosmology',
];

export const EARTH_SPACE_CHAPTERS: Chapter[] = [
  ...EARTH_SPACE_CHAPTERS_PART_1,
  ...EARTH_SPACE_CHAPTERS_PART_2,
];
