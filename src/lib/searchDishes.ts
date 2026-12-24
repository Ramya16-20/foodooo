import type { Dish } from '../data/dishes';

/**
 * Match dishes against a natural-language prompt using transparent, local rules:
 * - any dish keyword contained in the normalized prompt matches
 * - the full normalized prompt appears in the dish name, description, or mood profile
 *
 * Empty or whitespace-only prompts return no results.
 */
export function searchDishes(dishes: readonly Dish[], query: string): Dish[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return [];

  return dishes.filter((dish) => {
    const name = dish.name.toLowerCase();
    const description = dish.description.toLowerCase();
    const moodProfile = dish.moodProfile.toLowerCase();

    return (
      dish.keywords.some((keyword) => normalizedQuery.includes(keyword)) ||
      name.includes(normalizedQuery) ||
      description.includes(normalizedQuery) ||
      moodProfile.includes(normalizedQuery)
    );
  });
}
