import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
  hover = false,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-md border border-hairline bg-surface p-5",
        hover && "transition-shadow duration-[180ms] ease-out hover:shadow-soft",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
