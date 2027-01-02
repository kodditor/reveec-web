import { pts, type FaceTones } from "./math";

type IsoBoxProps = {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  tones: FaceTones;
  strokeOpacity?: number;
  className?: string;
};

/** Axis-aligned isometric box with three face tones. */
export function IsoBox({ x, y, z, w, d, h, tones, strokeOpacity = 0.18, className }: IsoBoxProps) {
  const stroke = `rgba(28, 31, 36, ${strokeOpacity})`;
  return (
    <g className={className}>
      <polygon
        points={pts([x, y + d, z + h], [x + w, y + d, z + h], [x + w, y, z + h], [x, y, z + h])}
        fill={tones.top}
        stroke={stroke}
        strokeWidth={0.6}
        strokeLinejoin="round"
      />
      <polygon
        points={pts([x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h])}
        fill={tones.left}
        stroke={stroke}
        strokeWidth={0.6}
        strokeLinejoin="round"
      />
      <polygon
        points={pts([x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h])}
        fill={tones.right}
        stroke={stroke}
        strokeWidth={0.6}
        strokeLinejoin="round"
      />
    </g>
  );
}
