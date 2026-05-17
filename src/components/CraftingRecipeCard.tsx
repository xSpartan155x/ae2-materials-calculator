import ItemSlot from './ItemSlot';
import { CraftingRecipe } from '../data/recipes';
import { ITEM_LABELS } from '../data/items';

type Props = {
  name: string;
  recipe: CraftingRecipe;
};

export default function CraftingRecipeCard({ name, recipe }: Props) {
  return (
    <div className="mc-card p-3 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {/* 3x3 Grid */}
        <div className="mc-crafting-bg p-1.5 rounded">
          <div className="grid grid-cols-3 gap-0.5">
            {recipe.pattern.flat().map((cell, i) => (
              <ItemSlot key={i} item={cell} size="sm" />
            ))}
          </div>
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center gap-1">
          <img
            src="https://guide-assets.appliedenergistics.org/minecraft-1.20.1/!items/minecraft/crafting_table.bWxNabAJ5rcL.png"
            className="w-5 h-5 opacity-70"
            style={{ imageRendering: 'pixelated' }}
            alt="crafting"
          />
          <span className="text-[#aaa] mc-text text-xs">➜</span>
        </div>

        {/* Output */}
        <div className="flex flex-col items-center gap-1">
          <ItemSlot item={name} count={recipe.output} size="md" />
        </div>
      </div>
      <div className="mc-text text-[#aaa] text-xs text-center">
        {ITEM_LABELS[name] ?? name}
        {recipe.output > 1 && <span className="text-[#ffd700] ml-1">×{recipe.output}</span>}
      </div>
    </div>
  );
}
