import type { ReactNode, SVGAttributes } from "react";
import { cn } from "@/lib/cn";

type IsoSceneProps = SVGAttributes<SVGSVGElement> & {
  children: ReactNode;
  /** ViewBox centered around the scene. */
  viewBox?: string;
  animate?: "float" | "none";
  className?: string;
};

/** Shared SVG frame for isometric scenes. */
export function IsoScene({
  children,
  viewBox = "-120 -90 240 180",
  animate = "float",
  className,
  ...props
}: IsoSceneProps) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn(
        "h-full w-full overflow-visible",
        animate === "float" && "iso-float",
        className,
      )}
      {...props}
    >
      {children}
    </svg>
  );
}
