import {
  Ban,
  Calculator,
  Calendar,
  Crown,
  Dice1,
  Gift,
  MessageCircle,
  Percent,
  Rocket,
  Settings,
  Shield,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const GameInfoCards = {
  BATTLES: {
    title: "Case Battles",
    className: "md:!max-w-[800px]",
    description:
      "Compete in thrilling case openings against other players. Choose from multiple battle modes and test your luck in 1v1, 1v1v1, or team battles. Each mode offers a unique twist on the classic case opening experience.",
    features: [
      { icon: Users, text: "Multiple Modes" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Dice1, text: "Battle your friends" },
    ],
    modes: [
      {
        name: "Normal",
        description: "Classic head-to-head battles where highest value wins",
        formats: "1v1, 1v1v1, 1v1v1v1, 2v2",
      },
      {
        name: "Cursed",
        description: "Reverse battles where lowest value wins",
        formats: "1v1, 1v1v1, 1v1v1v1, 2v2",
      },
      {
        name: "Group",
        description: "All drops combined and split between players",
        formats: "Free-for-all",
      },
    ],
    rules: [
      "Select your preferred battle mode and team size",
      "Choose your cases to open in the battle",
      "All participants must confirm to start the battle",
      "Winners are determined based on the battle mode rules",
    ],
  },
  CASE: {
    title: "Case Opening",
    description:
      "Open a case and win a skin. The skin you win is determined by the case you open. Confirm the drop rates by clicking on a case.",
    features: [
      { icon: Shield, text: "Provably Fair" },
      { icon: Timer, text: "Instant Results" },
      { icon: Sparkles, text: "High Quality Skins" },
    ],
    rules: [
      "You can open multiple cases at once.",
      "Demo mode is available to test the game using real odds.",
    ],
  },
  COINFLIP: {
    title: "Coinflip",
    description:
      "Experience the classic game of chance with our provably fair Coin Flip. Place your input on yellow or silver and watch as fortune unfolds instantly before your eyes.",
    features: [
      { icon: Timer, text: "Play against other players" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Sparkles, text: "95% RTP" },
    ],
    rules: [
      "Minimum amount: 1 coin. Maximum amount: 500 coins",
      "Choose yellow or silver side of the coin",
      "Win twice your amount (minus 5% fee) on correct prediction",
      "Wait for an opponent to start or call a bot",
    ],
    tips: [
      { name: "Odds", text: "Understand the odds before placing your input" },
      { name: "Bankroll", text: "Manage your bankroll wisely" },
      {
        name: "Online",
        text: "Play agains other players for a chance to win big",
      },
    ],
  },
  CRASH: {
    title: "Crash Game",
    description:
      "Join the excitement of our multiplier-based Crash game where you place your input on the rocket's trajectory. Cash out before it crashes to multiply your winnings!",
    features: [
      { icon: Zap, text: "Dynamic Rounds" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Rocket, text: "Auto Cashout" },
    ],
    rules: [
      "Minimum amount: 0.10 coins. Maximum amount: 100 coins",
      "Multiplier starts at 1.00x and increases",
      "Cash out any time before crash to secure wins",
    ],
    gameStats: [
      { icon: Target, title: "Auto Cashout", desc: "Set your target" },
      { icon: TrendingUp, title: "Manual Mode", desc: "Control your exit" },
      { icon: Rocket, title: "Multipliers", desc: "No limit" },
    ],
  },
  PLINKO: {
    title: "Plinko",
    description:
      "Experience Plinko with customizable difficulty levels. Choose between different risk levels, each offering unique multiplier ranges. Adjust the number of rows to fine-tune your gaming experience.",
    features: [
      { icon: Settings, text: "Adjustable Difficulty" },
      { icon: Target, text: "Multiple Risk Levels" },
      { icon: Percent, text: "Variable Multipliers" },
    ],
    cards: [
      {
        name: "Easy",
        description: "More consistent returns, lower maximum multipliers",
      },
      {
        name: "Medium",
        description: "Balanced risk and reward ratio, fair multiplier range",
      },
      {
        name: "Hard",
        description: "Highly volatile, maximum potential returns",
      },
      {
        name: "Difficulty",
        description: "Controls the range of possible multipliers",
      },
      {
        name: "Row Count",
        description: "Affects the variance of multiplier outcomes",
      },
      {
        name: "Social Balls",
        description: "Check other users balls dropping in real-time",
      },
    ],
    rules: [
      "Select your preferred difficulty level to determine potential multipliers",
      "Choose the number of rows to adjust the multiplier ranges",
      "Higher difficulties offer larger maximum multipliers but lower minimum values",
      "More rows increase the possible multiplier variations",
    ],
  },
  ROULETTE: {
    title: "Classic Spin",
    className: "md:!max-w-[660px]",
    description:
      "Experience the thrill of our premium online spin, featuring instant results and provably fair technology.",
    features: [
      { icon: Timer, text: "25 Second Rounds" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Sparkles, text: "Transparent History" },
    ],
    rules: [
      "Minimum amount: 0.10 coins. Maximum amount varies by color",
      "Spin wheel with numbers 1-16",
    ],
    multipliers: [
      { name: "Black", value: "2x" },
      { name: "Gold", value: "14x" },
      { name: "White", value: "2x" },
      { name: "Inferno", value: "7x" },
    ],
  },
  RAFFLE: {
    title: "Raffle Leaderboard",
    description:
      "Join our weekly raffle system where your gameplay earns you tickets for a chance to win big! The more you play, the more tickets you earn, increasing your chances of winning. Our provably fair system ensures completely random and transparent winner selection.",
    features: [
      { icon: Calendar, text: "Weekly Draws" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Gift, text: "Free KYC Ticket" },
    ],
    rules: [
      "Competition period runs for 7 days",
      "Earn tickets based on game mode house edge",
      "Get a free ticket by completing KYC",
      "Winners randomly selected through provably fair system",
      "Multiple tickets increase winning chances",
    ],
    keyInfo: [
      {
        name: "Duration",
        text: "7 Days, check timer for reset",
      },
      {
        name: "Tickets",
        text: "Earned through gameplay",
      },
      {
        name: "Winners",
        text: "Random fair selection",
      },
    ],
  },
  LEADERBOARD: {
    title: "Weekly Leaderboard",
    description:
      "Compete against other players in our weekly leaderboard challenge. Earn points based on your gameplay across different game modes, where higher risk games reward more points. Rise to the top and claim your position as the weekly champion!",
    features: [
      { icon: Calendar, text: "Weekly Resets" },
      { icon: Calculator, text: "Play Points" },
      { icon: Crown, text: "Weekly Rewards" },
    ],
    rules: [
      "Competition runs for exactly 7 days",
      "Points awarded scale with game mode house edge",
      "Higher risk games = more points potential",
      "Winner determined by total points accumulated",
    ],
    pointSystem: [
      {
        name: "Duration",
        text: "7 Days, check timer for reset",
      },
      {
        name: "Scoring",
        text: "The more you play, the more points you earn",
      },
      {
        name: "Victory",
        text: "Highest point total wins",
      },
    ],
  },
  CHAT: {
    title: "Chat Rules",
    className: "md:!max-w-[800px]",
    description:
      "Ensure a positive and respectful environment for all users. Our chat system is designed to foster meaningful interactions while maintaining community standards. Follow these guidelines to keep conversations constructive and enjoyable for everyone.",
    features: [
      { icon: Shield, text: "24/7 Moderation" },
      { icon: MessageCircle, text: "Safe Environment" },
      { icon: Ban, text: "No-Spam Policy" },
    ],
    categories: [
      {
        name: "General Conduct",
        description: "Basic rules for respectful communication",
        guidelines: "No harassment, spam, or offensive content",
      },
      {
        name: "Scam Prevention",
        description: "Tips to avoid scams and protect your account",
        guidelines: "Do not make trades outside the platform related to tips",
      },
      {
        name: "Support",
        description: "Guidelines for seeking assistance",
        guidelines: "Clear questions, patient communication",
      },
    ],
    rules: [
      "Use appropriate language and maintain respectful communication at all times",
      "Do not share personal information or request private details from others",
      "Avoid spamming, excessive caps, or flooding the chat with repeated messages",
      "Report any suspicious behavior or rule violations to moderators",
    ],
  },
  RAIN: {
    title: "Rain Tiers",
    rainsPerHour: [
      {
        name: "0",
        description: "1 rain per 24 hrs",
      },
      {
        name: "0-30",
        description: "2 rains per 24 hrs",
      },
      {
        name: "30-100",
        description: "3 rains per 24 hrs",
      },
      {
        name: "Over 100",
        description: "min 4 rains per 24 hrs",
      },
      {
        name: "Each additional 100 deposited = +1 entry",
        description: "",
      },
    ],
  },
};

export { GameInfoCards };
