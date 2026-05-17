import ItemSlot from './ItemSlot';
import { SmeltingRecipe } from '../data/recipes';
import { ITEM_LABELS } from '../data/items';

type Props = {
  name: string;
  recipe: SmeltingRecipe;
};

export default function SmeltingRecipeCard({ name, recipe }: Props) {
  return (
    <div className="mc-card p-3 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {/* Furnace layout */}
        <div className="mc-smelting-bg p-2 rounded flex flex-col gap-1 items-center">
          <ItemSlot item={recipe.input} size="sm" />
          <div className="flex flex-col items-center gap-0.5">
            <div className="w-4 h-0.5 bg-orange-400 rounded" />
            <div className="w-3 h-0.5 bg-orange-300 rounded opacity-70" />
            <div className="w-2 h-0.5 bg-yellow-200 rounded opacity-50" />
          </div>
        </div>

        {/* Arrow + furnace icon */}
        <div className="flex flex-col items-center gap-1">
          <img
            src="https://guide-assets.appliedenergistics.org/minecraft-1.20.1/!items/minecraft/furnace.pqoFU4ZnkWjZ.png"
            className="w-5 h-5 opacity-80"
            style={{ imageRendering: 'pixelated' }}
            alt="furnace"
          />
          <span className="text-[#aaa] mc-text text-xs">➜</span>
        </div>

        {/* Output */}
        <div className="flex flex-col items-center gap-1">
          <ItemSlot item={name} size="md" />
        </div>
      </div>
      <div className="mc-text text-[#aaa] text-xs text-center">
        {ITEM_LABELS[name] ?? name}
        <span className="text-[#f4a] ml-1">🔥 {recipe.xp} XP</span>
      </div>
    </div>
  );
}
