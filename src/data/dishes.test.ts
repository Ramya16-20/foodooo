import { describe, expect, it } from 'vitest';
import { DISHES } from './dishes';

const MOODS = ['tired', 'healthy', 'celebratory'] as const;

describe('dish catalogue', () => {
  it('contains six demo dishes', () => {
    expect(DISHES).toHaveLength(6);
  });

  it('uses unique ids', () => {
    const ids = DISHES.map((dish) => dish.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('curates at least two dishes for every mood', () => {
    for (const mood of MOODS) {
      const dishesForMood = DISHES.filter((dish) => dish.mood === mood);
      expect(dishesForMood.length, `expected dishes for ${mood}`).toBeGreaterThanOrEqual(2);
    }
  });

  it('provides complete, display-ready metadata for every dish', () => {
    for (const dish of DISHES) {
      expect(dish.name.trim().length, `${dish.id} name`).toBeGreaterThan(0);
      expect(dish.tagline.trim().length, `${dish.id} tagline`).toBeGreaterThan(0);
      expect(dish.description.trim().length, `${dish.id} description`).toBeGreaterThan(0);
      expect(dish.moodProfile.trim().length, `${dish.id} moodProfile`).toBeGreaterThan(0);
      expect(Number.isInteger(dish.calories) && dish.calories > 0, `${dish.id} calories`).toBe(true);
      expect(dish.prepTime, `${dish.id} prepTime`).toMatch(/^\d+ min$/);
      expect(dish.image, `${dish.id} image`).toMatch(/^\/referance\/.+\.(png|jpe?g|webp)$/);
    }
  });

  it('defines macro values and keywords for every dish', () => {
    for (const dish of DISHES) {
      for (const macro of [dish.macros.protein, dish.macros.carbs, dish.macros.fats]) {
        expect(macro, `${dish.id} macro`).toMatch(/^\d+g$/);
      }

      expect(dish.keywords.length, `${dish.id} keywords`).toBeGreaterThanOrEqual(3);
      for (const keyword of dish.keywords) {
        expect(keyword, `${dish.id} keyword casing`).toBe(keyword.toLowerCase());
        expect(keyword.trim().length, `${dish.id} keyword`).toBeGreaterThan(0);
      }
      expect(new Set(dish.keywords).size, `${dish.id} duplicate keywords`).toBe(dish.keywords.length);
    }
  });
});
