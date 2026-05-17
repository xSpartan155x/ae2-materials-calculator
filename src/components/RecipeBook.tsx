import { RECIPES } from '../data/recipes';
import CraftingRecipeCard from './CraftingRecipeCard';
import InscriberRecipeCard from './InscriberRecipeCard';
import SmeltingRecipeCard from './SmeltingRecipeCard';

export default function RecipeBook() {
  const entries = Object.entries(RECIPES);
  const crafting = entries.filter(([, r]) => r.type === 'crafting');
  const inscriber = entries.filter(([, r]) => r.type === 'inscriber');
  const smelting = entries.filter(([, r]) => r.type === 'smelting');

  return (
    <div className="flex flex-col gap-4">
      <Section title="Crafting Table">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {crafting.map(([name, recipe]) => (
            <CraftingRecipeCard key={name} name={name} recipe={recipe as never} />
          ))}
        </div>
      </Section>
      <Section title="Inscriber">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {inscriber.map(([name, recipe]) => (
            <InscriberRecipeCard key={name} name={name} recipe={recipe as never} />
          ))}
        </div>
      </Section>
      <Section title="Smelting">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {smelting.map(([name, recipe]) => (
            <SmeltingRecipeCard key={name} name={name} recipe={recipe as never} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className="mc-text text-[#ffd700] text-sm font-bold tracking-wider uppercase">{title}</span>
        <div className="flex-1 h-px bg-[#555]" />
      </div>
      {children}
    </div>
  );
}
