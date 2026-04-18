import { msg } from "@lingui/core/macro";

export const questions = [
  {
    title: msg`How do we prove our games are fair?`,
    answer: msg`CSGODiamonds uses a secure, randomly generated hash to make all the gamemodes fair. The CSGODiamonds system is designed so nobody can know or obtain the outcome of a game and or games before the round has ended.
Games are determined by two randomly generated seeds that when combined decide the outcome for the game / round.
No one at the CSGODiamonds team know the outcome of the games before the round has come to an end. The system will always be provably fair.`,
  },
  {
    title: msg`Why can't I deposit?`,
    answer: msg`Please make sure that your steam profile is public and that your trade link is updated and valid. if this does not work and you are still having problems, contact one of our staff in the CSGODiamonds discord by going to the #support tab and clicking "create a ticket", within the ticket you have created, please post the following so a member of staff can help you straight away:
Steam profile link / Steam ID 64 - and a detailed explanation of the problem and what has occurred.`,
  },
  {
    title: msg`I deposited items but I was not credited?`,
    answer: msg`If you have deposited items or currency to obtain site tokens and have not received them, please create a support ticket with our 24/7 live support agents or contact CSGODiamonds at support@csgodiamonds, describe the situation in the ticket and provide all proof and knowledge, wether this be receipts or recent trades. Please make sure to include your steam ID 64 or steam profile link so that the staff knows which account is having troubles and can fund you the missing tokens.`,
  },
  {
    title: msg`Why can't I claim rain or redeem a code?`,
    answer: msg`This may be due to having a private steam profile or not having completed KYC verification, If the problem still persists make sure to contact our live support or at support@csgodiamonds.com`,
  },
  {
    title: msg`How to contact support?`,
    answer: msg`To contact the CSGODiamonds staff / support find the support section in the left-sidebar and create a support ticket with our 24/7 live support agents or contact CSGODiamonds at support@csgodiamonds`,
  },
  {
    title: msg`How do I mute sounds?`,
    answer: msg`There is an option to mute sounds or turn them slightly down in the profile page > settings.
If you cannot find how to do this, you can right click the domain header where it says (CSGODiamonds) and look for "mute site"`,
  },
  {
    title: msg`What is a bug bounty?`,
    answer: msg`A bug bounty is a reward offered to individuals for reporting bugs, especially those related to security vulnerabilities, in our system. This helps us improve the security and reliability of our platform.`,
  },
  {
    title: msg`How do I report a bug?`,
    answer: msg`To report a bug, please join the CSGODiamonds discord and create a ticket. Provide a detailed description of the bug, steps to reproduce it, and any relevant screenshots or video recordings.`,
  },
  {
    title: msg`What kind of bugs are eligible for a bounty?`,
    answer: msg`Bugs that affect the security, stability, or functionality of our platform are eligible for a bounty. This includes but is not limited to security vulnerabilities, exploits, and critical functionality issues.`,
  },
  {
    title: msg`How are bounties rewarded?`,
    answer: msg`Bounties are rewarded based on the severity and impact of the reported bug. Rewards can range from site tokens to monetary compensation. The exact reward will be determined by our team after evaluating the bug.`,
  },
  {
    title: msg`How long does it take to receive a bounty?`,
    answer: msg`The time to receive a bounty can vary depending on the complexity of the bug and the verification process. Our team will review the report and, if valid, process the reward as quickly as possible.`,
  },
  {
    title: msg`Can I report bugs anonymously?`,
    answer: msg`Yes, you can report bugs anonymously. However, providing contact information can help us follow up with you for more details and ensure you receive the appropriate reward.`,
  },
  {
    title: msg`Why is there a 2% fee on some crypto withdrawals?`,
    answer: msg`A 2% conversion fee applies when you withdraw using a different cryptocurrency than the one you deposited with. For example, if you deposited Bitcoin and withdraw Ethereum, the portion of your balance that came from cross-crypto deposits will incur a 2% fee. This fee does not apply to the portion of your balance that was deposited using the same cryptocurrency you are withdrawing with.`,
  },
  {
    title: msg`How do I avoid the 2% crypto withdrawal fee?`,
    answer: msg`To avoid the fee entirely, simply withdraw using the same cryptocurrency you deposited with. Your fee-free amount shown in the withdrawal window reflects exactly how much you can withdraw without any conversion fee.`,
  },
  {
    title: msg`How do I clear my uncleared balance and remove the withdrawal fee?`,
    answer: msg`Your uncleared balance is the portion of your funds deposited via a different cryptocurrency. To clear it and remove the fee, you need to wager 4x the uncleared amount. For example, if your uncleared balance is 100 coins, wagering 400 coins will fully clear it. Once cleared, you can withdraw that balance with no fee regardless of which crypto you choose.`,
  },
];
