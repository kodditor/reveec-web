import { IsoBox } from "./IsoBox";
import { IsoScene } from "./IsoScene";
import { palette, pts } from "./math";

/** BOM sheets with a citation chip accent. */
export function DocumentsBom({ className }: { className?: string }) {
  return (
    <IsoScene
      className={className}
      viewBox="-130 -95 260 190"
      aria-label="BOM documents and citation"
    >
      <ellipse cx="0" cy="64" rx="92" ry="14" fill={palette.hairline} opacity={0.5} />
      <IsoBox x={-40} y={-10} z={0} w={52} d={40} h={3} tones={palette.document} />
      <IsoBox x={-34} y={-16} z={5} w={52} d={40} h={3} tones={palette.document} />
      <IsoBox x={-28} y={-22} z={10} w={52} d={40} h={3} tones={palette.document} />
      {/* Ruled lines on top sheet */}
      <g opacity={0.35} stroke={palette.muted} strokeWidth={0.7}>
        <polyline fill="none" points={pts([-20, -10, 14], [10, -10, 14])} />
        <polyline fill="none" points={pts([-20, -4, 14], [16, -4, 14])} />
        <polyline fill="none" points={pts([-20, 2, 14], [8, 2, 14])} />
      </g>
      {/* Citation chip */}
      <g className="iso-float-slow">
        <IsoBox x={18} y={-28} z={22} w={28} d={14} h={6} tones={palette.primary} />
        <IsoBox x={22} y={-24} z={28} w={16} d={6} h={2} tones={palette.primaryTint} />
      </g>
    </IsoScene>
  );
}
