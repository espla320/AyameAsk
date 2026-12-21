import { CHRISTMAS_THEME_ID, WINTER_THEME_ID } from "../theme-ids";
import type { SeasonalManifest } from "../types";

const WINTER_ASSET_ROOT = "/seasonal/winter";

export const WINTER_WORDMARK = `${WINTER_ASSET_ROOT}/wordmarks/winter-wordmark`;
export const WINTER_SNOWFLAKES = ["snow-dot", "snowflake-01", "snowflake-02"].map(
  (name) => `${WINTER_ASSET_ROOT}/particles/${name}`
);
export const WINTER_SNOWCAP_STAGES = ["thin", "medium", "thick"] as const;
export const WINTER_SNOWCAP_ROOT = `${WINTER_ASSET_ROOT}/snowcaps/snowcap`;
export const WINTER_SNOWCAP_CLASS = "seasonal-winter-snowcap";

export const WINTER_THEME_MANIFEST: SeasonalManifest = {
  id: WINTER_THEME_ID,
  name: "冬日飘雪",
  category: "season",
  renderer: "winter",
  tokens: {
    accent: "#78a8cb",
    glow: "rgba(217, 234, 249, 0.48)",
    particle: "#ffffff",
    opacity: 0.9,
  },
  slots: ["ask-form-decoration", "post-card-top"],
  effects: ["winter-snow"],
};

export const CHRISTMAS_THEME_MANIFEST: SeasonalManifest = {
  id: CHRISTMAS_THEME_ID,
  name: "2026 圣诞节",
  category: "festival",
  renderer: "winter",
  tokens: {
    accent: "#bc873d",
    glow: "rgba(255, 234, 147, 0.65)",
    particle: "#ffffff",
    opacity: 0.9,
  },
  slots: ["below-navbar", "ask-form-decoration", "post-card-top"],
  effects: ["christmas"],
};
