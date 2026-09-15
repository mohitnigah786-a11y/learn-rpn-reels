import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ScreenCam } from "./lib/ScreenCam";
import { ReelBG, BigCaption, Kicker, HookCard, EndCard } from "./lib/ReelKit";

const sfx = (p: string) => staticFile(`audio/sfx/${p}`);
const W = 1600, H = 1000;

// Reel B — one question, full lifecycle. 1440 frames @30fps = 48s.
export const ReelB: React.FC = () => (
  <AbsoluteFill>
    {/* 0–60 Hook */}
    <Sequence durationInFrames={60}>
      <ReelBG dark />
      <HookCard dark lines={["Watch a nurse", "make the call.", "*82, dementia ward."]} />
      <Audio src={sfx("impact/bass-hit-short.mp3")} volume={0.5} />
    </Sequence>

    {/* 60–220 Read the scenario */}
    <Sequence from={60} durationInFrames={160}>
      <ReelBG />
      <ScreenCam src="screens/05-question.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.05 },
        { frame: 159, x: 430, y: 430, s: 1.5 },
      ]} />
      <Kicker text="The scenario" />
      <Sequence from={25}><BigCaption duration={135} text="Read the chart first" sub="nurses' notes · overnight change" /></Sequence>
      <Audio src={sfx("transition/air-woosh-quick.mp3")} volume={0.4} />
    </Sequence>

    {/* 220–340 Vitals tell the story */}
    <Sequence from={220} durationInFrames={120}>
      <ReelBG />
      <ScreenCam src="screens/23-question-vitals.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 430, y: 560, s: 1.2 },
        { frame: 119, x: 430, y: 620, s: 1.6 },
      ]} />
      <Kicker text="Vital signs" />
      <Sequence from={20}><BigCaption duration={100} text="Temp climbing. Heart rate up." sub="98.1 → 100.9°F · 76 → 104" /></Sequence>
      <Audio src={sfx("ui/pop.mp3")} volume={0.45} />
    </Sequence>

    {/* 340–470 Eliminate */}
    <Sequence from={340} durationInFrames={130}>
      <ReelBG />
      <ScreenCam src="screens/crossout.jpg" srcW={1280} srcH={720} keys={[
        { frame: 0, x: 900, y: 420, s: 1.05 },
        { frame: 129, x: 900, y: 400, s: 1.35 },
      ]} />
      <Kicker text="Process of elimination" />
      <Sequence from={25}><BigCaption duration={105} text="Cross out what you can rule out" /></Sequence>
      <Audio src={sfx("ui/switch-light.mp3")} volume={0.5} />
    </Sequence>

    {/* 470–600 Commit */}
    <Sequence from={470} durationInFrames={130}>
      <ReelBG />
      <ScreenCam src="screens/06-selected.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 1080, y: 500, s: 1.15 },
        { frame: 129, x: 1100, y: 700, s: 1.45 },
      ]} />
      <Kicker text="Select all that apply" />
      <Sequence from={25}><BigCaption duration={105} text="Commit. No hints." /></Sequence>
      <Audio src={sfx("ui/switch-click-quick.mp3")} volume={0.5} />
    </Sequence>

    {/* 600–800 The reveal */}
    <Sequence from={600} durationInFrames={200}>
      <ReelBG />
      <Sequence durationInFrames={90}>
        <ScreenCam src="screens/07-rationale.png" srcW={W} srcH={H} keys={[
          { frame: 0, x: 800, y: 320, s: 1.05 },
          { frame: 89, x: 800, y: 380, s: 1.3 },
        ]} />
      </Sequence>
      <Sequence from={90} durationInFrames={110}>
        <ScreenCam src="screens/08-rationale-lower.png" srcW={W} srcH={H} keys={[
          { frame: 0, x: 800, y: 420, s: 1.05 },
          { frame: 109, x: 800, y: 560, s: 1.3 },
        ]} />
      </Sequence>
      <Kicker text="Instant rationale" />
      <Sequence from={35}><BigCaption duration={165} text="Clinical pearl + every option graded" sub="you got this · you missed this" /></Sequence>
      <Audio src={sfx("riser/riser-cine.mp3")} volume={0.4} />
    </Sequence>

    {/* 800–950 Matrix question */}
    <Sequence from={800} durationInFrames={150}>
      <ReelBG />
      <ScreenCam src="screens/13-question2.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.0 },
        { frame: 149, x: 1050, y: 500, s: 1.3 },
      ]} />
      <Kicker text="Every exam format" />
      <Sequence from={30}><BigCaption duration={120} text="Matrix, select-all, exhibit, calc" sub="all five REx-PN item types" /></Sequence>
      <Audio src={sfx("transition/sweep-fast.mp3")} volume={0.4} />
    </Sequence>

    {/* 950–1150 Review queue */}
    <Sequence from={950} durationInFrames={200}>
      <ReelBG />
      <ScreenCam src="screens/22-study-hub.png" srcW={W} srcH={H} keys={[
        { frame: 0, x: 800, y: 480, s: 1.05 },
        { frame: 199, x: 800, y: 480, s: 1.4 },
      ]} />
      <Kicker text="Then it comes back" />
      <Sequence from={30}><BigCaption duration={170} text="Missed ideas return until they stick" sub="spaced review · teach first" /></Sequence>
      <Audio src={sfx("ui/chime-crystal.mp3")} volume={0.4} />
    </Sequence>

    {/* 1150–1440 End card */}
    <Sequence from={1150} durationInFrames={290}>
      <ReelBG dark />
      <EndCard dark />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.45} />
    </Sequence>
  </AbsoluteFill>
);
