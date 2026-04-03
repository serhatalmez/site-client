import type { SortingState } from "@tanstack/react-table";

import {
  getBattleHistory,
  getCaseHistory,
  getDiceHistory,
  getMinesHistory,
  getRouletteHistory,
  getUpgraderHistory,
} from "@/features/fairness/domains";
import type { APIResponse } from "@/types/api";

import type { GameHistory } from "../page";

interface Verifier {
  title: string;
  description: string;
  iframe: string;
  history: (
    page: number,
    pageSize: number,
    sortFields?: SortingState,
  ) => Promise<APIResponse<GameHistory>>;
}

const verifiers: Verifier[] = [
  {
    title: "Spin",
    description: `Our spin game uses a combination of server-generated randomness and public blockchain data to ensure fair and verifiable outcomes.<br /><br />
When a new round starts, our server creates a random seed. We immediately create a hash of this seed and share it publicly. This hash acts like a fingerprint of our secret seed.<br /><br />
Next, we wait for the next block on the EOS blockchain. The hash of this block becomes our public seed. We combine our secret server seed with this public blockchain data to generate the final random number for the roulette spin.<br /><br />
In our spin game:<br />
• Number 0 is gold <br />
• Numbers 1 to 7 are T<br />
• Numbers 8 to 14 are CT<br />
• Number 15 is BAIT and T<br />
• Number 16 is BAIT and CT<br />

Note: The BAIT dual classification system (T or CT) takes effect after May 27, 2025.`,

    iframe:
      '<iframe  scrolling="no" title="Untitled" src="https://codepen.io/zntj/embed/RwXKVNZ?default-tab=js%2Cresult&theme-id=dark" loading="lazy">\
</iframe>',
    history: getRouletteHistory,
  },
 {
    title: "Case Battle",
    description: `Our Case Battle game ensures fairness by using a combination of server-generated randomness and public blockchain data.<br /><br />
When a new round starts, our server creates a random seed and immediately creates a hash of this seed, sharing it publicly. This hash acts like a fingerprint of our secret seed.<br /><br />
We then wait for the next block on the EOS blockchain. The hash of this block becomes our public seed. We combine our secret server seed with this public blockchain data to generate the final random number for the Case drop.<br /><br />`,
    iframe:
      "<iframe src='https://codepen.io/ViksyA/embed/raxBgKG?default-tab=html%2Cresult&theme-id=dark' </iframe>",
    history: getBattleHistory,
  },
  {
    title: "Case",
    description: `Our Case game ensures fairness by using a combination of server-generated randomness and chosen client seed.<br /><br />
    This combination value is used to determine the skin that the player will receive from the case by using ticket values. Example: In a case, there is a skin with a 5% odd, and the tickets would be from 0 to 5000, being the total case a range from 0 to 100000. If the winner ticket is 200 the player would win said skin.<br /><br />
    If you see a red Server Seed in the table below, it's in hashed form. To view the unhashed version, visit your profile and change your client seed.<br /><br />`,
    iframe:
      "<iframe src='https://codepen.io/zntj/embed/GgRgOBG?default-tab=html%2Cresult&theme-id=dark' </iframe>",
    history: getCaseHistory,
  },
  {
    title: "Mines",
    description: `Our Mines game ensures fairness by using a combination of server-generated randomness and client seed.<br /><br />
   We combine our secret server seed with your public seed to generate the Mines game.<br /><br />
  This is used to determine the position of  the mines, which is then used to calculate the payout based on the number of mines selected by the player.<br /><br />
  In our Mines game:<br /> 
  • The player selects a number of mines to avoid.<br />
  • The game reveals tiles one by one, and if a mine is hit, the game ends.<br />
  • If no mine is hit, the player can cash out at any time for a multiplier based on the number of tiles revealed.<br />
  • The multiplier increases with each tile revealed, but the risk of hitting a mine also increases.<br /><br />
  
  If you see a red Server Seed in the table below, it's in hashed form. To view the unhashed version, visit your profile and change your client seed.<br /><br />`,
    iframe:
      "<iframe src='https://codepen.io/zntj/embed/MYWYaRy?default-tab=html%2Cresult&theme-id=dark' </iframe>",
    history: getMinesHistory,
  },
  {
    title: "Upgrader",
    description: `Our Upgrader game is provably fair. Each result is derived from your client-controlled seed and our server seed using an HMAC-based RNG. You can independently recompute every result after the server seed is revealed.<br /><br />

<strong>Seed components</strong><br />
• <strong>Server Seed</strong>: Securely generated and kept secret until rotation (shown as a SHA‑256 hash beforehand).<br />
• <strong>Client Seed</strong>: Chosen by you (public).<br />
• <strong>Nonce</strong>: Starts at 1 and increases by 1 for each bet within the same seed pair.<br />
• <strong>Minimum and maximum ticket</strong>: Related to where you rotate the wheel during the game. You can confirm this values under the percentage indicator<br /><br />

<strong>Payouts</strong><br />
• On win: payout = playAmount × multiplier.<br />
• On loss: your playAmount is lost.<br /><br />

<strong>Verification</strong><br />
If the Server Seed appears in red in the table, it’s shown as a hash; reveal the unhashed Server Seed by rotating your seed pair (change your client seed on your profile).<br />`,
    iframe:
      "<iframe src='https://codepen.io/zntj/embed/myeXqgd?default-tab=html%2Cresult&theme-id=dark' </iframe>",
    history: getUpgraderHistory,
  },
  {
    title: "Dice",
    description: `Our Dice game ensures fairness by using a combination of server-generated randomness and chosen client seed.<br /><br />
    We combine our secret server seed with your client seed to generate a fair and verifiable random number for each roll.<br /><br />
    In our Dice game:<br />
    • A random number from 0.00 to 99.99 is generated.<br />
    • If the rolled number falls within your selected target range, you win the corresponding payout multiplier.<br /><br />
    If you see a red Server Seed in the table below, it's in hashed form. To view the unhashed version, visit your profile and change your client seed.<br /><br />`,
    iframe:
      "<iframe src='https://codepen.io/zntj/embed/azZeNJP?default-tab=html%2Cresult&theme-id=dark'></iframe>",
    history: getDiceHistory,
  },
];

export { verifiers };
