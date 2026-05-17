import { useState, useMemo } from 'react';
import { CRAFTABLE_OUTPUTS } from '../data/recipes';
import { ITEM_LABELS } from '../data/items';
import { calculateMaterials } from '../utils/calculator';
import ItemSlot from './ItemSlot';

function getStackSize(item: number) {
  if (item === 64) return '1 stack';
  if (item > 64) return `${Math.floor(item / 64)} stacks + ${item % 64}`;
  return item;
}
  
export default function Calculator() {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(CRAFTABLE_OUTPUTS.map((k) => [k, 0]))
  );

  const { rawMaterials, craftingSteps } = useMemo(
    () => calculateMaterials(quantities),
    [quantities]
  );

  const hasTargets = Object.values(quantities).some((v) => v > 0);

  function setQty(item: string, val: string) {
    const n = Math.max(0, parseInt(val) || 0);
    setQuantities((prev) => ({ ...prev, [item]: n }));
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Target selector */}
      <div className="mc-card p-4">
        <div className="mc-text text-[#ffd700] text-sm font-bold mb-3 tracking-wider uppercase">
          What do you want to craft?
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CRAFTABLE_OUTPUTS.map((item) => (
            <div key={item} className="flex flex-col items-center gap-2">
              <ItemSlot item={item} size="lg" count={quantities[item] || undefined} />
              <div className="mc-text text-[#ccc] text-xs text-center leading-tight">
                {ITEM_LABELS[item] ?? item}
              </div>
              <div className="flex items-center gap-1">
                <button
                  className="mc-btn w-6 h-6 flex items-center justify-center text-[#fff] text-sm font-bold"
                  onClick={() => setQty(item, String((quantities[item] || 0) - 1))}
                >
                  −
                </button>
                <input
                  type="number"
                  min={0}
                  value={quantities[item] || ''}
                  placeholder="0"
                  onChange={(e) => setQty(item, e.target.value)}
                  className="mc-input w-12 text-center mc-text text-xs"
                />
                <button
                  className="mc-btn w-6 h-6 flex items-center justify-center text-[#fff] text-sm font-bold"
                  onClick={() => setQty(item, String((quantities[item] || 0) + 1))}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-3">
          <button
            className="mc-btn-secondary mc-text text-xs px-3 py-1"
            onClick={() =>
              setQuantities(Object.fromEntries(CRAFTABLE_OUTPUTS.map((k) => [k, 0])))
            }
          >
            Clear All
          </button>
        </div>
      </div>

      {hasTargets && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Crafting Steps */}
          <div className="mc-card p-4">
            <div className="mc-text text-[#ffd700] text-sm font-bold mb-3 tracking-wider uppercase">
              Crafting Steps
            </div>
            <div className="flex flex-col gap-1">
              {craftingSteps.length === 0 && (
                <p className="mc-text text-[#888] text-xs">No crafting needed.</p>
              )}
              {craftingSteps.map(({ item, times }) => (
                <div
                  key={item}
                  className="flex items-center gap-2 py-1 border-b border-[#333] last:border-0"
                >
                  <ItemSlot item={item} size="sm" />
                  <div className="flex-1">
                    <span className="mc-text text-[#ccc] text-xs">{ITEM_LABELS[item] ?? item}</span>
                  </div>
                  <span className="mc-text text-[#ffd700] text-xs font-bold">×{getStackSize(times)}</span>
                  <RecipeTypeBadge item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Raw Materials */}
          <div className="mc-card p-4">
            <div className="mc-text text-[#ffd700] text-sm font-bold mb-3 tracking-wider uppercase">
              Raw Materials Needed
            </div>
            <div className="flex flex-col gap-1">
              {rawMaterials.size === 0 && (
                <p className="mc-text text-[#888] text-xs">No materials needed.</p>
              )}
              {Array.from(rawMaterials.entries())
                .sort(([, a], [, b]) => b - a)
                .map(([item, qty]) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 py-1 border-b border-[#333] last:border-0"
                  >
                    <ItemSlot item={item} size="sm" />
                    <div className="flex-1">
                      <span className="mc-text text-[#ccc] text-xs">{ITEM_LABELS[item] ?? item}</span>
                    </div>
                    <span className="mc-count-lg mc-text text-[#55ff55] text-sm font-bold">
                      ×{getStackSize(qty)}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { RECIPES } from '../data/recipes';

function RecipeTypeBadge({ item }: { item: string }) {
  const recipe = RECIPES[item];
  if (!recipe) return null;

  const badges: Record<string, { label: string; color: string }> = {
    crafting: { label: 'Craft', color: '#8B6914' },
    inscriber: { label: 'Inscribe', color: '#1a5c8a' },
    smelting: { label: 'Smelt', color: '#8a3a1a' },
  };

  const b = badges[recipe.type];
  if (!b) return null;

  return (
    <span
      className="mc-text text-[10px] px-1.5 py-0.5 rounded"
      style={{ backgroundColor: b.color, color: '#fff' }}
    >
      {b.label}
    </span>
  );
}
