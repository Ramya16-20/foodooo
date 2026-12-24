import { describe, expect, it } from 'vitest';
import { DISHES, type Dish } from '../data/dishes';
import { searchDishes } from './searchDishes';

const ids = (query: string) => searchDishes(DISHES, query).map((dish) => dish.id);

const sampleDish: Dish = {
  id: 'sample',
  name: 'Alpha Bowl',
  mood: 'tired',
  tagline: 'Test fixture',
  description: 'Creamy sesame dressing over grains',
  calories: 300,
  prepTime: '10 min',
  macros: { protein: '10g', carbs: '40g', fats: '10g' },
  moodProfile: 'Calm focus',
  keywords: ['warm'],
  image: '/referance/sample.png',
};

describe('searchDishes', () => {
  it('returns no results for empty or whitespace-only prompts', () => {
    expect(searchDishes(DISHES, '')).toEqual([]);
    expect(searchDishes(DISHES, '   \n\t ')).toEqual([]);
  });

  it('matches the curated wagyu udon preset prompt', () => {
    expect(ids('wagyu beef udon for rainy evening fatigue')).toEqual(['dish-1', 'dish-2']);
  });

  it('matches the golden turmeric preset prompt', () => {
    expect(ids('golden turmeric reset bowl for digestion')).toEqual(['dish-2']);
  });

  it('matches the cyber spirulina preset prompt', () => {
    const results = ids('cyber spirulina and purple rice superfood');
    expect(results).toContain('dish-3');
    expect(results).toContain('dish-4');
  });

  it('matches the truffle cheese fries preset prompt', () => {
    expect(ids('loaded truffle cheese fries for big win celebration')).toEqual(['dish-5']);
  });

  it('matches keywords case-insensitively', () => {
    expect(ids('TIRED')).toEqual(ids('tired'));
    expect(ids('TIRED')).toEqual(['dish-1', 'dish-2']);
  });

  it('ignores surrounding whitespace and punctuation', () => {
    expect(ids('  udon!!  ')).toEqual(['dish-1']);
  });

  it('matches by name, description, or mood profile', () => {
    expect(searchDishes([sampleDish], 'alpha bowl')).toEqual([sampleDish]);
    expect(searchDishes([sampleDish], 'sesame')).toEqual([sampleDish]);
    expect(searchDishes([sampleDish], 'focus')).toEqual([sampleDish]);
  });

  it('matches by keyword contained in the prompt', () => {
    expect(searchDishes([sampleDish], 'something warm and cozy')).toEqual([sampleDish]);
  });

  it('returns an empty array when nothing matches', () => {
    expect(ids('quantum plasma sushi')).toEqual([]);
  });

  it('does not mutate the dish list', () => {
    const snapshot = [...DISHES];
    searchDishes(DISHES, 'udon');
    expect(DISHES).toEqual(snapshot);
  });
});
