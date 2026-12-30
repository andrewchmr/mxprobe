/** The mark: a dark tile with the green light of an address that passed. Same drawing as icon.svg. */
export function BrandMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="size-6 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* On the dark dashboard the tile needs an edge to be seen. */}
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="6"
        fill="#111111"
        className="stroke-transparent dark:stroke-neutral-600"
      />
      <circle cx="16" cy="16" r="6" fill="#22c55e" />
    </svg>
  );
}
