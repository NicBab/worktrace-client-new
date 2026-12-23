"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function FormDialog({
  title,
  icon,
  description,
  onClose,
  className,
  children,
}: {
  title: string;
  icon?: ReactNode;
  description?: string;
  onClose: () => void;
  className: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => node?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={`m-auto max-h-[94dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-xl border border-border bg-background p-5 text-foreground backdrop:bg-black/80 sm:p-6 ${className}`}
    >
      <header className="relative space-y-1.5 pr-6">
        <h2
          id={`${id}-title`}
          className="flex items-center gap-2 text-lg leading-none font-semibold tracking-tight"
        >
          {icon}
          {title}
        </h2>
        {description && (
          <p id={`${id}-description`} className="text-sm text-muted-foreground">
            {description}
          </p>
        )}
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-md text-muted-foreground hover:text-foreground wt-focus-ring"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </header>
      {children}
    </dialog>
  );
}
