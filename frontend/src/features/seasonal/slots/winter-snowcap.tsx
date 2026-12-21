"use client";

import {
  WINTER_SNOWCAP_CLASS,
  WINTER_SNOWCAP_ROOT,
  WINTER_SNOWCAP_STAGES,
} from "../themes/winter";
import { CHRISTMAS_THEME_ID } from "../theme-ids";
import type { SeasonalSlotRendererProps } from "../types";

export default function WinterSnowcap({ themeId, motionLevel }: SeasonalSlotRendererProps) {
  const thinOnly = themeId === CHRISTMAS_THEME_ID || motionLevel !== "full";
  const stages = thinOnly ? ["thin"] : WINTER_SNOWCAP_STAGES;
  return (
    <span
      className={WINTER_SNOWCAP_CLASS}
      data-motion={motionLevel}
      data-snow-level={thinOnly ? "thin" : undefined}
      aria-hidden="true"
    >
      {stages.map((stage) => (
        <picture key={stage} data-snow-stage={stage}>
          <source srcSet={`${WINTER_SNOWCAP_ROOT}-${stage}.webp`} type="image/webp" />
          <img src={`${WINTER_SNOWCAP_ROOT}-${stage}.png`} alt="" draggable={false} />
        </picture>
      ))}
    </span>
  );
}
