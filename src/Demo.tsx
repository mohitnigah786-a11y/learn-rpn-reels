import { AbsoluteFill, useCurrentFrame } from "remotion";
export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)", justifyContent: "center", alignItems: "center" }}>
      <h1 style={{ color: "white", fontSize: 80, opacity: Math.min(1, frame / 30) }}>Learn RPN</h1>
    </AbsoluteFill>
  );
};
