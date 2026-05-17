export type CraftingRecipe = {
  type: 'crafting';
  pattern: (string | null)[][];
  output: number;
};

export type InscriberRecipe = {
  type: 'inscriber';
  top: string | null;
  middle: string;
  bottom: string | null;
  output: number;
};

export type SmeltingRecipe = {
  type: 'smelting';
  input: string;
  xp: number;
  output: number;
};

export type Recipe = CraftingRecipe | InscriberRecipe | SmeltingRecipe;

export const RECIPES: Record<string, Recipe> = {
  cell_component_1k: {
    type: 'crafting',
    output: 1,
    pattern: [
      ["redstone", "certus_quartz_crystal", "redstone"],
      ["certus_quartz_crystal", "logic_processor", "certus_quartz_crystal"],
      ["redstone", "certus_quartz_crystal", "redstone"],
    ],
  },
  cell_component_4k: {
    type: 'crafting',
    output: 1,
    pattern: [
      ["redstone", "calculation_processor", "redstone"],
      ["cell_component_1k", "quartz_glass", "cell_component_1k"],
      ["redstone", "cell_component_1k", "redstone"],
    ],
  },
  cell_component_16k: {
    type: 'crafting',
    output: 1,
    pattern: [
      ["glowstone_dust", "calculation_processor", "glowstone_dust"],
      ["cell_component_4k", "quartz_glass", "cell_component_4k"],
      ["glowstone_dust", "cell_component_4k", "glowstone_dust"],
    ],
  },
  cell_component_64k: {
    type: 'crafting',
    output: 1,
    pattern: [
      ["glowstone_dust", "calculation_processor", "glowstone_dust"],
      ["cell_component_16k", "quartz_glass", "cell_component_16k"],
      ["glowstone_dust", "cell_component_16k", "glowstone_dust"],
    ],
  },
  cell_component_256k: {
    type: 'crafting',
    output: 1,
    pattern: [
      ["sky_dust", "calculation_processor", "sky_dust"],
      ["cell_component_64k", "quartz_glass", "cell_component_64k"],
      ["sky_dust", "cell_component_64k", "sky_dust"],
    ],
  },
  quartz_glass: {
    type: 'crafting',
    output: 4,
    pattern: [
      ["certus_quartz_crystal", "glass", "certus_quartz_crystal"],
      ["glass", "certus_quartz_crystal", "glass"],
      ["certus_quartz_crystal", "glass", "certus_quartz_crystal"],
    ],
  },
  printed_silicon: {
    type: 'inscriber',
    top: 'silicon_press',
    middle: 'silicon',
    bottom: null,
    output: 1,
  },
  printed_logic_processor: {
    type: 'inscriber',
    top: 'logic_processor_press',
    middle: 'gold_ingot',
    bottom: null,
    output: 1,
  },
  printed_calculation_processor: {
    type: 'inscriber',
    top: 'calculation_processor_press',
    middle: 'certus_quartz_crystal',
    bottom: null,
    output: 1,
  },
  logic_processor: {
    type: 'inscriber',
    top: 'printed_logic_processor',
    middle: 'printed_silicon',
    bottom: 'redstone',
    output: 1,
  },
  calculation_processor: {
    type: 'inscriber',
    top: 'printed_calculation_processor',
    middle: 'printed_silicon',
    bottom: 'redstone',
    output: 1,
  },
  engineering_processor: {
    type: 'inscriber',
    top: 'engineering_processor_press',
    middle: 'quartz',
    bottom: null,
    output: 1,
  },
  silicon: {
    type: 'smelting',
    input: 'certus_quartz_dust',
    xp: 0.35,
    output: 1,
  },
  sky_dust: {
    type: 'smelting',
    input: 'sky_stone_block',
    xp: 0.35,
    output: 1,
  },
};

export const CRAFTABLE_OUTPUTS = [
  'cell_component_1k',
  'cell_component_4k',
  'cell_component_16k',
  'cell_component_64k',
  'cell_component_256k',
];
