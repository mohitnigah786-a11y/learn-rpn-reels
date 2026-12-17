import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const CREAM = "#f6f1e7";
export const GREEN = "#16453b";
export const SERIF = "Georgia, 'Times New Roman', serif";
export const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
export const SANS = "'Helvetica Neue', Arial, sans-serif";

export const ReelBG: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <AbsoluteFill
    style={{
      background: dark
        ? "radial-gradient(120% 90% at 50% 0%, #1e3f36 0%, #0f2721 60%, #0a1c17 100%)"
        : `radial-gradient(130% 100% at 50% 0%, #fbf8f1 0%, ${CREAM} 55%, #efe7d6 100%)`,
    }}
  />
);

/** Big social caption, bottom-anchored chip with spring-in. */
export const BigCaption: React.FC<{ text: string; dark?: boolean; duration: number; sub?: string; bottom?: number }> = ({ text, dark, duration, sub, bottom = 210 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inS = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const outT = interpolate(frame, [duration - 8, duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: inS * outT, transform: `translateY(${(1 - inS) * 40}px)`, pointerEvents: "none" }}>
      <div style={{ background: dark ? "rgba(10,28,23,0.85)" : "rgba(22,69,59,0.92)", color: "#f6f1e7", padding: "18px 40px", borderRadius: 18, fontSize: 42, fontWeight: 700, fontFamily: SANS, letterSpacing: "-0.01em", textAlign: "center", maxWidth: 920, lineHeight: 1.15 }}>
        {text}
      </div>
      {sub ? <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.16em", textTransform: "uppercase", color: dark ? "#9fb8ac" : "#6b7a6f" }}>{sub}</div> : null}
    </div>
  );
};

/** Small mono kicker above the card — chipped so it reads over UI. */
export const Kicker: React.FC<{ text: string; dark?: boolean; top?: number }> = ({ text, dark, top = 210 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: t, pointerEvents: "none" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, background: dark ? "rgba(10,28,23,0.85)" : "rgba(246,241,231,0.92)", padding: "10px 26px", borderRadius: 999, border: `1px solid ${dark ? "#2d4f44" : "#ddd2bc"}` }}>
        <span style={{ width: 8, height: 8, background: "#c98a2d", display: "inline-block" }} />
        <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.22em", textTransform: "uppercase", color: dark ? "#b8cfc2" : "#3f5246" }}>{text}</span>
      </div>
    </div>
  );
};

/** Serif hook/title card. */
export const HookCard: React.FC<{ lines: string[]; dark?: boolean; accent?: string }> = ({ lines, dark, accent = "#c98a2d" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80 }}>
      {lines.map((l, i) => {
        const s = spring({ frame: frame - i * 7, fps, config: { damping: 18, stiffness: 120 } });
        return (
          <div key={i} style={{ fontFamily: SERIF, fontSize: i === 0 ? 88 : 62, fontWeight: i === 0 ? 700 : 400, color: dark ? "#f6f1e7" : GREEN, textAlign: "center", lineHeight: 1.12, opacity: s, transform: `translateY(${(1 - s) * 50}px)`, marginTop: i ? 18 : 0 }}>
            {i === lines.length - 1 && l.startsWith("*") ? <span style={{ color: accent }}>{l.slice(1)}</span> : l}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** End card: wordmark + CTA. */
export const EndCard: React.FC<{ dark?: boolean }> = ({ dark = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15, stiffness: 110 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 34 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: s, transform: `scale(${0.85 + s * 0.15})` }}>
        <div style={{ width: 84, height: 84, borderRadius: 20, background: GREEN, color: "#f6f1e7", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontSize: 44, fontWeight: 700 }}>L</div>
        <div>
          <div style={{ fontFamily: SERIF, fontSize: 72, fontWeight: 700, color: dark ? "#f6f1e7" : GREEN, letterSpacing: "0.01em" }}>LEARNRPN</div>
          <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.2em", color: dark ? "#9fb8ac" : "#6b7a6f", textTransform: "uppercase" }}>Nursing licensure exams</div>
        </div>
      </div>
      <div style={{ opacity: s, background: "#c98a2d", color: "#0f2721", fontFamily: SANS, fontWeight: 700, fontSize: 40, padding: "20px 56px", borderRadius: 999 }}>
        Try 20 questions free
      </div>
      <div style={{ opacity: s, fontFamily: MONO, fontSize: 24, letterSpacing: "0.14em", color: dark ? "#b8cfc2" : "#5b6b60" }}>learnrpn.com · no card required</div>
    </AbsoluteFill>
  );
};
