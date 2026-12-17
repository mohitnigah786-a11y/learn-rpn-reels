import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { PageCam } from "./lib/PageCam";
import { ReelBG, BigCaption, Kicker, HookCard, EndCard } from "./lib/ReelKit";

const sfx = (p: string) => staticFile(`audio/sfx/${p}`);
const L = (n: string) => `lscreens/${n}`;

// ReelL — landscape 1920x1080, 1380f @30fps = 46s.
// Story: attempt → submit → grading → WHY each option → ELI5 → bedside.
export const ReelL: React.FC = () => (
  <AbsoluteFill>
    {/* hook */}
    <Sequence durationInFrames={55}>
      <ReelBG dark />
      <HookCard dark lines={["You answered.", "Now learn", "*why."]} />
      <Audio src={sfx("impact/bass-hit-short.mp3")} volume={0.5} />
    </Sequence>

    {/* landing establishing shot */}
    <Sequence from={55} durationInFrames={150}>
      <PageCam src={L("l07-landing.png")} pageH={1080} keys={[
        { frame: 0, cx: 800, cy: 430, zoom: 1, rotX: 3, persp: 1600 },
        { frame: 149, cx: 830, cy: 460, zoom: 1.05, rotX: 0, persp: 1600 },
      ]} />
      <Kicker text="LearnRPN" top={64} />
      <Sequence from={25}><BigCaption duration={85} bottom={100} text="Clinical thinking, made instinct" /></Sequence>
      <Audio src={sfx("transition/air-woosh-quick.mp3")} volume={0.4} />
    </Sequence>

    {/* the attempt — unanswered cloze item */}
    <Sequence from={205} durationInFrames={140}>
      <PageCam src={L("l06-q3-cloze.png")} pageH={1080} keys={[
        { frame: 0, cx: 1000, cy: 300, zoom: 1 },
        { frame: 139, cx: 1020, cy: 340, zoom: 1.08 },
      ]} />
      <Kicker text="A real NGN item" top={64} />
      <Sequence from={25}><BigCaption duration={75} bottom={100} text="Real exam formats. Make the call." /></Sequence>
      <Audio src={sfx("ui/pop.mp3")} volume={0.45} />
    </Sequence>

    {/* submit → graded */}
    <Sequence from={345} durationInFrames={165}>
      <PageCam src={L("l02-q1-graded.png")} pageH={1080} keys={[
        { frame: 0, cx: 1010, cy: 380, zoom: 1.02 },
        { frame: 164, cx: 1010, cy: 640, zoom: 1.07 },
      ]} />
      <Kicker text="Instant grading" top={64} />
      <Sequence from={30}><BigCaption duration={80} bottom={100} text="Every option graded on the spot" /></Sequence>
      <Audio src={sfx("riser/riser-cine.mp3")} volume={0.4} />
    </Sequence>

    {/* why each option — the 3 correct answers */}
    <Sequence from={510} durationInFrames={155}>
      <PageCam src={L("l03-q1-rat1.png")} pageH={1080} keys={[
        { frame: 0, cx: 960, cy: 390, zoom: 1 },
        { frame: 154, cx: 960, cy: 540, zoom: 1.05 },
      ]} />
      <Kicker text="Detailed option analysis" top={64} />
      <Sequence from={25}><BigCaption duration={75} bottom={100} text="Why each option is right — or wrong" sub="you got this · you missed this" /></Sequence>
      <Audio src={sfx("transition/sweep-fast.mp3")} volume={0.4} />
    </Sequence>

    {/* why the traps are traps — correctly left */}
    <Sequence from={665} durationInFrames={135}>
      <PageCam src={L("l03-q1-rat2.png")} pageH={1080} keys={[
        { frame: 0, cx: 960, cy: 280, zoom: 1.02 },
        { frame: 134, cx: 960, cy: 330, zoom: 1.08 },
      ]} />
      <Kicker text="Distractors explained" top={64} />
      <Sequence from={20}><BigCaption duration={70} bottom={100} text="And why the wrong ones tempt you" /></Sequence>
      <Audio src={sfx("ui/switch-click-quick.mp3")} volume={0.45} />
    </Sequence>

    {/* ELI5 + bedside */}
    <Sequence from={800} durationInFrames={145}>
      <PageCam src={L("l03-q1-rat2.png")} pageH={1080} keys={[
        { frame: 0, cx: 960, cy: 480, zoom: 1 },
        { frame: 144, cx: 960, cy: 640, zoom: 1.05 },
      ]} />
      <Kicker text="The teaching layer" top={64} />
      <Sequence from={25}><BigCaption duration={75} bottom={100} text="ELI5, then real Canadian practice" sub="SI units · Canadian scope" /></Sequence>
      <Audio src={sfx("ui/chime-crystal.mp3")} volume={0.4} />
    </Sequence>

    {/* every NGN format — matrix graded */}
    <Sequence from={945} durationInFrames={140}>
      <PageCam src={L("l04-q2-graded.png")} pageH={1080} keys={[
        { frame: 0, cx: 1010, cy: 400, zoom: 1 },
        { frame: 139, cx: 1010, cy: 540, zoom: 1.06 },
      ]} />
      <Kicker text="Every NGN format" top={64} />
      <Sequence from={30}><BigCaption duration={70} bottom={100} text="Select-all · matrix · cloze" /></Sequence>
      <Audio src={sfx("transition/air-woosh-deep.mp3")} volume={0.4} />
    </Sequence>

    {/* end card */}
    <Sequence from={1085} durationInFrames={295}>
      <ReelBG dark />
      <EndCard dark />
      <Audio src={sfx("impact/hit-fast-exciting.mp3")} volume={0.45} />
    </Sequence>
  </AbsoluteFill>
);
