import type { Step } from "./motion";
export const scrub = (...steps: Step[]) => ({ "data-scrub": JSON.stringify(steps) });
