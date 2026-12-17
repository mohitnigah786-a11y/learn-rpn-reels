import { Composition } from "remotion";
import { Demo } from "./Demo";
import { ReelA } from "./ReelA";
import { ReelB } from "./ReelB";
import { ReelC } from "./ReelC";
import { ReelL } from "./ReelL";
export const Root: React.FC = () => (
  <>
    <Composition id="Demo" component={Demo} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="ReelA" component={ReelA} durationInFrames={1400} fps={30} width={1080} height={1920} />
    <Composition id="ReelB" component={ReelB} durationInFrames={1440} fps={30} width={1080} height={1920} />
    <Composition id="ReelC" component={ReelC} durationInFrames={1440} fps={30} width={1080} height={1920} />
    <Composition id="ReelL" component={ReelL} durationInFrames={1380} fps={30} width={1920} height={1080} />
  </>
);
