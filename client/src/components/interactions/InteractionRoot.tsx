import SmoothScroll from "./SmoothScroll";
import ThreeCursor from "./ThreeCursor";
import ScrollSound from "./ScrollSound";
import SoundToggle from "./SoundToggle";

export default function InteractionRoot() {
  return (
    <>
      <SmoothScroll />
      <ThreeCursor />
      <ScrollSound />
      <SoundToggle />
    </>
  );
}
