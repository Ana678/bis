export interface PromotionTier {
  count: number;
  percent: number;
}

export const PROMOTION: PromotionTier[] = [
  { count: 2, percent: 5 },
  { count: 3, percent: 10 },
  { count: 4, percent: 15 },
];
