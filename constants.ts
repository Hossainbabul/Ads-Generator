
import { AdSize, AspectRatio } from './types';

export const SUPPORTED_ASPECT_RATIOS: { label: string; value: AspectRatio }[] = [
  { label: 'Landscape (16:9)', value: '16:9' },
  { label: 'Square (1:1)', value: '1:1' },
  { label: 'Portrait (9:16)', value: '9:16' },
  { label: 'Standard (4:3)', value: '4:3' },
  { label: 'Tall (3:4)', value: '3:4' },
];

export const BANNER_SIZES: AdSize[] = [
  { label: 'Leaderboard', width: 728, height: 90 },
  { label: 'Full Banner', width: 468, height: 60 },
  { label: 'Medium Rectangle', width: 300, height: 250 },
  { label: 'Large Rectangle', width: 336, height: 280 },
  { label: 'Skyscraper', width: 120, height: 600 },
  { label: 'Wide Skyscraper', width: 160, height: 600 },
  { label: 'Square', width: 250, height: 250 },
  { label: 'Mobile Banner', width: 320, height: 50 },
  { label: 'Large Mobile Banner', width: 320, height: 100 },
];
