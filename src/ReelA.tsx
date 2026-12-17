import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { MobileCam } from "./lib/MobileCam";
import { ReelBG, BigCaption, Kicker, HookCard, EndCard } from "./lib/ReelKit";

const sfx = (p: string) => staticFile(`audio/sfx/${p}`);

// Reel A v2 — cinematic tour, mobile UI. 1400f @30fps = 46.7s.
export const ReelA: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={60}>
      <ReelBG dark />
      <HookCard dark lines={["Your exam", "won't warn you.", "*This will."]} />
      <Audio src={sfx("impact/bass-hit-short.mp3")} volume={0.5} />
    </Sequence>

    <Sequence from={60} durationInFrames={140}>
      <MobileCam src="mscreens/m01-landing.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 139, x: 195, y: 470, s: 1.05 },
      ]} />
      <Kicker text="Learn the pattern" />
      <Sequence from={20}><BigCaption duration={120} text="Clinical thinking, made instinct" /></Sequence>
      <Audio src={sfx("transition/air-woosh-quick.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={200} durationInFrames={140}>
      <MobileCam src="mscreens/m05-dashboard.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 139, x: 195, y: 620, s: 1.07 },
      ]} />
      <Kicker text="Your dashboard" />
      <Sequence from={25}><BigCaption duration={115} text="It knows your weak areas" sub="momentum · pacing · focus areas" /></Sequence>
      <Audio src={sfx("transition/sweep-fast.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={340} durationInFrames={150}>
      <MobileCam src="mscreens/m09-question.png" keys={[
        { frame: 0, x: 195, y: 350, s: 1 },
        { frame: 149, x: 195, y: 560, s: 1.07 },
      ]} />
      <Kicker text="Real clinical scenarios" />
      <Sequence from={25}><BigCaption duration={125} text="Not flashcards. Decisions." /></Sequence>
      <Audio src={sfx("transition/air-woosh-deep.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={490} durationInFrames={110}>
      <MobileCam src="mscreens/m15-rationale-lower.png" keys={[
        { frame: 0, x: 195, y: 430, s: 1 },
        { frame: 109, x: 195, y: 560, s: 1.07 },
      ]} />
      <Kicker text="Full exam exhibits" />
      <Sequence from={20}><BigCaption duration={90} text="Vitals, notes, labs — real charts" sub="SI units · Canadian values" /></Sequence>
      <Audio src={sfx("ui/pop.mp3")} volume={0.45} />
    </Sequence>

    <Sequence from={600} durationInFrames={160}>
      <MobileCam src="mscreens/m15b-rationale-3.png" keys={[
        { frame: 0, x: 195, y: 430, s: 1 },
        { frame: 159, x: 195, y: 520, s: 1.07 },
      ]} />
      <Kicker text="Every answer teaches" />
      <Sequence from={30}><BigCaption duration={130} text="Every option, explained" sub="you got this · you missed this" /></Sequence>
      <Audio src={sfx("riser/riser-cine.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={760} durationInFrames={120}>
      <MobileCam src="mscreens/m16-study.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 119, x: 195, y: 470, s: 1.07 },
      ]} />
      <Kicker text="Spaced review" />
      <Sequence from={20}><BigCaption duration={100} text="It teaches what you missed" sub="before it asks again" /></Sequence>
      <Audio src={sfx("ui/chime-crystal.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={880} durationInFrames={160}>
      <MobileCam src="mscreens/m17-mockexam.png" keys={[
        { frame: 0, x: 195, y: 420, s: 1 },
        { frame: 159, x: 195, y: 500, s: 1.07 },
      ]} />
      <Kicker text="Adaptive mock exam" />
      <Sequence from={30}><BigCaption duration={130} text="150 questions. 4 hours. For real." sub="CAT adaptive · exam interface" /></Sequence>
      <Audio src={sfx("counter/clock-tick-single.mp3")} volume={0.5} />
    </Sequence>

    <Sequence from={1040} durationInFrames={160}>
      <MobileCam src="mscreens/m04-pricing.png" keys={[
        { frame: 0, x: 195, y: 400, s: 1 },
        { frame: 159, x: 195, y: 480, s: 1.07 },
      ]} />
      <Kicker text="One-time payment" />
      <Sequence from={25}><BigCaption duration={135} text="No subscription. Ever." sub="from $69 USD · all four exams included" /></Sequence>
      <Audio src={sfx("transition/sweep-fast-small.mp3")} volume={0.4} />
    </Sequence>

    <Sequence from={1200} durationInFrames={200}>
      <ReelBG dark />
      <EndCard dark />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.45} />
    </Sequence>
  </AbsoluteFill>
);
