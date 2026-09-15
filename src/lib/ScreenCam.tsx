import { Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";

export type CamKey = { frame: number; x: number; y: number; s: number; rot?: number };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Vertical-canvas camera over a UI screenshot. (x,y) is the CSS point in the
 * source page to focus at card center; s is zoom (1 = srcW maps to cardW px).
 */
export const ScreenCam: React.FC<{
  src: string;
  srcW: number;
  srcH: number;
  keys: CamKey[];
  cardW?: number;
  cardH?: number;
  cx?: number;
  cy?: number;
  chrome?: boolean;
  url?: string;
  radius?: number;
  shadow?: boolean;
  ease?: (t: number) => number;
}> = ({
  src, srcW, srcH, keys,
  cardW = 1000, cardH = 780, cx = 540, cy = 930,
  chrome = true, url = "learnrpn.com", radius = 28, shadow = true,
  ease = Easing.bezier(0.33, 0, 0.15, 1),
}) => {
  const frame = useCurrentFrame();
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (frame >= keys[i].frame && frame <= keys[i + 1].frame) { a = keys[i]; b = keys[i + 1]; break; }
  }
  const t = a.frame === b.frame ? 1 : interpolate(frame, [a.frame, b.frame], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease,
  });
  const x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t);
  const s = lerp(a.s, b.s, t), rot = lerp(a.rot ?? 0, b.rot ?? 0, t);

  const k = (cardW / srcW) * s;
  const chromeH = chrome ? 64 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: cx - cardW / 2,
        top: cy - (cardH + chromeH) / 2,
        width: cardW,
        height: cardH + chromeH,
        borderRadius: radius,
        overflow: "hidden",
        background: "#fff",
        boxShadow: shadow ? "0 40px 90px rgba(23,45,38,0.35), 0 8px 24px rgba(23,45,38,0.18)" : undefined,
      }}
    >
      {chrome ? (
        <div style={{ height: chromeH, background: "#f4efe6", display: "flex", alignItems: "center", padding: "0 26px", gap: 14 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {["#e0675f", "#e8b93e", "#4fae62"].map((c) => (
              <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />
            ))}
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div style={{ background: "#fff", borderRadius: 999, padding: "7px 26px", fontSize: 20, fontFamily: "ui-monospace, monospace", color: "#5b6258", border: "1px solid #e5ddcb" }}>
              {url}
            </div>
          </div>
          <div style={{ width: 60 }} />
        </div>
      ) : null}
      <div style={{ position: "relative", width: cardW, height: cardH, overflow: "hidden", background: "#faf7f0" }}>
        <Img
          src={staticFile(src)}
          style={{
            position: "absolute",
            left: cardW / 2 - x * k,
            top: cardH / 2 - y * k,
            width: srcW * k,
            height: srcH * k,
            transform: rot ? `rotate(${rot}deg)` : undefined,
            transformOrigin: `${x * k}px ${y * k}px`,
          }}
        />
      </div>
    </div>
  );
};
