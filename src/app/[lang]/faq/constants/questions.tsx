import { Trans } from "@lingui/react/macro";

export const questions = [
  {
    title: (
      <Trans id="faq.question.1">How do we prove our games are fair?</Trans>
    ),
    answer: (
      <Trans id="faq.answer.1">
        CSGold uses a secure, randomly generated hash to make all the gamemodes
        fair. The CSGold system is designed so nobody can know or obtain the
        outcome of a game and or games before the round has ended.
        <br />
        Games are determined by two randomly generated seeds that when combined
        decide the outcome for the game / round.
        <br />
        No one at the CSGold team know the outcome of the games before the round
        has come to an end. The system will always be provably fair.
      </Trans>
    ),
  },
  {
    title: <Trans id="faq.question.2">Why can&apos;t I deposit?</Trans>,
    answer: (
      <Trans id="faq.answer.2">
        Please make sure that your steam profile is public and that your trade
        link is updated and valid. if this does not work and you are still
        having problems, contact one of our staff in the CSGold discord by going
        to the #support tab and clicking &quot;create a ticket&quot;, within the
        ticket you have created, please post the following so a member of staff
        can help you straight away: <br />
        Steam profile link / Steam ID 64 - and a detailed explanation of the
        problem and what has occured.
      </Trans>
    ),
  },
  {
    title: (
      <Trans id="faq.question.3">
        I deposited items but I was not credited?
      </Trans>
    ),
    answer: (
      <Trans id="faq.answer.3">
        If you have deposited items or currency to obtain site tokens and have
        not recieved them, please create a support ticket on the CSGold discord
        in #support, describe the situation in the ticket and provide all proof
        and knowladge, wether this be recipts or recent trades. Please make sure
        to include your steam ID 64 or steam profile link so that the staff
        knows which account is having troubles and can fund you the missing
        tokens.
      </Trans>
    ),
  },
  {
    title: (
      <Trans id="faq.question.4">
        Why can&apos;t I claim faucet or redeem a code?
      </Trans>
    ),
    answer: (
      <Trans id="faq.answer.4">
        This may be due to having a private steam profile or not owning rust, it
        could also be that you do not have #CSGold in your steam name. once you
        have updated your steam name, make sure to log out of the site (found in
        the profile tab) and log back in. If the problem still remains, please
        create a ticket on the CSGold discord in #support
      </Trans>
    ),
  },
  {
    title: <Trans id="faq.question.5">How to contact support?</Trans>,
    answer: (
      <Trans id="faq.answer.5">
        To contact the CSGold staff / support. please join the CSGold discord
        (click the icon bottom left of chat to join) and create a ticket in the
        #support tab, a member of staff will be there to assist you with your
        question ASAP.
      </Trans>
    ),
  },
  {
    title: <Trans id="faq.question.6">How do I mute sounds?</Trans>,
    answer: (
      <Trans id="faq.answer.6">
        There is an option to mute sounds or turn them slightly down in the
        profile page &gt; settings.
        <br />
        If you cannot find how to do this, you can right click the domain header
        where it says (CSGold) and look for &quot;mute site&quot;
      </Trans>
    ),
  },
  {
    title: <Trans id="faq.question.7">What is a bug bounty?</Trans>,
    answer: (
      <Trans id="faq.answer.7">
        A bug bounty is a reward offered to individuals for reporting bugs,
        especially those related to security vulnerabilities, in our system.
        This helps us improve the security and reliability of our platform.
      </Trans>
    ),
  },
  {
    title: <Trans id="faq.question.8">How do I report a bug?</Trans>,
    answer: (
      <Trans id="faq.answer.8">
        To report a bug, please join the CSGold discord and create a ticket.
        Provide a detailed description of the bug, steps to reproduce it, and
        any relevant screenshots or video recordings.
      </Trans>
    ),
  },
  {
    title: (
      <Trans id="faq.question.9">
        What kind of bugs are eligible for a bounty?
      </Trans>
    ),
    answer: (
      <Trans id="faq.answer.9">
        Bugs that affect the security, stability, or functionality of our
        platform are eligible for a bounty. This includes but is not limited to
        security vulnerabilities, exploits, and critical functionality issues.
      </Trans>
    ),
  },
  {
    title: <Trans id="faq.question.10">How are bounties rewarded?</Trans>,
    answer: (
      <Trans id="faq.answer.10">
        Bounties are rewarded based on the severity and impact of the reported
        bug. Rewards can range from site tokens to monetary compensation. The
        exact reward will be determined by our team after evaluating the bug.
      </Trans>
    ),
  },
  {
    title: (
      <Trans id="faq.question.11">
        How long does it take to receive a bounty?
      </Trans>
    ),
    answer: (
      <Trans id="faq.answer.11">
        The time to receive a bounty can vary depending on the complexity of the
        bug and the verification process. Our team will review the report and,
        if valid, process the reward as quickly as possible.
      </Trans>
    ),
  },
  {
    title: <Trans id="faq.question.12">Can I report bugs anonymously?</Trans>,
    answer: (
      <Trans id="faq.answer.12">
        Yes, you can report bugs anonymously. However, providing contact
        information can help us follow up with you for more details and ensure
        you receive the appropriate reward.
      </Trans>
    ),
  },
];
