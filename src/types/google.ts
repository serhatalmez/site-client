export interface ButtonClickParams {
  button_type: ButtonType;
  button_context: ButtonContext;
  isKYC?: boolean;
  [key: string]: string | number | boolean | undefined;
}

export const ButtonTypes = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
  SIGN_UP: "sign_up",
  LOGIN: "login",
  LOGOUT: "logout",
  PLAY_GAME: "play_game",
  VIEW_PROMOTIONS: "view_promotions",
  CONTACT_SUPPORT: "contact_support",
};

export const ButtonContexts = {
  HEADER: "header",
  FOOTER: "footer",
  SIDEBAR: "sidebar",
  HOMEPAGE_HERO: "homepage_hero",
  GAME_PAGE: "game_page",
  ACCOUNT_PAGE: "account_page",
  MODAL: "modal",
};

type ButtonType = (typeof ButtonTypes)[keyof typeof ButtonTypes];
type ButtonContext = (typeof ButtonContexts)[keyof typeof ButtonContexts];

export interface DepositData {
  id: string;
  userId: string;
  amount: number;
  methodId: string;
  timestamp: string;
}
