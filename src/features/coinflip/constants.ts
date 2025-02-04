const COINFLIP_QUERY_KEYS = {
  GET_ACTIVE_COINFLIPS: "GET_ACTIVE_COINFLIPS",
};

enum ECoinflipSide {
  "YELLOW" = "YELLOW",
  "WHITE" = "WHITE",
}

enum ECoinflipState {
  "PREPARING" = "PREPARING",
  "PLAYING" = "PLAYING",
  "FINISHED" = "FINISHED",
}

enum ECoinflipMode {
  "NORMAL" = "NORMAL",
  "CURSED" = "CURSED",
}

export { COINFLIP_QUERY_KEYS, ECoinflipMode, ECoinflipSide, ECoinflipState };
