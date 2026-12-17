import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";

export type CamKey = { frame: number; x: number; y: number; s: number };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Full-bleed vertical camera over a mobile screenshot (390x844 CSS).
 * (x,y) = CSS point focused at canvas center-ish; s=1 fits 1080 width.
 * source CSS px -> canvas px factor: (1080/390)*s = 2.77*s. */
export const MobileCam: React.FC<{
  src: string;
  keys: CamKey[];
  focusY?: number; // where the focused point lands vertically (default 960)
  ease?: (t: number) => number;
}> = ({ src, keys, focusY = 960, ease = Easing.bezier(0.33, 0, 0.15, 1) }) => {
  const frame = useCurrentFrame();
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (frame >= keys[i].frame && frame <= keys[i + 1].frame) { a = keys[i]; b = keys[i + 1]; break; }
  }
  const t = a.frame === b.frame ? 1 : interpolate(frame, [a.frame, b.frame], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease,
  });
  const x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t);
  const s = lerp(a.s, b.s, t);
  const k = (1080 / 390) * s;

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#f6f1e7" }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          left: 540 - x * k,
          top: focusY - y * k,
          width: 390 * k,
          height: 844 * k,
        }}
      />
      {/* subtle edge vignette only — keeps UI readable everywhere */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(to bottom, rgba(246,241,231,0.55) 0%, rgba(246,241,231,0) 7%, rgba(246,241,231,0) 92%, rgba(246,241,231,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};
