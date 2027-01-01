import { useId, useState } from "react";
import { cn } from "@/lib/cn";

/** Signature chip: a traceable source next to a computed value. */
export function CitationChip({
  label,
  detail,
  className,
}: {
  label: string;
  detail: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <span className={cn("inline-flex max-w-full flex-col items-start gap-1", className)}>
      <button
        type="button"
        className="inline-flex max-w-full items-center rounded-sm border border-hairline bg-subtle px-1.5 py-0.5 font-mono tabular text-caption text-ink transition-colors duration-[180ms] ease-out hover:border-primary/30 hover:bg-primary-tint"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
      </button>
      {open ? (
        <span
          id={panelId}
          role="note"
          className="max-w-prose rounded-sm border border-hairline bg-surface px-2 py-1.5 text-caption text-muted"
        >
          {detail}
        </span>
      ) : null}
    </span>
  );
}
