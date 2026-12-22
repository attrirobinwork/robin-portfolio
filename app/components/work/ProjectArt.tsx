/** Isometric illustrations for projects that have no screenshots yet. */

type P = [number, number, number];
const iso = ([x, y, z]: P) => `${(800 + (x - y) * 52).toFixed(1)},${(560 + (x + y) * 30 - z * 60).toFixed(1)}`;

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.round(Math.min(255, v * k));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};

function Box({ at: [x, y, z], size: [w, d, h], color }: { at: P; size: P; color: string }) {
  const face = (pts: P[], k: number) => <polygon points={pts.map(iso).join(" ")} fill={shade(color, k)} />;
  return (
    <g>
      {face([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], 0.62)}
      {face([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], 0.4)}
      {face([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], 1)}
    </g>
  );
}

const WHITE = "#e9ecf2";
const DARK = "#39404d";

function Erp({ color }: { color: string }) {
  const heights = [[4, 2.6, 1.4], [3, 1.8, 2.4], [1.6, 2.8, 0.8]];
  return heights.flatMap((row, i) =>
    row.map((h, j) => (
      <Box key={`${i}${j}`} at={[i * 2.6 - 4, j * 2.6 - 4, 0]} size={[2.1, 2.1, h]} color={(i + j) % 3 === 1 ? WHITE : (i * j) % 2 ? DARK : color} />
    )),
  );
}

function Freight({ color }: { color: string }) {
  const c = [[-5, -3, 0, color], [-5, -0.6, 0, DARK], [-5, 1.8, 0, WHITE], [-5, -3, 1.7, WHITE], [-5, -0.6, 1.7, color], [-5, -3, 3.4, DARK]] as const;
  return (
    <>
      {c.map(([x, y, z, fill], i) => <Box key={i} at={[x, y, z]} size={[5, 2.1, 1.6]} color={fill} />)}
      <Box at={[2.4, -1, 0.3]} size={[3.6, 1.8, 1.7]} color={color} />
      <Box at={[6.1, -1, 0.3]} size={[1.2, 1.8, 1.2]} color={WHITE} />
    </>
  );
}

function Pharma({ color }: { color: string }) {
  return (
    <>
      <Box at={[-5, -5, 0]} size={[10, 10, 0.4]} color={DARK} />
      {[0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3].map((j) => {
        const [x, y] = iso([i * 2.3 - 3.4, j * 2.3 - 3.4, 0.7]).split(",").map(Number);
        const taken = i + j * 4 === 6 || i + j * 4 === 11;
        return taken ? (
          <ellipse key={`${i}${j}`} cx={x} cy={y + 14} rx={44} ry={25} fill="#20252e" />
        ) : (
          <g key={`${i}${j}`}>
            <path d={`M${x - 36} ${y + 12}v-52a36 36 0 0 1 72 0v52a36 20 0 0 1 -72 0z`} fill={WHITE} />
            <path d={`M${x - 36} ${y - 18}v-22a36 36 0 0 1 72 0v22a36 20 0 0 1 -72 0z`} fill={color} />
          </g>
        );
      }))}
    </>
  );
}

function Grocery({ color }: { color: string }) {
  const goods = [[0, 0, WHITE, 1.4], [1, 0, "#ffc04d", 0.9], [2, 0, "#7bd389", 1.6], [0, 1, "#7bd389", 0.8], [1, 1, WHITE, 1.8], [2, 1, "#ffc04d", 1.1]] as const;
  return (
    <>
      {[4, 2, 0].reverse().map((z, s) => (
        <g key={z}>
          <Box at={[-4.5, -3, z * 1.15]} size={[9, 5, 0.3]} color={color} />
          {goods.map(([i, j, fill, h], k) => (
            <Box key={k} at={[(((i + s) % 3) * 2.9) - 4, j * 2.3 - 2.6, z * 1.15 + 0.3]} size={[1.9, 1.6, Math.min(h, 1.6)]} color={fill} />
          ))}
        </g>
      ))}
    </>
  );
}

function Vault({ color }: { color: string }) {
  return (
    <>
      <Box at={[-5.5, -5.5, 0]} size={[11, 11, 0.4]} color={DARK} />
      <Box at={[-3, -3, 0.4]} size={[6, 6, 4.4]} color={color} />
      <g transform="translate(800 560)">
        <g transform="matrix(0.866 -0.5 0 1 -78 -28)">
          <circle r="74" fill="#14171d" />
          <circle r="54" fill="none" stroke={WHITE} strokeWidth="10" />
          {[0, 60, 120].map((a) => <rect key={a} x="-50" y="-5" width="100" height="10" fill={WHITE} transform={`rotate(${a})`} />)}
        </g>
      </g>
      {[[-5, 4], [4.2, 4.2], [4, -5]].map(([x, y], i) => <Box key={i} at={[x, y, 0.4]} size={[1.1, 1.1, 0.5 + i * 0.5]} color={WHITE} />)}
    </>
  );
}

const art: Record<string, (p: { color: string }) => React.ReactNode> = {
  erp: Erp, nexushaul: Freight, "nir-pharma": Pharma, "anything-instantly": Grocery, vaultspace: Vault,
};

export default function ProjectArt({ slug, color }: { slug: string; color: string }) {
  const Art = art[slug] ?? Erp;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden className="h-full w-full" style={{ background: shade(color, 0.16) }}>
      <g transform="translate(112 96) scale(0.86)">
        <Art color={color} />
      </g>
    </svg>
  );
}
