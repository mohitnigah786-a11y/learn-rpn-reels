import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import { ScreenCam } from "./lib/ScreenCam";
import { ReelBG, BigCaption, Kicker, EndCard, SERIF, MONO } from "./lib/ReelKit";

const sfx = (p: string) => staticFile(`audio/sfx/${p}`);
const W = 1600, H = 1000;

// Reel C — "Exam Day" tension cut. 1420 frames @30fps = 47s.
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
    {/* 0–90 Timer hook */}
    <Sequence durationInFrames={90}>
      <ReelBG dark />
      <TimerCard />
      <Audio src={sfx("counter/clock-tick-single.mp3")} volume={0.55} />
      <Audio src={sfx("impact/bass-hit-short.mp3")} volume={0.45} />
    </Sequence>

    {/* 90–280 Mock exam interface */}
    <Sequence from={90} durationInFrames={190}>
      <ReelBG />
      <ScreenCam src="screens/11-mockexam.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.0 },
        { frame: 189, x: 800, y: 430, s: 1.25 },
      ]} />
      <Kicker text="The real interface" />
      <Sequence from={30}><BigCaption duration={160} text="No feedback until the end" sub="pearson VUE-style exam room" /></Sequence>
      <Audio src={sfx("transition/air-woosh-deep.mp3")} volume={0.45} />
    </Sequence>

    {/* 280–420 Calculator */}
    <Sequence from={280} durationInFrames={140}>
      <ReelBG />
      <ScreenCam src="screens/27-tools-calc.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 1100, y: 480, s: 1.1 },
        { frame: 139, x: 1150, y: 480, s: 1.55 },
      ]} />
      <Kicker text="On-screen calculator" />
      <Sequence from={25}><BigCaption duration={115} text="Just like test day" /></Sequence>
      <Audio src={sfx("ui/pop-electric.mp3")} volume={0.45} />
    </Sequence>

    {/* 420–510 Rapid cut: SATA */}
    <Sequence from={420} durationInFrames={90}>
      <ReelBG />
      <ScreenCam src="screens/05-question.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 1080, y: 480, s: 1.25 },
        { frame: 89, x: 1080, y: 480, s: 1.42 },
      ]} />
      <Kicker text="Select all that apply" top={200} />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.4} />
    </Sequence>

    {/* 510–600 Rapid cut: matrix */}
    <Sequence from={510} durationInFrames={90}>
      <ReelBG />
      <ScreenCam src="screens/13-question2.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 1050, y: 500, s: 1.2 },
        { frame: 89, x: 1050, y: 500, s: 1.4 },
      ]} />
      <Kicker text="Matrix items" top={200} />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.4} />
    </Sequence>

    {/* 600–730 Rapid cut: vitals exhibit */}
    <Sequence from={600} durationInFrames={130}>
      <ReelBG />
      <ScreenCam src="screens/23-question-vitals.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 430, y: 560, s: 1.2 },
        { frame: 129, x: 430, y: 610, s: 1.5 },
      ]} />
      <Kicker text="Exhibit items" top={200} />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.4} />
    </Sequence>

    {/* 730–930 Dashboard payoff */}
    <Sequence from={730} durationInFrames={200}>
      <ReelBG />
      <ScreenCam src="screens/02-dashboard.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 1000, y: 480, s: 1.05 },
        { frame: 199, x: 1060, y: 430, s: 1.35 },
      ]} />
      <Kicker text="Every rep is tracked" />
      <Sequence from={35}><BigCaption duration={165} text="Pacing, accuracy, focus areas" sub="measured against your own history" /></Sequence>
      <Audio src={sfx("data/data-compute.mp3")} volume={0.4} />
    </Sequence>

    {/* 930–1110 Resolve */}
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

    {/* 1110–1250 Free tier beat */}
    <Sequence from={1110} durationInFrames={140}>
      <ReelBG />
      <ScreenCam src="screens/12-landing.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 430, s: 1.0 },
        { frame: 139, x: 800, y: 430, s: 1.2 },
      ]} />
      <Kicker text="Start free" />
      <Sequence from={25}><BigCaption duration={115} text="20 questions. No card." sub="REx-PN · CPNRE · NCLEX-PN · NCLEX-RN" /></Sequence>
      <Audio src={sfx("transition/sweep-fast-small.mp3")} volume={0.4} />
    </Sequence>

    {/* 1250–1420 End card */}
    <Sequence from={1250} durationInFrames={170}>
      <ReelBG dark />
      <EndCard dark />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.45} />
    </Sequence>
  </AbsoluteFill>
);
