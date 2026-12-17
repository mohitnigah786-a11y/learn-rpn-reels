import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { MobileCam } from "./lib/MobileCam";
import { ReelBG, BigCaption, Kicker, HookCard, EndCard } from "./lib/ReelKit";

const sfx = (p: string) => staticFile(`audio/sfx/${p}`);

// Reel B v2 — one question lifecycle, mobile UI. 1440f = 48s.
export const ReelB: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={60}>
      <ReelBG dark />
      <HookCard dark lines={["Watch a nurse", "make the call.", "*82, dementia ward."]} />
      <Audio src={sfx("impact/bass-hit-short.mp3")} volume={0.5} />
    </Sequence>

    {/* scenario */}
    <Sequence from={60} durationInFrames={150}>
      <MobileCam src="mscreens/m26-analysis.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 149, x: 195, y: 560, s: 1.07 },
      ]} />
      <Kicker text="The scenario" />
      <Sequence from={25}><BigCaption duration={125} text="Read the chart first" sub="nurses' notes · overnight change" /></Sequence>
      <Audio src={sfx("transition/air-woosh-quick.mp3")} volume={0.4} />
    </Sequence>

    {/* vitals tell the story */}
    <Sequence from={210} durationInFrames={130}>
      <MobileCam src="mscreens/m15-rationale-lower.png" keys={[
        { frame: 0, x: 195, y: 380, s: 1.05 },
        { frame: 129, x: 195, y: 420, s: 1.18 },
      ]} />
      <Kicker text="Vital signs" />
      <Sequence from={20}><BigCaption duration={110} text="Temp climbing. Heart rate up." sub="98.1 → 100.9°F · 76 → 104" /></Sequence>
      <Audio src={sfx("ui/pop.mp3")} volume={0.45} />
    </Sequence>

    {/* the question */}
    <Sequence from={340} durationInFrames={150}>
      <MobileCam src="mscreens/m21-q2.png" keys={[
        { frame: 0, x: 195, y: 400, s: 1 },
        { frame: 149, x: 195, y: 530, s: 1.07 },
      ]} />
      <Kicker text="The question" />
      <Sequence from={25}><BigCaption duration={125} text="Acute change — or baseline?" sub="matrix items, like the real exam" /></Sequence>
      <Audio src={sfx("transition/sweep-fast.mp3")} volume={0.4} />
    </Sequence>

    {/* commit */}
    <Sequence from={490} durationInFrames={110}>
      <MobileCam src="mscreens/m22-q2-lower.png" keys={[
        { frame: 0, x: 195, y: 450, s: 1 },
        { frame: 109, x: 195, y: 580, s: 1.07 },
      ]} />
      <Kicker text="Make the call" />
      <Sequence from={20}><BigCaption duration={90} text="Commit. No hints." /></Sequence>
      <Audio src={sfx("ui/switch-click-quick.mp3")} volume={0.5} />
    </Sequence>

    {/* graded reveal */}
    <Sequence from={600} durationInFrames={160}>
      <MobileCam src="mscreens/m09-question.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 159, x: 195, y: 600, s: 1.07 },
      ]} />
      <Kicker text="Instant grading" />
      <Sequence from={30}><BigCaption duration={130} text="Every option graded on the spot" sub="green means it needed the RN" /></Sequence>
      <Audio src={sfx("riser/riser-cine.mp3")} volume={0.4} />
    </Sequence>

    {/* pearl + analysis */}
    <Sequence from={760} durationInFrames={170}>
      <MobileCam src="mscreens/m15b-rationale-3.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 169, x: 195, y: 540, s: 1.07 },
      ]} />
      <Kicker text="Clinical pearl" />
      <Sequence from={30}><BigCaption duration={140} text="You missed this. You got this." sub="the clinical signal behind every choice" /></Sequence>
      <Audio src={sfx("ui/chime-crystal.mp3")} volume={0.4} />
    </Sequence>

    {/* spaced review */}
    <Sequence from={930} durationInFrames={140}>
      <MobileCam src="mscreens/m16-study.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 139, x: 195, y: 470, s: 1.07 },
      ]} />
      <Kicker text="Then it comes back" />
      <Sequence from={25}><BigCaption duration={115} text="Missed ideas return until they stick" sub="spaced review · teach first" /></Sequence>
      <Audio src={sfx("transition/air-woosh-quick.mp3")} volume={0.4} />
    </Sequence>

    {/* free beat */}
    <Sequence from={1070} durationInFrames={170}>
      <MobileCam src="mscreens/m01-landing.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 169, x: 195, y: 480, s: 1.07 },
      ]} />
      <Kicker text="Start free" />
      <Sequence from={30}><BigCaption duration={140} text="20 questions. No card." sub="REx-PN · CPNRE · NCLEX-PN · NCLEX-RN" /></Sequence>
      <Audio src={sfx("transition/sweep-fast-small.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={1240} durationInFrames={200}>
      <ReelBG dark />
      <EndCard dark />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.45} />
    </Sequence>
  </AbsoluteFill>
);
