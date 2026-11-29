// Metal Laser & Precision Fabrication Ambient Loop (Remotion 4.0 — offline render).
// Metinsiz, UI chrome'suz, kesintisiz 8 sn döngü (t = frame / durationInFrames, periyodik sin/cos/mod1).
// Sağ ağırlıklı kompozisyon: sol %42 sakin koyu lacivert alan → Hero H1 okunurluğu tam korunur.
// Yalnız lib/ui/tokens.ts renkleri kullanılır.
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { color, darkColor } from "../lib/ui/tokens";

const TAU = Math.PI * 2;
const hexA = (hex: string, a: number) => {
  const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${n.join(",")},${a})`;
};

// İzometrik sac & boru lazer kesim konturları (sağ %58 tuval)
const SHEET_CONTOUR: [number, number][] = [
  [540, 210],
  [840, 130],
  [1140, 240],
  [840, 340],
];

const KERF_PATH: [number, number][] = [
  [620, 230],
  [780, 185],
  [930, 235],
  [1040, 200],
  [960, 275],
  [820, 295],
  [690, 260],
  [620, 230],
];

function samplePoly(pts: [number, number][], p: number): [number, number] {
  const total = pts.length - 1;
  const scaled = ((p % 1) + 1) % 1 * total;
  const i = Math.floor(scaled);
  const frac = scaled - i;
  const [x1, y1] = pts[i];
  const [x2, y2] = pts[Math.min(i + 1, total)];
  return [x1 + (x2 - x1) * frac, y1 + (y2 - y1) * frac];
}

export function MetalLaserPrecision() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;

  const [lx, ly] = samplePoly(KERF_PATH, t);
  const pulse = 0.5 + 0.5 * Math.sin(TAU * t * 2);
  const floatY = Math.sin(TAU * t) * 7;
  const tubeShift = (t * 2) % 1;

  // Sac plaka poligon stringi
  const sheetPts = SHEET_CONTOUR.map((p) => p.join(",")).join(" ");
  const kerfPts = KERF_PATH.map((p) => p.join(",")).join(" ");

  // Alt bölümde dönen 3D boru / profil kesim kafesi
  const tubeX1 = 600;
  const tubeX2 = 1120;
  const tubeY = 485;
  const laserTubeX = 640 + Math.sin(TAU * t) * 190 + 180;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 72% 82% at 76% 42%, ${darkColor.brand} 0%, ${color.primary} 56%, ${darkColor.bg} 100%)`,
      }}
    >
      <svg viewBox="0 0 1280 720" width="100%" height="100%">
        <defs>
          <radialGradient id="laserTipGlow">
            <stop offset="0%" stopColor={color.highlight} stopOpacity="1" />
            <stop offset="45%" stopColor={color.highlight} stopOpacity="0.45" />
            <stop offset="100%" stopColor={color.highlight} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tealNodeGlow">
            <stop offset="0%" stopColor={color.accentOnDark} stopOpacity="0.9" />
            <stop offset="100%" stopColor={color.accentOnDark} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color.highlight} stopOpacity="0" />
            <stop offset="65%" stopColor={color.highlight} stopOpacity="0.7" />
            <stop offset="100%" stopColor={color.highlight} stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Koordinat CNC tabla noktaları (sağa doğru belirginleşen fade) */}
        {Array.from({ length: 20 * 11 }, (_, idx) => {
          const gx = idx % 20;
          const gy = Math.floor(idx / 20);
          const x = 60 + gx * 62;
          const y = 45 + gy * 63;
          const fade = Math.min(1, Math.max(0, (x - 360) / 480));
          const wave = 0.5 + 0.5 * Math.sin(TAU * (t + gx * 0.04 + gy * 0.03));
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={1.4}
              fill={hexA(color.bg, (0.04 + 0.1 * wave) * fade)}
            />
          );
        })}

        {/* Üst sahne: İzometrik sac plaka + Fiber lazer kesim kafası */}
        <g transform={`translate(0 ${floatY})`}>
          {/* Sac plaka tel kafes */}
          <polygon
            points={sheetPts}
            fill={hexA(darkColor.surface, 0.45)}
            stroke={hexA(color.accentOnDark, 0.34)}
            strokeWidth={1.6}
          />
          {/* Büküm eksen çizgisi */}
          <line
            x1={690}
            y1={170}
            x2={990}
            y2={290}
            stroke={hexA(color.accentOnDark, 0.22)}
            strokeWidth={1.2}
            strokeDasharray="6 6"
          />

          {/* Lazer kesim kerf yolu */}
          <polyline
            points={kerfPts}
            fill="none"
            stroke={hexA(color.highlight, 0.48)}
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {/* Lazer kafası + dikey ışın */}
          <line
            x1={lx}
            y1={Math.max(40, ly - 155)}
            x2={lx}
            y2={ly}
            stroke="url(#beamGrad)"
            strokeWidth={2.4}
          />
          <rect
            x={lx - 11}
            y={Math.max(20, ly - 172)}
            width={22}
            height={28}
            rx={3}
            fill={darkColor.surface}
            stroke={color.accentOnDark}
            strokeWidth={1.5}
          />
          <circle cx={lx} cy={ly} r={24 + pulse * 10} fill="url(#laserTipGlow)" />
          <circle cx={lx} cy={ly} r={4} fill={color.highlight} />
          <circle
            cx={lx}
            cy={ly}
            r={12 + pulse * 8}
            fill="none"
            stroke={hexA(color.highlight, 0.5 - pulse * 0.3)}
            strokeWidth={1.2}
          />
        </g>

        {/* Alt sahne: 3D Boru & Profil Lazer Kesim ekseni */}
        <g>
          <line
            x1={tubeX1}
            y1={tubeY - 26}
            x2={tubeX2}
            y2={tubeY - 26}
            stroke={hexA(color.accentOnDark, 0.32)}
            strokeWidth={1.5}
          />
          <line
            x1={tubeX1}
            y1={tubeY + 26}
            x2={tubeX2}
            y2={tubeY + 26}
            stroke={hexA(color.accentOnDark, 0.32)}
            strokeWidth={1.5}
          />
          {/* Profil üzeri tab-and-slot lazer delikleri */}
          {[0, 1, 2, 3, 4].map((k) => {
            const px = 650 + k * 98;
            const ringScale = 0.5 + 0.5 * Math.sin(TAU * (t + k * 0.2));
            return (
              <g key={k}>
                <ellipse
                  cx={px}
                  cy={tubeY}
                  rx={12}
                  ry={26}
                  fill="none"
                  stroke={hexA(color.accentOnDark, 0.22 + 0.18 * ringScale)}
                  strokeWidth={1.2}
                />
                <rect
                  x={px + 26}
                  y={tubeY - 7}
                  width={22}
                  height={14}
                  rx={3}
                  fill="none"
                  stroke={hexA(color.highlight, 0.35)}
                  strokeWidth={1.3}
                />
              </g>
            );
          })}

          {/* Hareketli optik tarayıcı noktası */}
          <line
            x1={laserTubeX}
            y1={tubeY - 75}
            x2={laserTubeX}
            y2={tubeY - 26}
            stroke={hexA(color.accentOnDark, 0.55)}
            strokeWidth={1.6}
          />
          <circle cx={laserTubeX} cy={tubeY - 26} r={14} fill="url(#tealNodeGlow)" />
          <circle cx={laserTubeX} cy={tubeY - 26} r={3.5} fill={color.accentOnDark} />
          <circle
            cx={tubeX1 + tubeShift * (tubeX2 - tubeX1)}
            cy={tubeY}
            r={3}
            fill={color.highlight}
            opacity={Math.sin(Math.PI * tubeShift)}
          />
        </g>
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
