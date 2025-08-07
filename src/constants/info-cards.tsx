import { Trans } from "@lingui/react/macro";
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

const getGameInfoCards = () => ({
  BATTLES: {
    title: <Trans id="gameInfoCards.battles.title">Case Battles</Trans>,
    className: "md:!max-w-[800px]",
    description: (
      <Trans id="gameInfoCards.battles.description">
        Compete in thrilling case openings against other players. Choose from
        multiple battle modes and test your luck in 1v1, 1v1v1, or team battles.
        Each mode offers a unique twist on the classic case opening experience.
      </Trans>
    ),
    features: [
      {
        icon: Users,
        text: (
          <Trans id="gameInfoCards.battles.features.1">Multiple Modes</Trans>
        ),
      },
      {
        icon: Shield,
        text: (
          <Trans id="gameInfoCards.battles.features.2">Provably Fair</Trans>
        ),
      },
      {
        icon: Dice1,
        text: (
          <Trans id="gameInfoCards.battles.features.3">
            Battle your friends
          </Trans>
        ),
      },
    ],
    modes: [
      {
        name: (
          <Trans id="gameInfoCards.battles.modes.normal.name">Normal</Trans>
        ),
        description: (
          <Trans id="gameInfoCards.battles.modes.normal.description">
            Classic head-to-head battles where highest value wins
          </Trans>
        ),
        formats: (
          <Trans id="gameInfoCards.battles.modes.normal.formats">
            1v1, 1v1v1, 1v1v1v1, 2v2
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.battles.modes.cursed.name">Cursed</Trans>
        ),
        description: (
          <Trans id="gameInfoCards.battles.modes.cursed.description">
            Reverse battles where lowest value wins
          </Trans>
        ),
        formats: (
          <Trans id="gameInfoCards.battles.modes.cursed.formats">
            1v1, 1v1v1, 1v1v1v1, 2v2
          </Trans>
        ),
      },
      {
        name: <Trans id="gameInfoCards.battles.modes.group.name">Group</Trans>,
        description: (
          <Trans id="gameInfoCards.battles.modes.group.description">
            All drops combined and split between players
          </Trans>
        ),
        formats: (
          <Trans id="gameInfoCards.battles.modes.group.formats">
            Free-for-all
          </Trans>
        ),
      },
    ],
    rules: [
      <Trans id="gameInfoCards.battles.rules.0" key="battles-rule-0">
        Select your preferred battle mode and team size
      </Trans>,
      <Trans id="gameInfoCards.battles.rules.1" key="battles-rule-1">
        Choose your cases to open in the battle
      </Trans>,
      <Trans id="gameInfoCards.battles.rules.2" key="battles-rule-2">
        All participants must confirm to start the battle
      </Trans>,
      <Trans id="gameInfoCards.battles.rules.3" key="battles-rule-3">
        Winners are determined based on the battle mode rules
      </Trans>,
    ],
  },
  CASE: {
    title: <Trans id="gameInfoCards.case.title">Case Opening</Trans>,
    description: (
      <Trans id="gameInfoCards.case.description">
        Open a case and win a skin. The skin you win is determined by the case
        you open. Confirm the drop rates by clicking on a case.
      </Trans>
    ),
    features: [
      {
        icon: Shield,
        text: <Trans id="gameInfoCards.case.features.1">Provably Fair</Trans>,
      },
      {
        icon: Timer,
        text: <Trans id="gameInfoCards.case.features.2">Instant Results</Trans>,
      },
      {
        icon: Sparkles,
        text: (
          <Trans id="gameInfoCards.case.features.3">High Quality Skins</Trans>
        ),
      },
    ],
    rules: [
      <Trans id="gameInfoCards.case.rules.0" key="case-rule-0">
        You can open multiple cases at once.
      </Trans>,
      <Trans id="gameInfoCards.case.rules.1" key="case-rule-1">
        Demo mode is available to test the game using real odds.
      </Trans>,
    ],
  },
  PLINKO: {
    title: <Trans id="gameInfoCards.plinko.title">Plinko</Trans>,
    description: (
      <Trans id="gameInfoCards.plinko.description">
        Experience Plinko with customizable difficulty levels. Choose between
        different risk levels, each offering unique multiplier ranges. Adjust
        the number of rows to fine-tune your gaming experience.
      </Trans>
    ),
    features: [
      {
        icon: Settings,
        text: (
          <Trans id="gameInfoCards.plinko.features.1">
            Adjustable Difficulty
          </Trans>
        ),
      },
      {
        icon: Target,
        text: (
          <Trans id="gameInfoCards.plinko.features.2">
            Multiple Risk Levels
          </Trans>
        ),
      },
      {
        icon: Percent,
        text: (
          <Trans id="gameInfoCards.plinko.features.3">
            Variable Multipliers
          </Trans>
        ),
      },
    ],
    cards: [
      {
        name: <Trans id="gameInfoCards.plinko.cards.easy.name">Easy</Trans>,
        description: (
          <Trans id="gameInfoCards.plinko.cards.easy.description">
            More consistent returns, lower maximum multipliers
          </Trans>
        ),
      },
      {
        name: <Trans id="gameInfoCards.plinko.cards.medium.name">Medium</Trans>,
        description: (
          <Trans id="gameInfoCards.plinko.cards.medium.description">
            Balanced risk and reward ratio, fair multiplier range
          </Trans>
        ),
      },
      {
        name: <Trans id="gameInfoCards.plinko.cards.hard.name">Hard</Trans>,
        description: (
          <Trans id="gameInfoCards.plinko.cards.hard.description">
            Highly volatile, maximum potential returns
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.plinko.cards.difficulty.name">
            Difficulty
          </Trans>
        ),
        description: (
          <Trans id="gameInfoCards.plinko.cards.difficulty.description">
            Controls the range of possible multipliers
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.plinko.cards.rowCount.name">Row Count</Trans>
        ),
        description: (
          <Trans id="gameInfoCards.plinko.cards.rowCount.description">
            Affects the variance of multiplier outcomes
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.plinko.cards.socialBalls.name">
            Social Balls
          </Trans>
        ),
        description: (
          <Trans id="gameInfoCards.plinko.cards.socialBalls.description">
            Check other users balls dropping in real-time
          </Trans>
        ),
      },
    ],
    rules: [
      <Trans id="gameInfoCards.plinko.rules.0" key="plinko-rule-0">
        Select your preferred difficulty level to determine potential
        multipliers
      </Trans>,
      <Trans id="gameInfoCards.plinko.rules.1" key="plinko-rule-1">
        Choose the number of rows to adjust the multiplier ranges
      </Trans>,
      <Trans id="gameInfoCards.plinko.rules.2" key="plinko-rule-2">
        Higher difficulties offer larger maximum multipliers but lower minimum
        values
      </Trans>,
      <Trans id="gameInfoCards.plinko.rules.3" key="plinko-rule-3">
        More rows increase the possible multiplier variations
      </Trans>,
    ],
  },
  ROULETTE: {
    title: <Trans id="gameInfoCards.roulette.title">Classic Spin</Trans>,
    className: "md:!max-w-[660px]",
    description: (
      <Trans id="gameInfoCards.roulette.description">
        Experience the thrill of our premium online spin, featuring instant
        results and provably fair technology.
      </Trans>
    ),
    features: [
      {
        icon: Timer,
        text: (
          <Trans id="gameInfoCards.roulette.features.1">25 Second Rounds</Trans>
        ),
      },
      {
        icon: Shield,
        text: (
          <Trans id="gameInfoCards.roulette.features.2">Provably Fair</Trans>
        ),
      },
      {
        icon: Sparkles,
        text: (
          <Trans id="gameInfoCards.roulette.features.3">
            Transparent History
          </Trans>
        ),
      },
    ],
    rules: [
      <Trans id="gameInfoCards.roulette.rules.0" key="roulette-rule-0">
        Minimum amount: 0.10 coins. Maximum amount varies by color
      </Trans>,
      <Trans id="gameInfoCards.roulette.rules.1" key="roulette-rule-1">
        Spin wheel with numbers 1-16
      </Trans>,
    ],
    multipliers: [
      {
        name: (
          <Trans id="gameInfoCards.roulette.multipliers.black.name">
            Black
          </Trans>
        ),
        value: (
          <Trans id="gameInfoCards.roulette.multipliers.black.value">2x</Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.roulette.multipliers.gold.name">Gold</Trans>
        ),
        value: (
          <Trans id="gameInfoCards.roulette.multipliers.gold.value">14x</Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.roulette.multipliers.white.name">
            White
          </Trans>
        ),
        value: (
          <Trans id="gameInfoCards.roulette.multipliers.white.value">2x</Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.roulette.multipliers.inferno.name">
            Inferno
          </Trans>
        ),
        value: (
          <Trans id="gameInfoCards.roulette.multipliers.inferno.value">
            7x
          </Trans>
        ),
      },
    ],
  },
  RAFFLE: {
    title: <Trans id="gameInfoCards.raffle.title">Raffle Leaderboard</Trans>,
    description: (
      <Trans id="gameInfoCards.raffle.description">
        Join our weekly raffle system where your gameplay earns you tickets for
        a chance to win big! The more you play, the more tickets you earn,
        increasing your chances of winning. Our provably fair system ensures
        completely random and transparent winner selection.
      </Trans>
    ),
    features: [
      {
        icon: Calendar,
        text: <Trans id="gameInfoCards.raffle.features.1">Weekly Draws</Trans>,
      },
      {
        icon: Shield,
        text: <Trans id="gameInfoCards.raffle.features.2">Provably Fair</Trans>,
      },
      {
        icon: Gift,
        text: (
          <Trans id="gameInfoCards.raffle.features.3">Free KYC Ticket</Trans>
        ),
      },
    ],
    rules: [
      <Trans id="gameInfoCards.raffle.rules.0" key="raffle-rule-0">
        Competition period runs for 7 days
      </Trans>,
      <Trans id="gameInfoCards.raffle.rules.1" key="raffle-rule-1">
        Earn tickets based on game mode house edge
      </Trans>,
      <Trans id="gameInfoCards.raffle.rules.2" key="raffle-rule-2">
        Get a free ticket by completing KYC
      </Trans>,
      <Trans id="gameInfoCards.raffle.rules.3" key="raffle-rule-3">
        Winners randomly selected through provably fair system
      </Trans>,
      <Trans id="gameInfoCards.raffle.rules.4" key="raffle-rule-4">
        Multiple tickets increase winning chances
      </Trans>,
    ],
    keyInfo: [
      {
        name: (
          <Trans id="gameInfoCards.raffle.keyInfo.duration.name">
            Duration
          </Trans>
        ),
        text: (
          <Trans id="gameInfoCards.raffle.keyInfo.duration.text">
            7 Days, check timer for reset
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.raffle.keyInfo.tickets.name">Tickets</Trans>
        ),
        text: (
          <Trans id="gameInfoCards.raffle.keyInfo.tickets.text">
            Earned through gameplay
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.raffle.keyInfo.winners.name">Winners</Trans>
        ),
        text: (
          <Trans id="gameInfoCards.raffle.keyInfo.winners.text">
            Random fair selection
          </Trans>
        ),
      },
    ],
  },
  LEADERBOARD: {
    title: (
      <Trans id="gameInfoCards.leaderboard.title">Weekly Leaderboard</Trans>
    ),
    description: (
      <Trans id="gameInfoCards.leaderboard.description">
        Compete against other players in our weekly leaderboard challenge. Earn
        points based on your gameplay across different game modes, where higher
        risk games reward more points. Rise to the top and claim your position
        as the weekly champion!
      </Trans>
    ),
    features: [
      {
        icon: Calendar,
        text: (
          <Trans id="gameInfoCards.leaderboard.features.1">Weekly Resets</Trans>
        ),
      },
      {
        icon: Calculator,
        text: (
          <Trans id="gameInfoCards.leaderboard.features.2">Play Points</Trans>
        ),
      },
      {
        icon: Crown,
        text: (
          <Trans id="gameInfoCards.leaderboard.features.3">
            Weekly Rewards
          </Trans>
        ),
      },
    ],
    rules: [
      <Trans id="gameInfoCards.leaderboard.rules.0" key="leaderboard-rule-0">
        Competition runs for exactly 7 days
      </Trans>,
      <Trans id="gameInfoCards.leaderboard.rules.1" key="leaderboard-rule-1">
        Points awarded scale with game mode house edge
      </Trans>,
      <Trans id="gameInfoCards.leaderboard.rules.2" key="leaderboard-rule-2">
        Higher risk games = more points potential
      </Trans>,
      <Trans id="gameInfoCards.leaderboard.rules.3" key="leaderboard-rule-3">
        Winner determined by total points accumulated
      </Trans>,
    ],
    pointSystem: [
      {
        name: (
          <Trans id="gameInfoCards.leaderboard.pointSystem.duration.name">
            Duration
          </Trans>
        ),
        text: (
          <Trans id="gameInfoCards.leaderboard.pointSystem.duration.text">
            7 Days, check timer for reset
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.leaderboard.pointSystem.scoring.name">
            Scoring
          </Trans>
        ),
        text: (
          <Trans id="gameInfoCards.leaderboard.pointSystem.scoring.text">
            The more you play, the more points you earn
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.leaderboard.pointSystem.victory.name">
            Victory
          </Trans>
        ),
        text: (
          <Trans id="gameInfoCards.leaderboard.pointSystem.victory.text">
            Highest point total wins
          </Trans>
        ),
      },
    ],
  },
  CHAT: {
    title: <Trans id="gameInfoCards.chat.title">Chat Rules</Trans>,
    className: "md:!max-w-[800px]",
    description: (
      <Trans id="gameInfoCards.chat.description">
        Ensure a positive and respectful environment for all users. Our chat
        system is designed to foster meaningful interactions while maintaining
        community standards. Follow these guidelines to keep conversations
        constructive and enjoyable for everyone.
      </Trans>
    ),
    features: [
      {
        icon: Shield,
        text: <Trans id="gameInfoCards.chat.features.1">24/7 Moderation</Trans>,
      },
      {
        icon: MessageCircle,
        text: (
          <Trans id="gameInfoCards.chat.features.2">Safe Environment</Trans>
        ),
      },
      {
        icon: Ban,
        text: <Trans id="gameInfoCards.chat.features.3">No-Spam Policy</Trans>,
      },
    ],
    categories: [
      {
        name: (
          <Trans id="gameInfoCards.chat.categories.generalConduct.name">
            General Conduct
          </Trans>
        ),
        description: (
          <Trans id="gameInfoCards.chat.categories.generalConduct.description">
            Basic rules for respectful communication
          </Trans>
        ),
        guidelines: (
          <Trans id="gameInfoCards.chat.categories.generalConduct.guidelines">
            No harassment, spam, or offensive content
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.chat.categories.scamPrevention.name">
            Scam Prevention
          </Trans>
        ),
        description: (
          <Trans id="gameInfoCards.chat.categories.scamPrevention.description">
            Tips to avoid scams and protect your account
          </Trans>
        ),
        guidelines: (
          <Trans id="gameInfoCards.chat.categories.scamPrevention.guidelines">
            Do not make trades outside the platform related to tips
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.chat.categories.support.name">Support</Trans>
        ),
        description: (
          <Trans id="gameInfoCards.chat.categories.support.description">
            Guidelines for seeking assistance
          </Trans>
        ),
        guidelines: (
          <Trans id="gameInfoCards.chat.categories.support.guidelines">
            Clear questions, patient communication
          </Trans>
        ),
      },
    ],
    rules: [
      <Trans id="gameInfoCards.chat.rules.0" key="chat-rule-0">
        Use appropriate language and maintain respectful communication at all
        times
      </Trans>,
      <Trans id="gameInfoCards.chat.rules.1" key="chat-rule-1">
        Do not share personal information or request private details from others
      </Trans>,
      <Trans id="gameInfoCards.chat.rules.2" key="chat-rule-2">
        Avoid spamming, excessive caps, or flooding the chat with repeated
        messages
      </Trans>,
      <Trans id="gameInfoCards.chat.rules.3" key="chat-rule-3">
        Report any suspicious behavior or rule violations to moderators
      </Trans>,
    ],
  },
  RAIN: {
    title: <Trans id="gameInfoCards.rain.title">Rain Tiers</Trans>,
    rainsPerHour: [
      {
        name: <Trans id="gameInfoCards.rain.rainsPerHour.0.name">0</Trans>,
        description: (
          <Trans id="gameInfoCards.rain.rainsPerHour.0.description">
            1 rain per 24 hrs
          </Trans>
        ),
      },
      {
        name: <Trans id="gameInfoCards.rain.rainsPerHour.1.name">0-30</Trans>,
        description: (
          <Trans id="gameInfoCards.rain.rainsPerHour.1.description">
            2 rains per 24 hrs
          </Trans>
        ),
      },
      {
        name: <Trans id="gameInfoCards.rain.rainsPerHour.2.name">30-100</Trans>,
        description: (
          <Trans id="gameInfoCards.rain.rainsPerHour.2.description">
            3 rains per 24 hrs
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.rain.rainsPerHour.3.name">Over 100</Trans>
        ),
        description: (
          <Trans id="gameInfoCards.rain.rainsPerHour.3.description">
            min 4 rains per 24 hrs
          </Trans>
        ),
      },
      {
        name: (
          <Trans id="gameInfoCards.rain.rainsPerHour.4.name">
            Each additional 100 deposited = +1 entry
          </Trans>
        ),
        description: "",
      },
    ],
  },
});

export { getGameInfoCards };
