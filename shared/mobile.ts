export const MOBILE_SERVICE = "mirrai";
export const MOBILE_PROTOCOL_VERSION = 1;
export const MOBILE_PAIR_SCHEME = "mirrai://pair";
export const MOBILE_DISCOVERY_REQUEST = "MIRRAI_DISCOVER";
export const MOBILE_DISCOVERY_PORT = 30002;

export const PROACTIVE_TARGET_MODES = [
  "mobile_first",
  "both",
  "qq_first",
  "mobile_only",
  "qq_only",
] as const;

export type ProactiveTargetMode = (typeof PROACTIVE_TARGET_MODES)[number];
