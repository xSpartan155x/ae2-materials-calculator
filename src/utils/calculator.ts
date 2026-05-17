import { RECIPES } from '../data/recipes';

export type MaterialMap = Map<string, number>;

export type CraftingStep = {
  item: string;
  times: number;
};

// Presses are not crafted (they are found), treat as raw
const PRESS_ITEMS = new Set([
  'silicon_press',
  'logic_processor_press',
  'calculation_processor_press',
  'engineering_processor_press',
]);

function getIngredients(item: string): { item: string; qty: number }[] {
  const recipe = RECIPES[item];
  if (!recipe) return [];

  if (recipe.type === 'crafting') {
    const counts: Record<string, number> = {};
    for (const row of recipe.pattern) {
      for (const cell of row) {
        if (cell) counts[cell] = (counts[cell] || 0) + 1;
      }
    }
    return Object.entries(counts).map(([i, qty]) => ({ item: i, qty }));
  }

  if (recipe.type === 'inscriber') {
    const ings: { item: string; qty: number }[] = [];
    if (recipe.top) ings.push({ item: recipe.top, qty: 1 });
    ings.push({ item: recipe.middle, qty: 1 });
    if (recipe.bottom) ings.push({ item: recipe.bottom, qty: 1 });
    return ings;
  }

  if (recipe.type === 'smelting') {
    return [{ item: recipe.input, qty: 1 }];
  }

  return [];
}

export function calculateMaterials(
  targets: Record<string, number>
): { rawMaterials: MaterialMap; craftingSteps: CraftingStep[] } {
  const rawMaterials: MaterialMap = new Map();
  const craftingCounts: Map<string, number> = new Map();

  function expand(item: string, needed: number) {
    const recipe = RECIPES[item];

    if (!recipe || PRESS_ITEMS.has(item)) {
      rawMaterials.set(item, (rawMaterials.get(item) || 0) + needed);
      return;
    }

    const outputQty = recipe.output;
    const batches = Math.ceil(needed / outputQty);
    craftingCounts.set(item, (craftingCounts.get(item) || 0) + batches);

    for (const { item: ing, qty } of getIngredients(item)) {
      expand(ing, qty * batches);
    }
  }

  for (const [item, qty] of Object.entries(targets)) {
    if (qty > 0) expand(item, qty);
  }

  const craftingSteps: CraftingStep[] = Array.from(craftingCounts.entries()).map(
    ([item, times]) => ({ item, times })
  );

  return { rawMaterials, craftingSteps };
}
