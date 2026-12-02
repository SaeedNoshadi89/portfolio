import DotGrid from "./DotGrid";
import styles from "./Background.module.css";

/** Fixed page background: soft colour glows plus the animated dot grid. */
export default function Background() {
  return (
    <>
      <div className={styles.glow} aria-hidden />
      <DotGrid />
    </>
  );
}
