export function Logo({ showText = true }: { showText?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid size-8 place-items-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-[18px] text-primary"
          aria-hidden="true"
        >
          <path
            d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 12 4 7.5M12 12l8-4.5M12 12v9"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </svg>
      </div>
      {showText && (
        <span className="text-lg font-semibold tracking-tight">
          Work<span className="text-primary">Trace</span>
        </span>
      )}
    </div>
  );
}
