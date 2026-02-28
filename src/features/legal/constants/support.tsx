import { Trans } from "@lingui/react/macro";
export interface SupportContentSection {
  title: string;
  content: {
    subtitle?: string;
    description?: React.ReactNode | string;
  }[];
}

export const SupportContent = [
  {
    title: "Common deposit issues",
    content: [
      {
        subtitle: "Common Steam Deposit issues",
        description: (
          <div>
            If you’re unable to deposit, it’s usually due to Steam settings or
            trade restrictions. <br />
            <br />
            Please check the following: <br />
            Your Steam inventory must be public, private inventories prevent us
            from sending trade offers. <br />
            Your trade link must be valid, an outdated or incorrect trade URL
            will cause deposits to fail. <br />
            Steam restrictions or cooldowns, recent password, email, or Steam
            Guard changes may temporarily block trades. <br />
            Item restrictions, some items cannot be deposited due to trade locks
            or market restrictions. <br />
            If everything looks correct and deposits still don’t work, contact
            support for further assistance.
          </div>
        ),
      },
      {
        subtitle: "Common Crypto Deposit issues",
        description: (
          <div>
            Crypto deposits can sometimes take longer than expected or fail due
            to network-related issues. Please review the information below
            before contacting support. <br />
            <br />
            Minimum deposit amount <br /> Please note that crypto deposits must
            meet the minimum amount requirement to be credited. <br />
            <br />
            Minimum deposit: 10 coins (10 ~ $6.10) <br />
            Deposits below the minimum amount will not be credited and result in
            a permanent loss of funds. Always make sure your deposit meets the
            minimum requirement before sending funds. <br />
            <br />
            When will my deposit be credited? <br />
            If you’ve made a crypto deposit and it hasn’t appeared in your
            balance yet, the most common reason is that the transaction is still
            waiting for network confirmations. Deposits are credited
            automatically once the required number of confirmations is reached.
            <br />
            <br />
            Wrong network used <br /> If funds were sent using an incorrect
            network, contact support as soon as possible with the transaction
            details. Please note that recovery is not guaranteed. <br />
            <br />
            You can check the progress of your transaction using the transaction
            ID (TXID) on the relevant blockchain explorer. <br />
            <br />
            Required network confirmations: <br />
            Bitcoin (BTC): 1-6 confirmations <br />
            Ethereum (ETH): 12-15 confirmations <br />
            Litecoin (LTC): 6 confirmations <br />
            Solana (SOL): 20+ confirmations <br />
            USDC (ERC20): 12-15 confirmations <br />
            <br />
            Once the transaction reaches the required confirmations, your
            deposit should be credited shortly. If your deposit has already
            reached the confirmation requirement and has still not been credited
            after 15 minutes, please open a support ticket and include your TXID
            so our team can review it.
          </div>
        ),
      },
    ],
  },

  {
    title: "How do I withdraw?",
    content: [
      {
        description: (
          <div>
            Withdrawing cryptocurrency from CSGODIAMONDS is simple. Follow the
            steps below to request a withdrawal and track its status.
          </div>
        ),
      },
      {
        subtitle: "Requesting a crypto withdrawal",
        description: (
          <div>
            Click the Withdraw button at the top of the website <br />
            <br />
            Select the Withdraw tab <br />
            Choose the cryptocurrency you want to withdraw
            <br />
            Enter your wallet address and the amount you wish to withdraw
            <br />
            Review the details carefully, then click Request Withdrawal
            <br />
            Once submitted, your withdrawal will be processed and sent to the
            provided address.
          </div>
        ),
      },
      {
        subtitle: "Important notes ",
        description: (
          <div>
            Always double-check your wallet address before submitting a
            withdrawal Crypto transactions are irreversible, and funds sent to
            an incorrect address cannot be recovered.
            <br />
            Withdrawal times may vary depending on network conditions and
            confirmation times.
          </div>
        ),
      },
    ],
  },
  {
    title: "How to contact support?",
    content: [
      {
        description: (
          <div>
            If you need help from our team, support is available 24/7 on our
            website
          </div>
        ),
      },
      {
        subtitle: "To contact support:",
        description: (
          <div>
            Click the support icon in the bottom-left corner of the site
            <br />
            A support chat window will open
            <br />
            Describe your issue or request in as much details as possible
            <br />
            Submit your message and wait for a response from our team
            <br />
            Our support staff will review your message and assist you as soon as
            possible.
          </div>
        ),
      },
      {
        subtitle: "Helpful information to include",
        description: (
          <div>
            To help us resolve your issue faster, please include:
            <br />
            <br />A clear explanation of the problem
            <br /> Any relevant screenshots or issues of details
          </div>
        ),
      },
    ],
  },
  {
    title: "How to deposit cryptocurrency?",
    content: [
      {
        description: (
          <div>
            To deposit to CSGODIAMONDS, click the green &quot;Deposit&quot;
            button at the top of the site.
            <br /> <br />
            You will then be presented with a modal with various deposit
            options. These include:
            <br /> <br />
            Bitcoin (BTC)
            <br />
            Ethereum (ETH) - (ERC-20 network only)
            <br />
            Litecoin (LTC)
            <br />
            Solana (SOL)
            <br />
            USDC (ERC20)
            <br /> <br />
            You then select the cryptocurrency you would like to deposit with.
            <br />
            You will then be presented with a modal <br />
            You can then copy your deposit addresses, head to your other wallet
            and send an amount of the cryptocurrency to it. <br /> <br />
            When you deposit please ensure you only deposit via the correct
            network as funds are generally unrecoverable if sent via the wrong
            network. If you&apos;re unsure, please don&apos;t hesitate to reach
            out to our 24/7 support team.
          </div>
        ),
      },
    ],
  },
  {
    title: "How to deposit skins?",
    content: [
      {
        description: (
          <div>
            Skin deposits on CSGODIAMONDS are completed through a secure trade
            system. This guide explains how to deposit skins and what to watch
            out for.
          </div>
        ),
      },
      {
        subtitle: "Depositing skins",
        description: (
          <div>
            Go to the Deposit section on the website
            <br />
            Select the type of skin deposit you want to make (CS:GO, Rust, or
            Dota 2)
            <br />
            Choose the skins you want to deposit from your Steam inventory
            <br />
            Confirm your selection
            <br />
            Accept the trade offer using the trade link provided on the site
            <br />
            Once the trade is accepted and confirmed, the deposit value will be
            credited to your CSGODIAMONDS balance.
          </div>
        ),
      },
      {
        subtitle: "Important things to know",
        description: (
          <div>
            Only tradable skins can be deposited <br />
            Skins with trade locks or restrictions cannot be used. <br />
            <br />
            Always accept trades through the site <br />
            Only accept trade offers opened via the CSGODIAMONDS platform. Do
            not accept random trade offers directly through Steam, as this may
            expose you to API scams.
          </div>
        ),
      },
    ],
  },
  {
    title: "How do we prove our games are fair?",
    content: [
      {
        description: (
          <div>
            CSGODIAMONDS uses a secure, randomly generated hashing system to
            ensure all game outcomes are fair and unpredictable.
            <br />
            Each game round is determined using randomly generated seeds. These
            seeds are combined to calculate the final outcome, ensuring that no
            one including the CSGODIAMONDS team can know or influence the result
            before the round ends.
            <br />
            This system ensures that all games on CSGODIAMONDS will always be
            provably fair.
          </div>
        ),
      },
      {
        subtitle: "How to verify games",
        description: (
          <div>
            CSGODIAMONDS uses a Provably Fair system that allows all game
            outcomes to be independently verified. <br />
            Each game mode has its own verification page, which can be accessed
            by scrolling to the bottom of the site and clicking Provably Fair.
            From there, you can switch between game modes such as Spin, Case
            Battles, Cases, Mines, and Upgrader.
          </div>
        ),
      },
      {
        subtitle: "Verification process",
        description: (
          <div>
            Each game uses a combination of:
            <br />
            A server-generated seed
            <br />
            A public or client-provided seed
            <br />
            Additional publicly verifiable data where applicable
            <br />
            <br />
            These values are combined to generate the final outcome of the game.
            The same values can be entered into the Provably Fair verification
            tool to confirm that the result was generated fairly.
          </div>
        ),
      },
      {
        subtitle: "Verifying different game modes",
        description: (
          <div>
            To verify a game outcome:
            <br />
            Open the Provably Fair page from the site footer
            <br />
            Select the relevant game mode tab (Spin, Case Battle, Case, Mines,
            or Upgrader)
            <br />
            Enter the required seed values shown for that round
            <br />
            Click the verification button to confirm the outcome
            <br />
            <br />
            Each game mode has its own verification inputs based on how the game
            is generated.
          </div>
        ),
      },
      {
        subtitle: "Viewing verification details",
        description: (
          <div>
            After a game or round has finished, you can view the verification
            details used to generate the outcome.
            <br />
            <br />
            Click the verification icon shown in the game interface once the
            round is completed. A window will open displaying the information
            used for that specific game.
          </div>
        ),
      },
    ],
  },
] as SupportContentSection[];
