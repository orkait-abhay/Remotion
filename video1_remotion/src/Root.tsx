import { Composition } from "remotion";
import { UltimateAlgorithmShowcase } from "./UltimateAlgorithmShowcase";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FastShowcase"
        component={UltimateAlgorithmShowcase}
        durationInFrames={1200}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
