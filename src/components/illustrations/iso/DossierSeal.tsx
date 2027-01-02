import { IsoBox } from "./IsoBox";
import { IsoScene } from "./IsoScene";
import { iso, palette } from "./math";

/** Finished dossier stack with a pass check seal. */
export function DossierSeal({ className }: { className?: string }) {
  const seal = iso(22, -18, 34);
  return (
    <IsoScene
      className={className}
      viewBox="-130 -100 260 200"
      aria-label="Finished dossier with check seal"
    >
      <ellipse cx="0" cy="66" rx="90" ry="14" fill={palette.hairline} opacity={0.5} />
      <IsoBox x={-34} y={-22} z={0} w={58} d={44} h={8} tones={palette.document} />
      <IsoBox x={-30} y={-18} z={10} w={58} d={44} h={8} tones={palette.primaryTint} />
      <IsoBox x={-26} y={-14} z={20} w={58} d={44} h={10} tones={palette.primary} />
      <g className="iso-float-slow">
        <circle cx={seal.x} cy={seal.y} r={16} fill={palette.pass.left} />
        <circle cx={seal.x} cy={seal.y} r={12} fill={palette.pass.top} />
        <path
          d={`M ${seal.x - 5} ${seal.y} l 3.5 3.5 7 -8`}
          fill="none"
          stroke={palette.surface}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </IsoScene>
  );
}
