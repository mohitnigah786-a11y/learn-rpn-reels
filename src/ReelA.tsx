import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ScreenCam } from "./lib/ScreenCam";
import { ReelBG, BigCaption, Kicker, HookCard, EndCard } from "./lib/ReelKit";

const sfx = (p: string) => staticFile(`audio/sfx/${p}`);
const W = 1600, H = 1000;

// Reel A — cinematic product tour. 1440 frames @30fps = 48s.
export const ReelA: React.FC = () => (
  <AbsoluteFill>
    {/* 0–65 Hook */}
    <Sequence durationInFrames={65}>
      <ReelBG dark />
      <HookCard dark lines={["Your exam", "won't warn you.", "*This will."]} />
      <Audio src={sfx("impact/bass-hit-short.mp3")} volume={0.5} />
    </Sequence>

    {/* 65–195 Landing hero */}
    <Sequence from={65} durationInFrames={130}>
      <ReelBG />
      <ScreenCam src="screens/12-landing.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 430, s: 1.0 },
        { frame: 129, x: 800, y: 430, s: 1.18 },
      ]} />
      <Kicker text="Learn the pattern" />
      <Sequence from={20}><BigCaption duration={110} text="Clinical thinking, made instinct" /></Sequence>
      <Audio src={sfx("transition/air-woosh-quick.mp3")} volume={0.4} />
    </Sequence>

    {/* 195–340 Dashboard */}
    <Sequence from={195} durationInFrames={145}>
      <ReelBG />
      <ScreenCam src="screens/02-dashboard.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.0 },
        { frame: 70, x: 1060, y: 400, s: 1.3 },
        { frame: 144, x: 1000, y: 620, s: 1.25 },
      ]} />
      <Kicker text="Your dashboard" />
      <Sequence from={25}><BigCaption duration={120} text="It knows your weak areas" sub="momentum dial · pacing · focus areas" /></Sequence>
      <Audio src={sfx("transition/sweep-fast.mp3")} volume={0.4} />
    </Sequence>

    {/* 340–480 The question */}
    <Sequence from={340} durationInFrames={140}>
      <ReelBG />
      <ScreenCam src="screens/05-question.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.0 },
        { frame: 70, x: 430, y: 450, s: 1.3 },
        { frame: 139, x: 1080, y: 520, s: 1.3 },
      ]} />
      <Kicker text="Real clinical scenarios" />
      <Sequence from={25}><BigCaption duration={115} text="Not flashcards. Decisions." /></Sequence>
      <Audio src={sfx("transition/air-woosh-deep.mp3")} volume={0.4} />
    </Sequence>

    {/* 480–590 Vitals exhibit */}
    <Sequence from={480} durationInFrames={110}>
      <ReelBG />
      <ScreenCam src="screens/23-question-vitals.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 430, y: 560, s: 1.15 },
        { frame: 109, x: 430, y: 600, s: 1.55 },
      ]} />
      <Kicker text="Full exam exhibits" />
      <Sequence from={20}><BigCaption duration={90} text="Nurses' notes, vitals, labs" sub="read the chart like a real shift" /></Sequence>
      <Audio src={sfx("ui/pop.mp3")} volume={0.45} />
    </Sequence>

    {/* 590–740 Rationale */}
    <Sequence from={590} durationInFrames={150}>
      <ReelBG />
      <Sequence durationInFrames={72}>
        <ScreenCam src="screens/07-rationale.png" srcW={W} srcH={H} keys={[
          { frame: 0, x: 800, y: 350, s: 1.0 },
          { frame: 71, x: 800, y: 400, s: 1.2 },
        ]} />
      </Sequence>
      <Sequence from={72} durationInFrames={78}>
        <ScreenCam src="screens/08-rationale-lower.png" srcW={W} srcH={H} keys={[
          { frame: 0, x: 800, y: 480, s: 1.0 },
          { frame: 77, x: 800, y: 560, s: 1.22 },
        ]} />
      </Sequence>
      <Kicker text="Every answer teaches" />
      <Sequence from={30}><BigCaption duration={120} text="A rationale on every option" sub="why it's right — why the others aren't" /></Sequence>
      <Audio src={sfx("riser/riser-cine.mp3")} volume={0.4} />
    </Sequence>

    {/* 740–850 SI tools */}
    <Sequence from={740} durationInFrames={110}>
      <ReelBG />
      <ScreenCam src="screens/26-tools-labs.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 1050, y: 480, s: 1.1 },
        { frame: 109, x: 1100, y: 520, s: 1.45 },
      ]} />
      <Kicker text="Built-in exam tools" />
      <Sequence from={20}><BigCaption duration={90} text="SI lab values. Calculator. In-exam." sub="Canadian units by default" /></Sequence>
      <Audio src={sfx("ui/switch-click-quick.mp3")} volume={0.45} />
    </Sequence>

    {/* 850–960 Spaced review */}
    <Sequence from={850} durationInFrames={110}>
      <ReelBG />
      <ScreenCam src="screens/22-study-hub.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.05 },
        { frame: 109, x: 800, y: 480, s: 1.35 },
      ]} />
      <Kicker text="Spaced review" />
      <Sequence from={20}><BigCaption duration={90} text="It teaches what you missed" sub="before it asks again" /></Sequence>
      <Audio src={sfx("ui/chime-crystal.mp3")} volume={0.4} />
    </Sequence>

    {/* 960–1120 Mock exam */}
    <Sequence from={960} durationInFrames={160}>
      <ReelBG />
      <ScreenCam src="screens/11-mockexam.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.0 },
        { frame: 60, x: 1180, y: 120, s: 1.6 },
        { frame: 159, x: 800, y: 480, s: 1.15 },
      ]} />
      <Kicker text="Adaptive mock exam" />
      <Sequence from={30}><BigCaption duration={130} text="150 questions. 4 hours. For real." sub="CAT adaptive · exam interface" /></Sequence>
      <Audio src={sfx("counter/clock-tick-single.mp3")} volume={0.5} />
    </Sequence>

    {/* 1120–1270 Pricing */}
    <Sequence from={1120} durationInFrames={150}>
      <ReelBG />
      <ScreenCam src="screens/20-pricing.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.0 },
        { frame: 149, x: 800, y: 430, s: 1.3 },
      ]} />
      <Kicker text="One-time payment" />
      <Sequence from={25}><BigCaption duration={125} text="No subscription. Ever." sub="from $69 USD · all four exams included" /></Sequence>
      <Audio src={sfx("transition/sweep-fast-small.mp3")} volume={0.4} />
    </Sequence>

    {/* 1270–1440 End card */}
    <Sequence from={1270} durationInFrames={170}>
      <ReelBG dark />
      <EndCard dark />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.45} />
    </Sequence>
  </AbsoluteFill>
);
