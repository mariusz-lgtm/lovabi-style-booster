import { Composition } from "remotion";
import { ManVsWoman, FPS, DURATION_S } from "./ManVsWoman";

export const Root = () => (
  <Composition id="ManVsWoman" component={ManVsWoman} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={1080} height={1920} />
);
