import { IsoBox } from "./IsoBox";
import { IsoScene } from "./IsoScene";
import { iso, palette, pts } from "./math";

/** Shipping crate crossing a simple border line. */
export function BorderCrossing({ className }: { className?: string }) {
  const a = iso(-70, 10, 0);
  const b = iso(70, -10, 0);
  return (
    <IsoScene
      className={className}
      viewBox="-140 -90 280 190"
      aria-label="Shipment crossing a border"
    >
      <ellipse cx="0" cy="68" rx="100" ry="16" fill={palette.hairline} opacity={0.5} />
      {/* Ground plane suggestion */}
      <polygon
        points={pts([-80, 40, 0], [80, 40, 0], [80, -40, 0], [-80, -40, 0])}
        fill={palette.subtle}
        opacity={0.85}
      />
      {/* Border line */}
      <line
        x1={a.x}
        y1={a.y}
        x2={b.x}
        y2={b.y}
        stroke={palette.ink}
        strokeOpacity={0.35}
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      {/* Posts */}
      <IsoBox x={-8} y={-36} z={0} w={6} d={6} h={28} tones={palette.primary} />
      <IsoBox x={-4} y={24} z={0} w={6} d={6} h={28} tones={palette.primary} />
      {/* Crate */}
      <g className="iso-float-slow">
        <IsoBox x={-18} y={-14} z={0} w={36} d={28} h={24} tones={palette.wood} />
        <IsoBox x={-4} y={-6} z={24} w={12} d={10} h={4} tones={palette.primaryTint} />
      </g>
    </IsoScene>
  );
}
