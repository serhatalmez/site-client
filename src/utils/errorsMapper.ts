const errorsMap = (localeKey: string) => {
  switch (localeKey) {
    case "generic.error.unexpected":
      return "An unexpected error occurred.";
    case "generic.error.kyc_required":
      return "KYC is required to proceed.";
    case "generic.error.sort_type_missing":
      return "Sort type is missing.";
    case "generic.error.page_missing":
      return "Page is missing.";
    case "generic.error.invalid_otp":
      return "The provided OTP is invalid.";
    case "generic.error.invalid_seed":
      return "The provided seed is invalid.";
    case "generic.error.restricted":
      return "Restricted from performing this action.";

    case "affiliate.error.not_found":
      return "Affiliate not found.";
    case "affiliate.error.already_used":
      return "Affiliate has already been used.";
    case "affiliate.error.code_exists":
      return "Affiliate code already exists.";
    case "affiliate.error.cannot_use_own":
      return "Cannot use your own affiliate code.";
    case "affiliate.error.code_required":
      return "Affiliate code is required.";
    case "affiliate.error.not_enough":
      return "Not enough affiliate funds.";

    case "auth.error.invalid_access_token":
      return "Invalid access token.";
    case "auth.error.access_token_expired":
      return "Access token has expired.";
    case "auth.error.invalid_refresh_token":
      return "Invalid refresh token.";
    case "auth.error.refresh_token_expired":
      return "Refresh token has expired.";

    case "case.error.case_not_found":
      return "Case not found.";
    case "case.error.item_not_found":
      return "Item not found.";
    case "case.error.battle_not_found":
      return "Battle not found.";
    case "case.error.battle_not_owner":
      return "You are not the owner of this battle.";
    case "case.error.battle_state_not_open":
      return "Battle is not open.";
    case "case.error.battle_already_full":
      return "Battle is already full.";
    case "case.error.INVALID_USER_INDEX":
      return "Invalid user index.";
    case "case.error.validation_error":
      return "Validation error occurred.";
    case "case.error.max_bet":
      return "The bet exceeds the maximum allowed.";
    case "case.error.max_payout":
      return "The payout exceeds the maximum allowed.";
    case "case.error.golden_spin_missing":
      return "Golden spin is missing.";

    case "chat.error.chat_room_not_found":
      return "Chat room not found.";
    case "chat.error.message_too_long":
      return "Message is too long.";
    case "chat.error.message_creation_failed":
      return "Failed to create message.";
    case "chat.error.message_update_failed":
      return "Failed to update message.";
    case "chat.error.user_restricted":
      return "User is restricted from chatting.";
    case "chat.error.invalid_message":
      return "Invalid message content.";

    case "crash.error.crash_round_not_created":
      return "Crash round could not be created.";
    case "crash.error.crash_not_preparation":
      return "Crash is not in the preparation phase.";
    case "crash.error.crash_bet_not_created":
      return "Crash bet could not be created.";
    case "crash.error.crash_bet_not_cash_out":
      return "Crash bet has not cashed out.";
    case "crash.error.crash_bet_not_found":
      return "Crash bet not found.";
    case "crash.error.crash_bet_invalid_amount":
      return "Invalid crash bet amount.";
    case "crash.error.crash_bet_invalid_auto_cash_out":
      return "Invalid auto cash out value.";
    case "crash.error.crash_max_bet_amount":
      return "Maximum crash bet amount exceeded.";
    case "crash.error.crash_could_not_close":
      return "Crash could not be closed.";

    case "game.error.game_not_created":
      return "Game could not be created.";

    case "leaderboard.error.update_failed":
      return "Failed to update leaderboard.";
    case "leaderboard.error.empty":
      return "Leaderboard is empty.";
    case "leaderboard.error.not_found":
      return "Leaderboard not found.";
    case "leaderboard.error.expired":
      return "Leaderboard has expired.";

    case "plinko.error.plinko_could_not_create_game":
      return "Plinko game could not be created.";
    case "plinko.error.plinko_round_does_not_exist":
      return "Plinko round does not exist.";
    case "plinko.error.plinko_invalid_row_count":
      return "Invalid Plinko row count.";
    case "plinko.error.plinko_invalid_bet_amount":
      return "Invalid Plinko bet amount.";
    case "plinko.error.plinko_invalid_mode":
      return "Invalid Plinko mode.";
    case "plinko.error.plinko_max_bet":
      return "Maximum Plinko bet exceeded.";
    case "plinko.error.plinko_no_pending_payouts":
      return "No pending payouts in Plinko.";

    case "prizepool.error.not_found":
      return "Prizepool not found.";
    case "prizepool.error.time_out":
      return "Prizepool timed out.";
    case "prizepool.error.update_error":
      return "Prizepool update error.";
    case "prizepool.error.redemption_too_soon":
      return "Redemption attempt was too soon.";
    case "prizepool.error.unauthorized":
      return "Unauthorized to access prizepool.";

    case "raffle.error.not_active":
      return "Raffle is not active.";
    case "raffle.error.not_found":
      return "Raffle not found.";
    case "raffle.error.winners_already_drawn":
      return "Winners have already been drawn for this raffle.";

    case "rain.error.not_active":
      return "Rain event is not active.";
    case "rain.error.not_found":
      return "Rain event not found.";
    case "rain.error.winners_already_drawn":
      return "Winners have already been drawn for this rain event.";
    case "rain.error.creation_failed":
      return "Failed to create rain event.";
    case "rain.error.invalid_input":
      return "Invalid input for rain event.";
    case "rain.error.no_participants":
      return "No participants in rain event.";
    case "rain.error.invalid_ticket":
      return "Invalid rain ticket.";
    case "rain.error.user_already_joined":
      return "User has already joined the rain event.";
    case "rain.error.kyc_not_approved":
      return "You should have KYC approved to join the rain event.";

    case "roulette.error.roulette_round_not_created":
      return "Roulette round could not be created.";
    case "roulette.error.roulette_invalid_bet_amount":
      return "Invalid roulette bet amount.";
    case "roulette.error.roulette_invalid_bet_color":
      return "Invalid roulette bet color.";
    case "roulette.error.roulette_not_preparation":
      return "Roulette is not in the preparation phase.";
    case "roulette.error.roulette_bet_not_created":
      return "Roulette bet could not be created.";
    case "roulette.error.roulette_max_bet_amount":
      return "Maximum roulette bet amount exceeded.";
    case "roulette.error.roulette_could_not_close":
      return "Roulette round could not be closed.";
    case "roulette.error.you_cannot_bet_on_this_color":
      return "You cannot bet on this color.";

    case "skin.error.skin_not_found":
      return "Skin not found.";

    case "skinsback.error.skinsback_deposit_failed":
      return "Skinsback deposit failed.";
    case "skinsback.error.skinsback_withdraw_get_all_skins":
      return "Failed to get all skins for withdrawal.";
    case "skinsback.error.skinsback_invalid_order_id":
      return "Invalid Skinsback order ID.";
    case "skinsback.error.skinsback_invalid_skin_id":
      return "Invalid Skinsback skin ID.";
    case "skinsback.error.skinsback_missing_game":
      return "Missing Skinsback game.";
    case "skinsback.error.skinsback_invalid_sign":
      return "Invalid Skinsback sign.";

    case "upgrader.error.upgrader_round_not_created":
      return "Upgrader round could not be created.";
    case "upgrader.error.upgrader_invalid_bet_amount":
      return "Invalid upgrader bet amount.";
    case "upgrader.error.upgrader_skins_missing":
      return "Upgrader skins missing.";
    case "upgrader.error.upgrader_fast_animation_missing":
      return "Fast animation is missing for the upgrader.";
    case "upgrader.error.upgrader_invalid_roll_type":
      return "Invalid roll type for the upgrader.";
    case "upgrader.error.upgrader_max_bet":
      return "Maximum upgrader bet exceeded.";
    case "upgrader.error.upgrader_max_payout":
      return "Maximum upgrader payout exceeded.";

    case "user.error.invalid_trade_url":
      return "Invalid trade URL.";
    case "user.error.invalid_trade_partner":
      return "Invalid trade partner.";
    case "user.error.invalid_trade_token":
      return "Invalid trade token.";
    case "user.error.not_found":
      return "User not found.";
    case "user.error.steam_account_age":
      return "Steam account age is too low.";
    case "user.error.invalid_kyc_level":
      return "Invalid KYC level.";
    case "user.error.invalid_kyc_webhook_type":
      return "Invalid KYC webhook type.";
    case "user.error.two_factor_already_enabled":
      return "Two-factor authentication is already enabled.";
    case "user.error.two_factor_not_enabled":
      return "Two-factor authentication is not enabled.";
    case "user.error.invalid_two_factor_code":
      return "Invalid two-factor authentication code.";
    case "user.error.cannot_block_yourself":
      return "You cannot block yourself.";
    case "user.error.invalid_user_id":
      return "Invalid user ID.";
    case "user.error.block_user_failed":
      return "Failed to block the user.";

    case "wallet.error.wallet_not_found":
      return "Wallet not found.";
    case "wallet.error.transaction_not_found":
      return "Transaction not found.";
    case "wallet.error.transaction_creation_failed":
      return "Transaction creation failed.";
    case "wallet.error.transaction_invalid_state":
      return "Invalid transaction state.";
    case "wallet.error.wallet_insufficient_balance":
      return "Insufficient wallet balance.";
    case "wallet.error.wallet_amount_must_be_positive":
      return "The wallet amount must be positive.";
    case "wallet.error.tip_to_self":
      return "Cannot tip to yourself.";

    default:
      return "Unknown error.";
  }
};

export { errorsMap };
