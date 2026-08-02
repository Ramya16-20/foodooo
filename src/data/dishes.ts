export interface Dish {
  id: string;
  name: string;
  mood: 'tired' | 'healthy' | 'celebratory';
  tagline: string;
  description: string;
  calories: number;
  prepTime: string;
  macros: { protein: string; carbs: string; fats: string };
  moodProfile: string;
  keywords: string[];
  image: string;
}

export const DISHES: Dish[] = [
  {
    id: 'dish-1',
    name: 'Smoked Bone Broth & Hand-Pulled Udon',
    mood: 'tired',
    tagline: 'Deep soothing warmth for exhausted neural pathways',
    description: 'Slow-simmered 24-hour wagyu bone broth with black garlic oil, tender beef slices, wood ear mushrooms, and hand-stretched udon noodles.',
    calories: 520,
    prepTime: '18 min',
    macros: { protein: '38g', carbs: '45g', fats: '18g' },
    moodProfile: 'Cortisol reduction & restorative gut warmth',
    keywords: ['tired', 'rainy', 'comfort', 'soup', 'warm', 'broth', 'ramen', 'udon', 'noodles', 'exhausted', 'night', 'late'],
    image: '/referance/Gemini_Generated_Image_aat9lqaat9lqaat9.png',
  },
  {
    id: 'dish-2',
    name: 'Golden Turmeric & Roasted Squash Bowl',
    mood: 'tired',
    tagline: 'Soft digestive reset with serotonin-promoting complex carbs',
    description: 'Kabocha squash purée dusted with golden turmeric spice, charred pumpkin seeds, coconut cream drizzle, and sprouted quinoa.',
    calories: 390,
    prepTime: '14 min',
    macros: { protein: '16g', carbs: '58g', fats: '10g' },
    moodProfile: 'Tryptophan boost & gentle metabolic soothing',
    keywords: ['tired', 'vegan', 'squash', 'turmeric', 'warm', 'soup', 'gentle', 'light', 'rest', 'evening', 'spice'],
    image: '/referance/Gemini_Generated_Image_hcv3g0hcv3g0hcv3.png',
  },
  {
    id: 'dish-3',
    name: 'Steamed Macro Superfood Power Bowl',
    mood: 'healthy',
    tagline: 'Clean omega-rich nourishment with soft-boiled egg & edamame',
    description: 'Fresh broccoli florets, edamame, cucumber ribbons, shredded carrots, toasted sunflower seeds, and organic grain blend with dill yogurt drizzle.',
    calories: 440,
    prepTime: '12 min',
    macros: { protein: '34g', carbs: '38g', fats: '14g' },
    moodProfile: 'Omega-3 brain fog clearance & steady energy',
    keywords: ['healthy', 'light', 'egg', 'macro', 'superfood', 'clean', 'protein', 'fresh', 'post-workout', 'green', 'salad'],
    image: '/referance/Gemini_Generated_Image_wfoo9uwfoo9uwfoo.png',
  },
  {
    id: 'dish-4',
    name: 'Cyber-Spirulina & Boba Alchemy Bowl',
    mood: 'healthy',
    tagline: 'Futuristic antioxidant surge with blue spirulina & purple rice',
    description: 'Blue spirulina glass noodles over black forbidden rice, mango ribbons, matcha pesto drizzle, chili threads, and marine collagen pearls.',
    calories: 460,
    prepTime: '15 min',
    macros: { protein: '30g', carbs: '52g', fats: '12g' },
    moodProfile: 'Antioxidant flood & high-clarity focus boost',
    keywords: ['healthy', 'cyber', 'futuristic', 'spirulina', 'blue', 'purple', 'rice', 'boba', 'alchemy', 'clean', 'modern'],
    image: '/referance/Gemini_Generated_Image_zbovmczbovmczbov.png',
  },
  {
    id: 'dish-5',
    name: 'Truffle Glazed Cheese Steak Fries',
    mood: 'celebratory',
    tagline: 'High-dopamine umami crunch celebrating big milestones',
    description: 'Hand-cut russet fries smothered in melted cave-aged cheddar, smoked bacon lardons, black truffle gravy, and scallion crisp.',
    calories: 780,
    prepTime: '15 min',
    macros: { protein: '28g', carbs: '68g', fats: '44g' },
    moodProfile: 'Dopamine surge & sensory celebration',
    keywords: ['celebratory', 'fries', 'truffle', 'cheese', 'bacon', 'rich', 'party', 'reward', 'feast', 'heavy', 'indulgence'],
    image: '/referance/Gemini_Generated_Image_bcqixwbcqixwbcqi.png',
  },
  {
    id: 'dish-6',
    name: 'Stellar Ember Trio & Artisanal Tasting Plate',
    mood: 'celebratory',
    tagline: 'Multi-sensory culinary celebration with ember-roasted reductions',
    description: 'Artisanal molecular gastronomy tasting featuring smoked honey glazes, ember-dusted caramel, and glowing amber sphere reductions.',
    calories: 620,
    prepTime: '20 min',
    macros: { protein: '24g', carbs: '55g', fats: '32g' },
    moodProfile: 'Endorphin uplift & sensory euphoria',
    keywords: ['celebratory', 'ember', 'molecular', 'tasting', 'gourmet', 'honey', 'amber', 'luxury', 'party', 'special'],
    image: '/referance/Gemini_Generated_Image_yrv8lhyrv8lhyrv8.png',
  }
];

