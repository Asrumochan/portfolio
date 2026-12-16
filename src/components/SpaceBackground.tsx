import Starfield from "./Starfield";

type SpaceBackgroundProps = {
  warp: boolean;
};

/** Fixed, layered deep-space backdrop that sits behind the whole site. */
function SpaceBackground({ warp }: SpaceBackgroundProps) {
  return (
    <div className="space-bg" aria-hidden="true">
      <div className="space-nebula">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="space-grid" />
      <Starfield warp={warp} />
      <div className="space-scanlines" />
      <div className="space-grain" />
      <div className="space-vignette" />
    </div>
  );
}

export default SpaceBackground;
