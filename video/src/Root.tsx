import { Composition, Still } from "remotion";
import { ManVsWoman, FPS, DURATION_S } from "./ManVsWoman";
import { Video1995, FPS as FPS95, DURATION_S as DUR95 } from "./v1995/Video1995";
import { GroceriesMinutes } from "./graphics/GroceriesMinutes";
import { Graphic, SPECS, SPECS2 } from "./graphics/Graphic";
import { Avatar, Banner, ProfileCard, Watermark } from "./brand/Brand";

export const Root = () => (
  <>
    <Composition id="ManVsWoman" component={ManVsWoman} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="America1995" component={Video1995} durationInFrames={Math.round(DUR95 * FPS95)} fps={FPS95} width={1080} height={1920} />
    <Still id="Avatar" component={Avatar} width={800} height={800} />
    <Still id="Banner" component={Banner} width={2560} height={1440} />
    <Still id="Watermark" component={Watermark} width={150} height={150} />
    <Still id="ProfileCard" component={ProfileCard} width={1080} height={1920} />
    <Still id="GroceriesMinutes" component={GroceriesMinutes} width={1080} height={1350} />
    {[...SPECS, ...SPECS2].map((s) => (
      <Still key={s.id} id={`G-${s.id}`} component={Graphic} defaultProps={{ id: s.id }} width={1080} height={1350} />
    ))}
  </>
);
