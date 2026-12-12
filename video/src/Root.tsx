import { Composition, Still } from "remotion";
import { ManVsWoman, FPS, DURATION_S } from "./ManVsWoman";
import { Avatar, Banner, ProfileCard, Watermark } from "./brand/Brand";

export const Root = () => (
  <>
    <Composition id="ManVsWoman" component={ManVsWoman} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={1080} height={1920} />
    <Still id="Avatar" component={Avatar} width={800} height={800} />
    <Still id="Banner" component={Banner} width={2560} height={1440} />
    <Still id="Watermark" component={Watermark} width={150} height={150} />
    <Still id="ProfileCard" component={ProfileCard} width={1080} height={1920} />
  </>
);
