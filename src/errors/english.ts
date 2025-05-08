import type { FullTranslationMap } from "@/types/errors";

const englishErrors: FullTranslationMap = {
  AFFILIATE: {
    AE_100: {
      message: "Affiliate Not Found",
      description:
        "The affiliate code or user you are looking for could not be found. Please check the code and try again.",
      meaning: "NOT_FOUND",
    },
    AE_101: {
      message: "Affiliate Code Already Exists",
      description:
        "The affiliate code you are trying to create already exists. Please choose a different code.",
      meaning: "CODE_EXISTS",
    },
    AE_102: {
      message: "Cannot Use Own Affiliate Code",
      description: "You cannot apply your own affiliate code to your account.",
      meaning: "CANNOT_USE_OWN_AFFILIATE",
    },
    AE_103: {
      message: "Affiliate Code Required",
      description:
        "An affiliate code is required for this action. Please enter a valid affiliate code.",
      meaning: "CODE_REQUIRED",
    },
    AE_104: {
      message: "Insufficient Affiliate Balance",
      description:
        "Your affiliate balance is not sufficient to perform this action. You may need to accumulate more earnings.",
      meaning: "NOT_ENOUGH",
    },
    AE_105: {
      message: "Already Using This Affiliate Code",
      description:
        "You are already using this affiliate code. You cannot apply the same code again.",
      meaning: "USING_SAME_CODE",
    },
    AE_106: {
      message: "Cannot Change Affiliate Code Yet",
      description:
        "You are not yet eligible to change your affiliate code. Please check the requirements or try again later.",
      meaning: "CANNOT_CHANGE_YET",
    },
    AE_107: {
      message: "Affiliate Code Too Long",
      description:
        "The affiliate code you entered is too long. Please ensure it meets the length requirements.",
      meaning: "TOO_LONG",
    },
    AE_108: {
      message: "Affiliate Leaderboard Not Found",
      description:
        "The requested affiliate leaderboard could not be found. It might be unavailable or no longer exist.",
      meaning: "LEADERBOARD_NOT_FOUND",
    },
  },
  AUTH: {
    AH_100: {
      message: "Invalid Login Credentials",
      description:
        "The username or password you entered is incorrect. Please check your credentials and try again.",
      meaning: "INVALID_LOGIN",
    },
    AH_101: {
      message: "Invalid Username",
      description:
        "The username format is invalid or the username does not exist. Please check and try again.",
      meaning: "INVALID_USERNAME",
    },
    AH_102: {
      message: "Invalid Password",
      description:
        "The password you entered is incorrect or does not meet the security requirements. Please try again.",
      meaning: "INVALID_PASSWORD",
    },
    AH_103: {
      message: "Invalid Email Address",
      description:
        "The email address provided is not valid. Please enter a correct email address.",
      meaning: "INVALID_EMAIL",
    },
  },
  CASE: {
    CE_100: {
      message: "Case Battle Not Open",
      description:
        "This case battle is not currently open for joining or interaction. It might be full, ended, or not yet started.",
      meaning: "BATTLE_STATE_NOT_OPEN",
    },
    CE_101: {
      message: "Not Case Battle Owner",
      description:
        "You do not have permission to perform this action as you are not the owner of this case battle.",
      meaning: "BATTLE_NOT_OWNER",
    },
    CE_102: {
      message: "Invalid Case Battle Combination",
      description:
        "The combination of cases selected for this battle is not valid. Please review the rules for case combinations.",
      meaning: "INVALID_BATTLE_COMBO",
    },
    CE_103: {
      message: "Case Battle Full",
      description:
        "This case battle has reached its maximum number of participants and is now full.",
      meaning: "BATTLE_ALREADY_FULL",
    },
    CE_104: {
      message: "Invalid User Index in Battle",
      description:
        "The specified user position or index within the case battle is not valid.",
      meaning: "INVALID_USER_INDEX",
    },
    CE_105: {
      message: "Already in a Case Battle",
      description:
        "You are already participating in a case battle. You cannot join another one at this time.",
      meaning: "ALREADY_IN_BATTLE",
    },
    CE_106: {
      message: "Cannot Cancel Case Battle",
      description:
        "This case battle cannot be canceled at its current state. It might have already started or is too close to starting.",
      meaning: "BATTLE_CANNOT_CANCEL",
    },
  },
  CHAT: {
    CT_100: {
      message: "Chat Requirements Not Met",
      description:
        "You do not meet the necessary requirements to use the chat. This could be due to account level, deposit history, or other criteria.",
      meaning: "REQUIREMENTS_NOT_MET",
    },
    CT_101: {
      message: "Invalid Chat Message",
      description:
        "The message you tried to send is invalid. It might contain unsupported characters or formats.",
      meaning: "INVALID_MESSAGE",
    },
    CT_102: {
      message: "Message Too Short",
      description: "Your message is too short. Please enter a longer message.",
      meaning: "MESSAGE_TOO_SHORT",
    },
    CT_103: {
      message: "Message Too Long",
      description:
        "Your message exceeds the maximum allowed length. Please shorten your message.",
      meaning: "MESSAGE_TOO_LONG",
    },
    CT_104: {
      message: "Inappropriate Message",
      description:
        "Your message contains inappropriate content and cannot be sent. Please adhere to our community guidelines.",
      meaning: "INAPPROPRIATE_MESSAGE",
    },
    CT_105: {
      message: "Message Detected as Spam",
      description:
        "Your message has been flagged as spam and cannot be sent. Please avoid sending repetitive or unsolicited messages.",
      meaning: "MESSAGE_IS_SPAM",
    },
  },
  FIREBLOCKS: {
    FS_100: {
      message: "Crypto Account Creation Failed",
      description:
        "We were unable to create your cryptocurrency account at this time. Please try again later or contact support.",
      meaning: "ACCOUNT_CREATION_FAILED",
    },
    FS_101: {
      message: "Invalid Crypto Asset",
      description:
        "The selected cryptocurrency asset is not supported or is invalid. Please choose a valid asset.",
      meaning: "INVALID_ASSET",
    },
    FS_102: {
      message: "Crypto Address Generation Failed",
      description:
        "We could not generate a cryptocurrency address for you at this moment. Please try again or contact support.",
      meaning: "CRYPTO_ADDRESS_GENERATION_FAILED",
    },
    FS_103: {
      message: "Minimum Withdrawal Amount Not Met",
      description:
        "The amount you are trying to withdraw is below the minimum required for this cryptocurrency. Please increase the amount.",
      meaning: "MINIMUM_WITHDRAWAL_AMOUNT",
    },
  },
  GAME: {
    GE_100: {
      message: "Game Not Created",
      description:
        "The game instance could not be created or found. Please try starting a new game.",
      meaning: "NOT_CREATED",
    },
  },
  GENERIC: {
    GC_100: {
      message: "Unexpected Error",
      description:
        "An unexpected error occurred. Please try again later. If the issue persists, contact support.",
      meaning: "UNEXPECTED_ERROR",
    },
    GC_101: {
      message: "KYC Verification Required",
      description:
        "You need to complete KYC (Know Your Customer) verification to proceed with this action. Please visit your account settings to complete verification.",
      meaning: "KYC_REQUIRED",
    },
    GC_102: {
      message: "Invalid OTP",
      description:
        "The One-Time Password (OTP) you entered is invalid or has expired. Please request a new OTP and try again.",
      meaning: "INVALID_OTP",
    },
    GC_103: {
      message: "Action Restricted",
      description:
        "This action is currently restricted for your account. Please contact support for more information.",
      meaning: "RESTRICTED",
    },
    GC_104: {
      message: "Access Restricted from Your Country",
      description:
        "Access to our services is restricted from your current country due to regulatory reasons.",
      meaning: "BLOCKED_COUNTRY",
    },
    GC_106: {
      message: "Unauthorized Access",
      description:
        "You are not authorized to perform this action or access this resource. Please ensure you are logged in with the correct account.",
      meaning: "UNAUTHORIZED",
    },
    GC_107: {
      message: "Two-Factor Authentication Required",
      description:
        "Two-Factor Authentication (2FA) is required for this action. Please enable 2FA on your account or enter your 2FA code.",
      meaning: "TWO_FACTOR_REQUIRED",
    },
    GC_108: {
      message: "Steam Authorization Required",
      description:
        "You need to authorize through Steam to perform this action. Please link or log in with your Steam account.",
      meaning: "NOT_STEAM_AUTHORIZED",
    },
    GC_109: {
      message: "Request Timed Out",
      description:
        "The request took too long to process and has timed out. Please try again.",
      meaning: "TIMED_OUT",
    },
    GC_110: {
      message: "Invalid Bet Amount",
      description:
        "The bet amount entered is invalid. Please ensure it's a valid number and within the allowed limits.",
      meaning: "INVALID_BET_AMOUNT",
    },
    GC_111: {
      message: "Maximum Bet Exceeded",
      description:
        "The bet amount exceeds the maximum allowed limit for this game or your account.",
      meaning: "MAX_BET",
    },
    GC_112: {
      message: "Maximum Payout Exceeded",
      description:
        "The potential payout for this bet exceeds the maximum allowed limit.",
      meaning: "MAX_PAYOUT",
    },
    GC_113: {
      message: "Deposits Disabled",
      description:
        "Deposits are currently disabled. Please try again later or check our announcements for more information.",
      meaning: "DEPOSIT_DISABLED",
    },
    GC_114: {
      message: "Withdrawals Disabled",
      description:
        "Withdrawals are currently disabled. Please try again later or check our announcements for more information.",
      meaning: "WITHDRAW_DISABLED",
    },
    GC_115: {
      message: "Deposit Failed",
      description:
        "Your deposit attempt failed. Please check your payment details and try again, or contact support if the issue persists.",
      meaning: "DEPOSIT_FAILED",
    },
    GC_116: {
      message: "Withdrawal Failed",
      description:
        "Your withdrawal attempt failed. Please ensure your details are correct and you have sufficient funds, or contact support.",
      meaning: "WITHDRAW_FAILED",
    },
    GC_117: {
      message: "Email Not Verified",
      description:
        "Your email address has not been verified. Please check your email for a verification link or request a new one.",
      meaning: "EMAIL_NOT_VERIFIED",
    },
    GC_118: {
      message: "Minimum Deposit Amount Not Met",
      description:
        "The amount you are trying to deposit is below the minimum required. Please increase the deposit amount.",
      meaning: "MINIMUM_DEPOSIT_AMOUNT",
    },
    GC_119: {
      message: "Invalid Currency",
      description:
        "The selected currency is not supported or is invalid for this transaction. Please choose a valid currency.",
      meaning: "INVALID_CURRENCY",
    },
  },
  LEADERBOARD: {
    LD_101: {
      message: "Leaderboard Expired",
      description: "This leaderboard has expired and is no longer active.",
      meaning: "EXPIRED",
    },
    LD_102: {
      message: "Leaderboard Winners Already Drawn",
      description:
        "The winners for this leaderboard have already been drawn and announced.",
      meaning: "WINNERS_ALREADY_DRAWN",
    },
  },
  NICHECLEAR: {
    NR_100: {
      message: "Document Number Required",
      description:
        "A document number (e.g., ID, CPF) is required for this payment method. Please provide the necessary information.",
      meaning: "DOCUMENT_NUMBER_REQUIRED",
    },
    NR_101: {
      message: "Invalid Deposit Amount for Method",
      description:
        "The deposit amount entered is invalid for this payment method. Please check the limits and try again.",
      meaning: "INVALID_DEPOSIT_AMOUNT",
    },
    NR_102: {
      message: "Invalid Document Number",
      description:
        "The document number (e.g., ID, CPF) you provided is invalid. Please check and re-enter the correct number.",
      meaning: "INVALID_DOCUMENT_NUMBER",
    },
    NR_103: {
      message: "Payment Method Required",
      description:
        "Please select or provide a payment method to proceed with the transaction.",
      meaning: "PAYMENT_METHOD_REQUIRED",
    },
  },
  PROMOCODE: {
    PE_100: {
      message: "Invalid Promocode",
      description:
        "The promocode you entered is invalid, expired, or does not exist. Please check the code and try again.",
      meaning: "INVALID_CODE",
    },
    PE_101: {
      message: "Promocode Already Redeemed",
      description:
        "This promocode has already been redeemed by your account or has reached its usage limit.",
      meaning: "ALREADY_REDEEMED",
    },
    PE_102: {
      message: "Minimum Deposit Required for Promocode",
      description:
        "A minimum deposit is required to activate this promocode. Please ensure your deposit meets the criteria.",
      meaning: "MINIMUM_DEPOSIT",
    },
  },
  RAFFLE: {
    RE_101: {
      message: "Raffle Not Active",
      description:
        "This raffle is currently not active. It may have ended or not yet started.",
      meaning: "NOT_ACTIVE",
    },
  },
  RAIN: {
    RN_101: {
      message: "Rain Entry Limit Reached",
      description:
        "You have reached the maximum number of entries allowed for this rain event.",
      meaning: "ENTRY_LIMIT_REACHED",
    },
    RN_102: {
      message: "Already Joined Rain Event",
      description:
        "You have already joined this rain event. You cannot join again.",
      meaning: "USER_ALREADY_JOINED",
    },
  },
  REWARD: {
    RD_100: {
      message: "Out of Reward Keys",
      description:
        "You do not have any keys left to open reward cases. Earn more keys to continue.",
      meaning: "USER_OUT_OF_KEYS",
    },
    RD_101: {
      message: "Rank Case Not Allowed",
      description:
        "You are not eligible to open this rank case. It may require a specific rank or other criteria.",
      meaning: "RANK_CASE_NOT_ALLOWED",
    },
    RD_102: {
      message: "Reward Case Cooldown",
      description:
        "This reward case is on cooldown. Please wait for the cooldown period to end before trying again.",
      meaning: "CASE_COOLDOWN",
    },
  },
  ROULETTE: {
    RT_100: {
      message: "Roulette Not in Betting Phase",
      description:
        "You can only place bets during the preparation phase of the roulette game. Please wait for the next round.",
      meaning: "NOT_PREPARATION",
    },
    RT_101: {
      message: "Cannot Bet on This Color",
      description:
        "Betting on this color is currently not allowed or is restricted for this game.",
      meaning: "YOU_CANNOT_BET_ON_THIS_COLOR",
    },
  },
  SKINSBACK: {
    SK_100: {
      message: "Skin Retrieval Error During Withdrawal",
      description:
        "We encountered an error while trying to retrieve all your selected skins for withdrawal. Please try again or contact support if the issue persists.",
      meaning: "WITHDRAW_GET_ALL_SKINS",
    },
  },
  USER: {
    UR_100: {
      message: "Invalid Language Selected",
      description:
        "The language you selected is not supported. Please choose a language from the available options.",
      meaning: "INVALID_LANGUAGE",
    },
    UR_101: {
      message: "Invalid Steam Trade URL",
      description:
        "The Steam Trade URL you provided is invalid or not correctly formatted. Please check your Steam settings and update it.",
      meaning: "INVALID_TRADE_URL",
    },
    UR_102: {
      message: "Steam Account Age Requirement Not Met",
      description:
        "Your Steam account does not meet the minimum age requirement for this feature. Please check the specific requirements.",
      meaning: "STEAM_ACCOUNT_AGE",
    },
    UR_103: {
      message: "Two-Factor Authentication Already Enabled",
      description:
        "Two-Factor Authentication (2FA) is already enabled on your account.",
      meaning: "TWO_FACTOR_ALREADY_ENABLED",
    },
    UR_104: {
      message: "Two-Factor Authentication Not Enabled",
      description:
        "Two-Factor Authentication (2FA) is not enabled on your account. Please enable it for enhanced security or to perform this action.",
      meaning: "TWO_FACTOR_NOT_ENABLED",
    },
    UR_105: {
      message: "Invalid Two-Factor Code",
      description:
        "The Two-Factor Authentication (2FA) code you entered is invalid or has expired. Please try again with a new code.",
      meaning: "INVALID_TWO_FACTOR_CODE",
    },
    UR_106: {
      message: "Cannot Block Yourself",
      description: "You cannot block your own account.",
      meaning: "CANNOT_BLOCK_YOURSELF",
    },
    UR_107: {
      message: "Invalid User ID",
      description:
        "The User ID provided is invalid or does not exist. Please check the User ID and try again.",
      meaning: "INVALID_USER_ID",
    },
    UR_108: {
      message: "Invalid Ban Duration",
      description:
        "The duration specified for the ban is invalid. Please select a valid duration.",
      meaning: "INVALID_BAN_DURATION",
    },
    UR_109: {
      message: "User Already Banned",
      description: "This user is already banned.",
      meaning: "USER_ALREADY_BANNED",
    },
    UR_110: {
      message: "Insufficient Vault Balance",
      description:
        "Your vault balance is insufficient to perform this action. Please deposit more funds into your vault or reduce the amount.",
      meaning: "VAULT_BALANCE_INSUFFICIENT",
    },
    UR_111: {
      message: "Vault Already Locked",
      description:
        "Your vault is already locked. You cannot perform this action while it is locked.",
      meaning: "VAULT_ALREADY_LOCKED",
    },
    UR_112: {
      message: "Invalid Amount",
      description:
        "The amount entered is invalid. Please ensure it's a positive number and within allowed limits.",
      meaning: "INVALID_AMOUNT",
    },
    UR_113: {
      message: "Invalid Vault Lock Duration",
      description:
        "The date or duration specified for locking the vault is invalid. Please select a valid future date.",
      meaning: "INVALID_LOCK_UNTIL",
    },
    UR_114: {
      message: "Client Seed Not Found",
      description:
        "Your client seed for provably fair games could not be found. You may need to set a new one.",
      meaning: "CLIENT_SEED_NOT_FOUND",
    },
    UR_115: {
      message: "Invalid Client Seed",
      description:
        "The client seed you provided is invalid. Please ensure it meets the required format.",
      meaning: "INVALID_CLIENT_SEED",
    },
    UR_116: {
      message: "Terms Already Accepted",
      description: "You have already accepted the terms and conditions.",
      meaning: "USER_ALREADY_ACCEPTED_TERMS",
    },
    UR_117: {
      message: "Deposit Lock Not Found",
      description:
        "The specified deposit lock configuration could not be found for your account.",
      meaning: "DEPOSIT_LOCK_NOT_FOUND",
    },
    UR_118: {
      message: "Deposit Lock Already Set",
      description:
        "A deposit lock is already configured for your account. You may need to modify or remove the existing one.",
      meaning: "DEPOSIT_LOCK_ALREADY_SET",
    },
    UR_119: {
      message: "Deposit Lock Minimum Amount Not Met",
      description:
        "The amount specified for the deposit lock does not meet the minimum requirement.",
      meaning: "DEPOSIT_LOCK_MIN_AMOUNT",
    },
    UR_121: {
      message: "Invalid Date of Birth",
      description:
        "The Date of Birth you entered is invalid. Please ensure it is in the correct format and represents a valid date.",
      meaning: "INVALID_DOB",
    },
    UR_123: {
      message: "Invalid First Name",
      description:
        "The first name you entered is invalid. Please ensure it only contains valid characters and meets length requirements.",
      meaning: "INVALID_FIRST_NAME",
    },
    UR_124: {
      message: "Invalid Last Name",
      description:
        "The last name you entered is invalid. Please ensure it only contains valid characters and meets length requirements.",
      meaning: "INVALID_LAST_NAME",
    },
    UR_125: {
      message: "Invalid Anonymous Setting",
      description:
        "The value provided for the anonymous setting is invalid. Please use true or false.",
      meaning: "INVALID_ANONYMOUS",
    },
    UR_126: {
      message: "Invalid Private Profile Setting",
      description:
        "The value provided for the private profile setting is invalid. Please use true or false.",
      meaning: "INVALID_PRIVATE",
    },
    UR_127: {
      message: "Account Already Exists",
      description:
        "An account with this email address or username already exists. Please try logging in or use a different email/username.",
      meaning: "ACCOUNT_ALREADY_EXISTS",
    },
    UR_128: {
      message: "Invalid Verification Token",
      description:
        "The verification token is invalid or has expired. Please request a new verification link or code.",
      meaning: "INVALID_VERIFICATION_TOKEN",
    },
    UR_129: {
      message: "Verification Email Sent Too Recently",
      description:
        "A verification email was sent to you recently. Please check your inbox or wait a few minutes before requesting another one.",
      meaning: "VERIFICATION_EMAIL_TOO_RECENT",
    },
    UR_130: {
      message: "Invalid Request Signature",
      description:
        "The request signature is invalid. This might be due to a tempered request or a system issue. Please try again.",
      meaning: "INVALID_SIGNATURE",
    },
    UR_131: {
      message: "Invalid Subscription Setting",
      description:
        "The value provided for the subscription setting is invalid. Please use true or false.",
      meaning: "INVALID_SUBSCRIBED",
    },
    UR_132: {
      message: "Username Taken",
      description:
        "The username you chose is already taken. Please try a different username.",
      meaning: "USERNAME_TAKEN",
    },
    UR_133: {
      message: "Invalid Steam ID",
      description:
        "The Steam ID provided is invalid or could not be found. Please check the Steam ID and try again.",
      meaning: "INVALID_STEAM_ID",
    },
    UR_134: {
      message: "Invalid Password Reset Token",
      description:
        "The password reset token is invalid or has expired. Please request a new password reset link.",
      meaning: "INVALID_PASSWORD_RESET_TOKEN",
    },
    UR_135: {
      message: "Password Reset Link Expired",
      description:
        "Your password reset link has expired. Please request a new one.",
      meaning: "PASSWORD_RESET_EXPIRED",
    },
    UR_136: {
      message: "Billing Address Not Found",
      description:
        "Your billing address could not be found. Please add or update your billing address in your account settings.",
      meaning: "BILLING_ADDRESS_NOT_FOUND",
    },
  },
  WALLET: {
    UR_120: {
      // Note: UR_120 is from USER service code range but listed under WALLET in serviceErrorMap
      message: "Deposit Limit Reached",
      description:
        "You have reached your configured deposit limit. You cannot deposit more funds until the limit resets or is adjusted.",
      meaning: "DEPOSIT_LOCK_REACHED",
    },
    WT_101: {
      message: "Transaction Failed",
      description:
        "We were unable to create the transaction. Please try again later or contact support if the issue persists.",
      meaning: "TRANSACTION_CREATION_FAILED",
    },
    WT_102: {
      message: "Insufficient Balance",
      description:
        "You do not have enough funds in your wallet to complete this transaction. Please deposit more funds or reduce the amount.",
      meaning: "INSUFFICIENT_BALANCE",
    },
    WT_103: {
      message: "Amount Must Be Positive",
      description:
        "The transaction amount must be a positive value. Please enter a valid amount.",
      meaning: "AMOUNT_MUST_BE_POSITIVE",
    },
    WT_104: {
      message: "Payment Method Not Found",
      description:
        "The selected payment or transaction method could not be found or is not supported.",
      meaning: "METHOD_NOT_FOUND",
    },
    WT_105: {
      message: "Cannot Tip Yourself",
      description: "You cannot send a tip to your own account.",
      meaning: "TIP_TO_SELF",
    },
    WT_106: {
      message: "Invalid Tip Receiver",
      description:
        "The user ID of the tip receiver is invalid or the user cannot receive tips. Please check the receiver's ID.",
      meaning: "INVALID_TIP_RECEIVER_ID",
    },
    WT_107: {
      message: "Suspicious Transaction Detected",
      description:
        "This transaction has been flagged as suspicious and cannot be processed. Please contact support for assistance.",
      meaning: "SUSPICIOUS_TRANSACTION",
    },
    WT_108: {
      message: "Insufficient Allowance",
      description:
        "Your approved allowance for this type of transaction is insufficient. You may need to increase your allowance.",
      meaning: "ALLOWANCE_INSUFFICIENT",
    },
    WT_109: {
      message: "Insufficient Wager Amount",
      description:
        "You have not wagered enough to perform this action. Please check the wagering requirements.",
      meaning: "NOT_ENOUGH_WAGER",
    },
  },
};

export { englishErrors };
