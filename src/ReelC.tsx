import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import { MobileCam } from "./lib/MobileCam";
import { ReelBG, BigCaption, Kicker, EndCard, SERIF, MONO } from "./lib/ReelKit";

const sfx = (p: string) => staticFile(`audio/sfx/${p}`);

// Reel C v2 — "Exam Day", mobile UI. 1440f = 48s.
const TimerCard: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 20], [0.8, 1], { extrapolateRight: "clamp" });
  const blink = Math.floor(frame / 15) % 2 === 0;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 30 }}>
      <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.3em", color: "#9fb8ac", textTransform: "uppercase" }}>Time remaining</div>
      <div style={{ fontFamily: SERIF, fontSize: 150, fontWeight: 700, color: "#f6f1e7", transform: `scale(${s})`, fontVariantNumeric: "tabular-nums" }}>
        04:59:5{blink ? "8" : "7"}
      </div>
      <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.2em", color: "#c98a2d", textTransform: "uppercase" }}>150 questions · adaptive CAT</div>
    </AbsoluteFill>
  );
};

export const ReelC: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={90}>
      <ReelBG dark />
      <TimerCard />
      <Audio src={sfx("counter/clock-tick-single.mp3")} volume={0.55} />
      <Audio src={sfx("impact/bass-hit-short.mp3")} volume={0.45} />
    </Sequence>

    <Sequence from={90} durationInFrames={190}>
      <MobileCam src="mscreens/m17-mockexam.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 189, x: 195, y: 500, s: 1.07 },
      ]} />
      <Kicker text="The real interface" />
      <Sequence from={30}><BigCaption duration={160} text="No feedback until the end" sub="pearson VUE-style exam room" /></Sequence>
      <Audio src={sfx("transition/air-woosh-deep.mp3")} volume={0.45} />
    </Sequence>

    <Sequence from={280} durationInFrames={140}>
      <MobileCam src="mscreens/m20-tools.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 139, x: 195, y: 470, s: 1.15 },
      ]} />
      <Kicker text="On-screen tools" />
      <Sequence from={25}><BigCaption duration={115} text="SI labs + calculator, in-exam" /></Sequence>
      <Audio src={sfx("ui/pop-electric.mp3")} volume={0.45} />
    </Sequence>

    <Sequence from={420} durationInFrames={90}>
      <MobileCam src="mscreens/m21-q2.png" keys={[
        { frame: 0, x: 195, y: 480, s: 1.05 },
        { frame: 89, x: 195, y: 520, s: 1.15 },
      ]} />
      <Kicker text="Matrix items" top={200} />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={510} durationInFrames={90}>
      <MobileCam src="mscreens/m09-question.png" keys={[
        { frame: 0, x: 195, y: 480, s: 1.05 },
        { frame: 89, x: 195, y: 540, s: 1.15 },
      ]} />
      <Kicker text="Select all that apply" top={200} />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={600} durationInFrames={130}>
      <MobileCam src="mscreens/m15-rationale-lower.png" keys={[
        { frame: 0, x: 195, y: 400, s: 1.05 },
        { frame: 129, x: 195, y: 480, s: 1.18 },
      ]} />
      <Kicker text="Exhibit items" top={200} />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={730} durationInFrames={200}>
      <MobileCam src="mscreens/m06-dashboard-lower.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 199, x: 195, y: 520, s: 1.07 },
      ]} />
      <Kicker text="Every rep is tracked" />
      <Sequence from={35}><BigCaption duration={165} text="Pacing, accuracy, focus areas" sub="measured against your own history" /></Sequence>
      <Audio src={sfx("data/data-compute.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={930} durationInFrames={180}>
      <ReelBG dark />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 90, gap: 26 }}>
        <div style={{ fontFamily: SERIF, fontSize: 78, fontWeight: 700, color: "#f6f1e7", textAlign: "center", lineHeight: 1.15 }}>
          Walk in like<br />you've been here.
        </div>
        <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.18em", color: "#9fb8ac", textTransform: "uppercase" }}>Practice under real exam pressure</div>
      </AbsoluteFill>
      <Audio src={sfx("riser/riser-cine.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={1110} durationInFrames={140}>
      <MobileCam src="mscreens/m01-landing.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 139, x: 195, y: 470, s: 1.07 },
      ]} />
      <Kicker text="Start free" />
      <Sequence from={25}><BigCaption duration={115} text="20 questions. No card." sub="REx-PN · CPNRE · NCLEX-PN · NCLEX-RN" /></Sequence>
      <Audio src={sfx("transition/sweep-fast-small.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={1250} durationInFrames={190}>
      <ReelBG dark />
      <EndCard dark />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.45} />
    </Sequence>
  </AbsoluteFill>
);
