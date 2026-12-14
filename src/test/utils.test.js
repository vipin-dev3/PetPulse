import { describe, it, expect } from 'vitest';
import { formatINR } from '../utils/formatCurrency';
import { calculateDailyNutrition } from '../utils/nutritionCalculator';

describe('formatINR', () => {
  it('formats standard and large INR numbers using the Indian numbering system', () => {
    expect(formatINR(0)).toBe('₹0');
    expect(formatINR(650)).toBe('₹650');
    expect(formatINR(1200)).toBe('₹1,200');
    expect(formatINR(150000)).toBe('₹1,50,000');
  });

  it('handles null, undefined, and NaN gracefully', () => {
    expect(formatINR(null)).toBe('₹0');
    expect(formatINR(undefined)).toBe('₹0');
    expect(formatINR(Number.NaN)).toBe('₹0');
  });
});

describe('calculateDailyNutrition', () => {
  it('computes RER and MER accurately for an active adult neutered dog', () => {
    const result = calculateDailyNutrition({
      weightKg: 32.4,
      species: 'Dog',
      lifeStage: 'Adult',
      neutered: true,
      activityLevel: 'High',
      goal: 'Maintain',
    });

    const expectedRer = Math.round(70 * Math.pow(32.4, 0.75));
    const expectedMer = Math.round(expectedRer * 2.0); // 1.6 + 0.4
    expect(result.rer).toBe(expectedRer);
    expect(result.mer).toBe(expectedMer);
    expect(result.dailyKcal).toBe(expectedMer);
    expect(result.morningKcal + result.eveningKcal).toBe(expectedMer);
    expect(Number(result.estimatedCups)).toBeCloseTo(expectedMer / 375, 1);
  });

  it('adjusts multipliers for cats and weight loss goals', () => {
    const catLoss = calculateDailyNutrition({
      weightKg: 4.5,
      species: 'Cat',
      neutered: true,
      goal: 'Weight Loss',
    });
    const catGain = calculateDailyNutrition({
      weightKg: 4.5,
      species: 'Cat',
      neutered: false,
      goal: 'Gain Weight',
    });

    expect(catLoss.dailyKcal).toBeLessThan(catGain.dailyKcal);
  });

  it('computes puppy growth energy higher than senior maintenance energy', () => {
    const puppy = calculateDailyNutrition({
      weightKg: 10,
      species: 'Dog',
      lifeStage: 'Puppy/Kitten',
      activityLevel: 'Moderate',
    });
    const senior = calculateDailyNutrition({
      weightKg: 10,
      species: 'Dog',
      lifeStage: 'Senior',
      neutered: true,
      activityLevel: 'Moderate',
    });

    expect(puppy.dailyKcal).toBeGreaterThan(senior.dailyKcal);
  });

  it('falls back safely to 5 kg for invalid or non-positive weight inputs', () => {
    const fallback = calculateDailyNutrition({ weightKg: 'invalid' });
    const fiveKg = calculateDailyNutrition({ weightKg: 5 });
    expect(fallback).toEqual(fiveKg);
  });
});
