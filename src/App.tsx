import { useState } from 'react';
import Calculator from './components/Calculator';
import RecipeBook from './components/RecipeBook';

type Tab = 'calculator' | 'recipes';

export default function App() {
  const [tab, setTab] = useState<Tab>('calculator');

  return (
    <div className="min-h-screen mc-bg">
      <header className="mc-header">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <img
            src="https://guide-assets.appliedenergistics.org/minecraft-1.20.1/!items/ae2/cell_component_64k.SDemPvUwo5hA.png"
            className="w-10 h-10"
            style={{ imageRendering: 'pixelated' }}
            alt="AE2"
          />
          <div>
            <h1 className="mc-text text-[#ffd700] text-xl font-bold tracking-widest">
              AE2 Materials Calculator
            </h1>
            <p className="mc-text text-[#aaa] text-xs">Applied Energistics 2 · Cell Components</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 flex gap-1 pb-0">
          <TabBtn active={tab === 'calculator'} onClick={() => setTab('calculator')}>
            Calculator
          </TabBtn>
          <TabBtn active={tab === 'recipes'} onClick={() => setTab('recipes')}>
            Recipe Book
          </TabBtn>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {tab === 'calculator' ? <Calculator /> : <RecipeBook />}
      </main>
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`mc-text text-xs px-4 py-2 mc-tab ${active ? 'mc-tab-active' : 'mc-tab-inactive'}`}
    >
      {children}
    </button>
  );
}
