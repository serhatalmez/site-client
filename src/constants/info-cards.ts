import {
  Ban,
  Calculator,
  Calendar,
  Crown,
  Dice1,
  Gift,
  MessageCircle,
  Percent,
  Settings,
  Shield,
  Sparkles,
  Target,
  Timer,
  Users,
} from "lucide-react";

import Safe from "@/icons/safe.svg";

const getGameInfoCards = () => ({
  BATTLES: {
    titleId: "gameInfoCards.battles.title",
    titleDefault: "Case Battles",
    className: "md:max-w-[800px]!",
    descriptionId: "gameInfoCards.battles.description",
    descriptionDefault:
      "Compete in thrilling case openings against other players. Choose from multiple battle modes and test your luck in 1v1, 1v1v1, or team battles. Each mode offers a unique twist on the classic case opening experience.",
    features: [
      {
        icon: Users,
        textId: "gameInfoCards.battles.features.1",
        textDefault: "Multiple Modes",
      },
      {
        icon: Shield,
        textId: "gameInfoCards.battles.features.2",
        textDefault: "Provably Fair",
      },
      {
        icon: Dice1,
        textId: "gameInfoCards.battles.features.3",
        textDefault: "Battle your friends",
      },
    ],
    modes: [
      {
        nameId: "gameInfoCards.battles.modes.normal.name",
        nameDefault: "Normal",
        descriptionId: "gameInfoCards.battles.modes.normal.description",
        descriptionDefault:
          "Classic head-to-head battles where highest value wins",
        formatsId: "gameInfoCards.battles.modes.normal.formats",
        formatsDefault: "1v1, 1v1v1, 1v1v1v1, 2v2",
      },
      {
        nameId: "gameInfoCards.battles.modes.cursed.name",
        nameDefault: "Cursed",
        descriptionId: "gameInfoCards.battles.modes.cursed.description",
        descriptionDefault: "Reverse battles where lowest value wins",
        formatsId: "gameInfoCards.battles.modes.cursed.formats",
        formatsDefault: "1v1, 1v1v1, 1v1v1v1, 2v2",
      },
      {
        nameId: "gameInfoCards.battles.modes.group.name",
        nameDefault: "Group",
        descriptionId: "gameInfoCards.battles.modes.group.description",
        descriptionDefault: "All drops combined and split between players",
        formatsId: "gameInfoCards.battles.modes.group.formats",
        formatsDefault: "Free-for-all",
      },
    ],
    rules: [
      {
        id: "gameInfoCards.battles.rules.0",
        default: "Select your preferred battle mode and team size",
        key: "battles-rule-0",
      },
      {
        id: "gameInfoCards.battles.rules.1",
        default: "Choose your cases to open in the battle",
        key: "battles-rule-1",
      },
      {
        id: "gameInfoCards.battles.rules.2",
        default: "All participants must confirm to start the battle",
        key: "battles-rule-2",
      },
      {
        id: "gameInfoCards.battles.rules.3",
        default: "Winners are determined based on the battle mode rules",
        key: "battles-rule-3",
      },
    ],
  },
  CASE: {
    titleId: "gameInfoCards.case.title",
    titleDefault: "Case Opening",
    descriptionId: "gameInfoCards.case.description",
    descriptionDefault:
      "Open a case and win a skin. The skin you win is determined by the case you open. Confirm the drop rates by clicking on a case.",
    features: [
      {
        icon: Shield,
        textId: "gameInfoCards.case.features.1",
        textDefault: "Provably Fair",
      },
      {
        icon: Timer,
        textId: "gameInfoCards.case.features.2",
        textDefault: "Instant Results",
      },
      {
        icon: Sparkles,
        textId: "gameInfoCards.case.features.3",
        textDefault: "High Quality Skins",
      },
    ],
    rules: [
      {
        id: "gameInfoCards.case.rules.0",
        default: "You can open multiple cases at once.",
        key: "case-rule-0",
      },
      {
        id: "gameInfoCards.case.rules.1",
        default: "Demo mode is available to test the game using real odds.",
        key: "case-rule-1",
      },
    ],
  },
  PLINKO: {
    titleId: "gameInfoCards.plinko.title",
    titleDefault: "Plinko",
    descriptionId: "gameInfoCards.plinko.description",
    descriptionDefault:
      "Experience Plinko with customizable difficulty levels. Choose between different risk levels, each offering unique multiplier ranges. Adjust the number of rows to fine-tune your gaming experience.",
    features: [
      {
        icon: Settings,
        textId: "gameInfoCards.plinko.features.1",
        textDefault: "Adjustable Difficulty",
      },
      {
        icon: Target,
        textId: "gameInfoCards.plinko.features.2",
        textDefault: "Multiple Risk Levels",
      },
      {
        icon: Percent,
        textId: "gameInfoCards.plinko.features.3",
        textDefault: "Variable Multipliers",
      },
    ],
    cards: [
      {
        nameId: "gameInfoCards.plinko.cards.easy.name",
        nameDefault: "Easy",
        descriptionId: "gameInfoCards.plinko.cards.easy.description",
        descriptionDefault:
          "More consistent returns, lower maximum multipliers",
      },
      {
        nameId: "gameInfoCards.plinko.cards.medium.name",
        nameDefault: "Medium",
        descriptionId: "gameInfoCards.plinko.cards.medium.description",
        descriptionDefault:
          "Balanced risk and reward ratio, fair multiplier range",
      },
      {
        nameId: "gameInfoCards.plinko.cards.hard.name",
        nameDefault: "Hard",
        descriptionId: "gameInfoCards.plinko.cards.hard.description",
        descriptionDefault: "Highly volatile, maximum potential returns",
      },
      {
        nameId: "gameInfoCards.plinko.cards.difficulty.name",
        nameDefault: "Difficulty",
        descriptionId: "gameInfoCards.plinko.cards.difficulty.description",
        descriptionDefault: "Controls the range of possible multipliers",
      },
      {
        nameId: "gameInfoCards.plinko.cards.rowCount.name",
        nameDefault: "Row Count",
        descriptionId: "gameInfoCards.plinko.cards.rowCount.description",
        descriptionDefault: "Affects the variance of multiplier outcomes",
      },
      {
        nameId: "gameInfoCards.plinko.cards.socialBalls.name",
        nameDefault: "Social Balls",
        descriptionId: "gameInfoCards.plinko.cards.socialBalls.description",
        descriptionDefault: "Check other users balls dropping in real-time",
      },
    ],
    rules: [
      {
        id: "gameInfoCards.plinko.rules.0",
        default:
          "Select your preferred difficulty level to determine potential multipliers",
        key: "plinko-rule-0",
      },
      {
        id: "gameInfoCards.plinko.rules.1",
        default: "Choose the number of rows to adjust the multiplier ranges",
        key: "plinko-rule-1",
      },
      {
        id: "gameInfoCards.plinko.rules.2",
        default:
          "Higher difficulties offer larger maximum multipliers but lower minimum values",
        key: "plinko-rule-2",
      },
      {
        id: "gameInfoCards.plinko.rules.3",
        default: "More rows increase the possible multiplier variations",
        key: "plinko-rule-3",
      },
    ],
  },
  ROULETTE: {
    titleId: "gameInfoCards.roulette.title",
    titleDefault: "Classic Spin",
    className: "md:max-w-[660px]!",
    descriptionId: "gameInfoCards.roulette.description",
    descriptionDefault:
      "Experience the thrill of our premium online spin, featuring instant results and provably fair technology.",
    features: [
      {
        icon: Timer,
        textId: "gameInfoCards.roulette.features.1",
        textDefault: "25 Second Rounds",
      },
      {
        icon: Safe,
        textId: "gameInfoCards.roulette.features.2",
        textDefault: "Provably Fair",
      },
      {
        icon: Sparkles,
        textId: "gameInfoCards.roulette.features.3",
        textDefault: "Transparent History",
      },
    ],
    rules: [
      {
        id: "gameInfoCards.roulette.rules.0",
        default: "Minimum amount: 0.10 coins. Maximum amount varies by color",
        key: "roulette-rule-0",
      },
      {
        id: "gameInfoCards.roulette.rules.1",
        default: "Spin wheel with numbers 1-16",
        key: "roulette-rule-1",
      },
    ],
    multipliers: [
      {
        nameId: "gameInfoCards.roulette.multipliers.black.name",
        nameDefault: "Black",
        valueId: "gameInfoCards.roulette.multipliers.black.value",
        valueDefault: "2x",
      },
      {
        nameId: "gameInfoCards.roulette.multipliers.gold.name",
        nameDefault: "Gold",
        valueId: "gameInfoCards.roulette.multipliers.gold.value",
        valueDefault: "14x",
      },
      {
        nameId: "gameInfoCards.roulette.multipliers.white.name",
        nameDefault: "White",
        valueId: "gameInfoCards.roulette.multipliers.white.value",
        valueDefault: "2x",
      },
      {
        nameId: "gameInfoCards.roulette.multipliers.inferno.name",
        nameDefault: "Inferno",
        valueId: "gameInfoCards.roulette.multipliers.inferno.value",
        valueDefault: "7x",
      },
    ],
  },
  CHAT: {
    titleId: "gameInfoCards.chat.title",
    titleDefault: "Chat Rules",
    className: "md:max-w-[800px]!",
    descriptionId: "gameInfoCards.chat.description",
    descriptionDefault:
      "Ensure a positive and respectful environment for all users. Our chat system is designed to foster meaningful interactions while maintaining community standards. Follow these guidelines to keep conversations constructive and enjoyable for everyone.",
    features: [
      {
        icon: Shield,
        textId: "gameInfoCards.chat.features.1",
        textDefault: "24/7 Moderation",
      },
      {
        icon: MessageCircle,
        textId: "gameInfoCards.chat.features.2",
        textDefault: "Safe Environment",
      },
      {
        icon: Ban,
        textId: "gameInfoCards.chat.features.3",
        textDefault: "No-Spam Policy",
      },
    ],
    categories: [
      {
        nameId: "gameInfoCards.chat.categories.generalConduct.name",
        nameDefault: "General Conduct",
        descriptionId:
          "gameInfoCards.chat.categories.generalConduct.description",
        descriptionDefault: "Basic rules for respectful communication",
        guidelinesId: "gameInfoCards.chat.categories.generalConduct.guidelines",
        guidelinesDefault: "No harassment, spam, or offensive content",
      },
      {
        nameId: "gameInfoCards.chat.categories.scamPrevention.name",
        nameDefault: "Scam Prevention",
        descriptionId:
          "gameInfoCards.chat.categories.scamPrevention.description",
        descriptionDefault: "Tips to avoid scams and protect your account",
        guidelinesId: "gameInfoCards.chat.categories.scamPrevention.guidelines",
        guidelinesDefault:
          "Do not make trades outside the platform related to tips",
      },
      {
        nameId: "gameInfoCards.chat.categories.support.name",
        nameDefault: "Support",
        descriptionId: "gameInfoCards.chat.categories.support.description",
        descriptionDefault: "Guidelines for seeking assistance",
        guidelinesId: "gameInfoCards.chat.categories.support.guidelines",
        guidelinesDefault: "Clear questions, patient communication",
      },
    ],
    rules: [
      {
        id: "gameInfoCards.chat.rules.0",
        default:
          "Use appropriate language and maintain respectful communication at all times",
        key: "chat-rule-0",
      },
      {
        id: "gameInfoCards.chat.rules.1",
        default:
          "Do not share personal information or request private details from others",
        key: "chat-rule-1",
      },
      {
        id: "gameInfoCards.chat.rules.2",
        default:
          "Avoid spamming, excessive caps, or flooding the chat with repeated messages",
        key: "chat-rule-2",
      },
      {
        id: "gameInfoCards.chat.rules.3",
        default:
          "Report any suspicious behavior or rule violations to moderators",
        key: "chat-rule-3",
      },
    ],
  },
  RAIN: {
    titleId: "gameInfoCards.rain.title",
    titleDefault: "Rain Tiers",
    rainsPerHour: [
      {
        nameId: "gameInfoCards.rain.rainsPerHour.0.name",
        nameDefault: "0",
        descriptionId: "gameInfoCards.rain.rainsPerHour.0.description",
        descriptionDefault: "1 rain per 24 hrs",
      },
      {
        nameId: "gameInfoCards.rain.rainsPerHour.1.name",
        nameDefault: "0-100",
        descriptionId: "gameInfoCards.rain.rainsPerHour.1.description",
        descriptionDefault: "5 rains per 24 hrs",
      },
      {
        nameId: "gameInfoCards.rain.rainsPerHour.2.name",
        nameDefault: "100-500",
        descriptionId: "gameInfoCards.rain.rainsPerHour.2.description",
        descriptionDefault: "6 rains per 24 hrs",
      },
      {
        nameId: "gameInfoCards.rain.rainsPerHour.3.name",
        nameDefault: "Over 500",
        descriptionId: "gameInfoCards.rain.rainsPerHour.3.description",
        descriptionDefault: "min 6 rains per 24 hrs",
      },
      {
        nameId: "gameInfoCards.rain.rainsPerHour.4.name",
        nameDefault: "Each additional 500 deposited = +1 entry",
        description: "",
      },
    ],
  },
});

export { getGameInfoCards };
