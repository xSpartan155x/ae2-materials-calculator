import { ITEMS, ITEM_LABELS } from '../data/items';

type Props = {
  item: string | null;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  dimmed?: boolean;
};

const sizes = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
};

const imgSizes = {
  sm: 'w-6 h-6',
  md: 'w-7 h-7',
  lg: 'w-10 h-10',
};

export default function ItemSlot({ item, count, size = 'md', dimmed = false }: Props) {
  return (
    <div
      className={`${sizes[size]} relative flex items-center justify-center mc-slot flex-shrink-0`}
      title={item ? ITEM_LABELS[item] ?? item : ''}
    >
      {item && ITEMS[item] && (
        <>
          <img
            src={ITEMS[item]}
            alt={ITEM_LABELS[item] ?? item}
            className={`${imgSizes[size]} object-contain`}
            style={{
              imageRendering: 'pixelated',
              opacity: dimmed ? 0.4 : 1,
            }}
          />
          {count !== undefined && count > 1 && (
            <span className="absolute bottom-0 right-0.5 text-white font-bold leading-none mc-count">
              {count}
            </span>
          )}
        </>
      )}
    </div>
  );
}
