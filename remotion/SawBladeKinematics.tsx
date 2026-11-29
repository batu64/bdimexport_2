// Precision Saw Blade & Diamond Cutter Kinematics Loop (Remotion 4.0 — offline render).
// Metinsiz, UI chrome'suz, kesintisiz 8 sn döngü: diş adımı tam katı kadar dönerek frame 0 === frame 240 sağlar.
// Sağ ağırlıklı kompozisyon: sol %42 sakin koyu lacivert alan → Hero H1 okunurluğu tam korunur.
// Yalnız lib/ui/tokens.ts renkleri kullanılır.
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { color, darkColor } from "../lib/ui/tokens";

const TAU = Math.PI * 2;
const hexA = (hex: string, a: number) => {
  const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${n.join(",")},${a})`;
};

const TEETH = 36; // 10° / diş → 6 diş = 60° tam periyodik dönüş (mod 1 tam örtüşür)
const CX = 910;
const CY = 360;

export function SawBladeKinematics() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;

  // 36 diş * 10° = 360°; 60° (6 diş adımı) tam dönüş → frame 0 ile frame 240 piksel piksel özdeş!
  const bladeDeg = t * 60;
  const counterDeg = -t * 36;
  const pulse = 0.5 + 0.5 * Math.sin(TAU * t * 2);

  // Parametrik testere diş ve karbür uç (TCT) geometrisi
  const outerR = 232;
  const gulletR = 212;
  const bodyR = 222;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 72% 82% at 75% 48%, ${darkColor.brand} 0%, ${color.primary} 56%, ${darkColor.bg} 100%)`,
      }}
    >
      <svg viewBox="0 0 1280 720" width="100%" height="100%">
        <defs>
          <radialGradient id="bladeGlow">
            <stop offset="0%" stopColor={color.accentOnDark} stopOpacity="0.22" />
            <stop offset="55%" stopColor={color.highlight} stopOpacity="0.08" />
            <stop offset="100%" stopColor={darkColor.bg} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tipGlint">
            <stop offset="0%" stopColor={color.highlight} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color.highlight} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* İnce teknik kılavuz noktaları (sağa doğru belirginleşen fade) */}
        {Array.from({ length: 20 * 11 }, (_, idx) => {
          const gx = idx % 20;
          const gy = Math.floor(idx / 20);
          const x = 60 + gx * 62;
          const y = 45 + gy * 63;
          const fade = Math.min(1, Math.max(0, (x - 360) / 480));
          const wave = 0.5 + 0.5 * Math.sin(TAU * (t + gx * 0.03 + gy * 0.03));
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={1.4}
              fill={hexA(color.bg, (0.04 + 0.09 * wave) * fade)}
            />
          );
        })}

        {/* Arka kalibrasyon halkası */}
        <circle cx={CX} cy={CY} r={275} fill="url(#bladeGlow)" />
        <g transform={`rotate(${counterDeg} ${CX} ${CY})`}>
          <circle
            cx={CX}
            cy={CY}
            r={268}
            fill="none"
            stroke={hexA(color.accentOnDark, 0.24)}
            strokeWidth={1.3}
            strokeDasharray="4 10"
          />
          <circle
            cx={CX}
            cy={CY}
            r={290}
            fill="none"
            stroke={hexA(color.highlight, 0.16)}
            strokeWidth={1}
            strokeDasharray="16 12"
          />
        </g>

        {/* Dönen Hassas TCT Daire Testere Gövdesi (75Cr1 + Sessiz Lazer Kanallar + COMBI Delikler) */}
        <g transform={`rotate(${bladeDeg} ${CX} ${CY})`}>
          {/* Ana çelik gövde diski */}
          <circle
            cx={CX}
            cy={CY}
            r={bodyR}
            fill={hexA(darkColor.surface, 0.72)}
            stroke={hexA(color.accentOnDark, 0.42)}
            strokeWidth={2}
          />
          <circle
            cx={CX}
            cy={CY}
            r={168}
            fill="none"
            stroke={hexA(color.bg, 0.14)}
            strokeWidth={1.2}
          />
          <circle
            cx={CX}
            cy={CY}
            r={105}
            fill="none"
            stroke={hexA(color.accentOnDark, 0.25)}
            strokeWidth={1.2}
            strokeDasharray="8 6"
          />

          {/* 36 parametrik karbür uç (TCT) & genleşme yarığı */}
          {Array.from({ length: TEETH }, (_, i) => {
            const ang = (i * 360) / TEETH;
            const rad = (ang * Math.PI) / 180;
            const x1 = CX + Math.cos(rad) * gulletR;
            const y1 = CY + Math.sin(rad) * gulletR;
            const x2 = CX + Math.cos(rad + 0.04) * outerR;
            const y2 = CY + Math.sin(rad + 0.04) * outerR;
            return (
              <g key={i}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={hexA(color.accentOnDark, 0.45)}
                  strokeWidth={1.6}
                />
                <circle
                  cx={x2}
                  cy={y2}
                  r={3.2}
                  fill={color.highlight}
                  opacity={0.78}
                />
              </g>
            );
          })}

          {/* 6 sessiz lazer genleşme S-kanalı (her 60°'de bir → tam dönme simetrisi!) */}
          {Array.from({ length: 6 }, (_, i) => {
            const ang = i * 60;
            return (
              <g key={`slot-${i}`} transform={`rotate(${ang} ${CX} ${CY})`}>
                <path
                  d={`M ${CX + 128} ${CY - 6} Q ${CX + 158} ${CY + 14} ${CX + 195} ${CY - 4}`}
                  fill="none"
                  stroke={hexA(color.highlight, 0.42)}
                  strokeWidth={2}
                  strokeLinecap="round"
                />
                <circle cx={CX + 128} cy={CY - 6} r={3.5} fill={color.accentOnDark} />
                {/* COMBI pim deliği halkası */}
                <circle
                  cx={CX + 62}
                  cy={CY}
                  r={6.5}
                  fill={darkColor.bg}
                  stroke={hexA(color.bg, 0.35)}
                  strokeWidth={1.4}
                />
              </g>
            );
          })}

          {/* Merkez göbek (Arbor Bore) */}
          <circle
            cx={CX}
            cy={CY}
            r={34}
            fill={darkColor.bg}
            stroke={color.highlight}
            strokeWidth={2.2}
          />
          <circle
            cx={CX}
            cy={CY}
            r={18}
            fill="none"
            stroke={hexA(color.accentOnDark, 0.4)}
            strokeWidth={1.2}
          />
        </g>

        {/* Sabit optik lazer balans parıltısı */}
        <circle cx={CX + 232} cy={CY} r={18 + pulse * 6} fill="url(#tipGlint)" />
        <circle cx={CX + 232} cy={CY} r={3.5} fill={color.highlight} />
      </svg>

      {/* Sol metin alanı koruma degradesi */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, ${hexA(color.primary, 0.88)} 0%, ${hexA(color.primary, 0.42)} 45%, ${hexA(color.primary, 0)} 74%)`,
        }}
      />
    </AbsoluteFill>
  );
}
