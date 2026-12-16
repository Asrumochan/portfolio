import type { CSSProperties } from "react";

/** Inline style object that also accepts CSS custom properties (e.g. `--r`). */
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;
