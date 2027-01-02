import { IsoBox } from "./IsoBox";
import { IsoScene } from "./IsoScene";
import { palette } from "./math";

const layers = [
  { tones: palette.skipped, delay: "0ms" },
  { tones: palette.flagged, delay: "120ms" },
  { tones: palette.primary, delay: "240ms" },
  { tones: palette.pass, delay: "360ms" },
] as const;

/** Qualification stages as an isometric layer stack that lights in sequence. */
export function StageStack({ className }: { className?: string }) {
  return (
    <IsoScene className={className} viewBox="-130 -100 260 200" aria-label="Qualification stages">
      <ellipse cx="0" cy="62" rx="88" ry="14" fill={palette.hairline} opacity={0.55} />
      {layers.map((layer, i) => (
        <g
          key={i}
          className="iso-stage-layer"
          style={{ animationDelay: layer.delay }}
          opacity={0.55}
        >
          <IsoBox x={-36} y={-28} z={i * 14} w={72} d={56} h={10} tones={layer.tones} />
        </g>
      ))}
      {/* Citation chip accent on top layer */}
      <IsoBox x={8} y={-8} z={58} w={22} d={12} h={4} tones={palette.primaryTint} />
    </IsoScene>
  );
}
