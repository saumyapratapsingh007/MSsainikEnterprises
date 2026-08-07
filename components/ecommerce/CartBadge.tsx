export function CartBadge({ count = 0 }: { count?: number }) {
  return (
    <span className="grid size-5 place-items-center rounded-full bg-[var(--color-chilli)] text-[10px] font-medium text-white">
      {count}
    </span>
  );
}
