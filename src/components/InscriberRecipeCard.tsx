import ItemSlot from './ItemSlot';
import { InscriberRecipe } from '../data/recipes';
import { ITEM_LABELS } from '../data/items';

type Props = {
  name: string;
  recipe: InscriberRecipe;
};

export default function InscriberRecipeCard({ name, recipe }: Props) {
  return (
    <div className="mc-card p-3 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {/* Inscriber slots */}
        <div className="mc-inscriber-bg p-2 rounded flex flex-col gap-0.5 items-center">
          <ItemSlot item={recipe.top} size="sm" dimmed={!recipe.top} />
          <ItemSlot item={recipe.middle} size="sm" />
          <ItemSlot item={recipe.bottom} size="sm" dimmed={!recipe.bottom} />
        </div>

        {/* Arrow + inscriber icon */}
        <div className="flex flex-col items-center gap-1">
          <img
            src="https://guide-assets.appliedenergistics.org/minecraft-1.20.1/!items/ae2/inscriber.JhPY0yzuJRA8.png"
            className="w-5 h-5 opacity-80"
            style={{ imageRendering: 'pixelated' }}
            alt="inscriber"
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
      </div>
    </div>
  );
}
