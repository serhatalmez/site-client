interface Verifier {
  title: string;
  description: string;
  iframe: string;
}

const verifiers: Verifier[] = [
  {
    title: "Roulette Verifier",
    description: `Our roulette game uses a combination of server-generated randomness and public blockchain data to ensure fair and verifiable outcomes.<br /><br />
When a new round starts, our server creates a random seed. We immediately create a hash of this seed and share it publicly. This hash acts like a fingerprint of our secret seed.<br /><br />
Next, we wait for the next block on the EOS blockchain. The hash of this block becomes our public seed. We combine our secret server seed with this public blockchain data to generate the final random number for the roulette spin.<br /><br />
In our roulette game:<br />
• Number 0 is gold <br />
• Numbers 1 to 7 are red<br />
• Numbers 8 to 14 are black<br />`,
    iframe:
      '<iframe  scrolling="no" title="Untitled" src="https://codepen.io/zntj/embed/RwXKVNZ?default-tab=js%2Cresult&theme-id=dark" loading="lazy">\
</iframe>',
  },
  {
    title: "Plinko Verifier",
    description: `Our Plinko game ensures fairness by using a combination of server-generated randomness and chosen client seed.<br /><br />
When a new round starts, our server creates a random seed receives the set client seed. We combine our secret server seed with this public seed to generate the final random number for the Plinko drop.<br /><br />
In our Plinko game:<br />
• The ball can land in any of the slots, each with a different payout.`,
    iframe:
      '<iframe  scrolling="no" title="Untitled" src="https://codepen.io/zntj/embed/GRVWWVm?default-tab=js%2Cresult&theme-id=dark"  loading="lazy">\
</iframe>',
  },
  {
    title: "Crash Verifier",
    description: `Our Crash Battle game ensures fairness by using a combination of server-generated randomness and public blockchain data.<br /><br />
When a new round starts, our server creates a random seed and immediately creates a hash of this seed, sharing it publicly. This hash acts like a fingerprint of our secret seed.<br /><br />
We then wait for the next block on the EOS blockchain. The hash of this block becomes our public seed. We combine our secret server seed with this public blockchain data to generate the final random number for the Crash Multiplier.<br /><br />`,
    iframe:
      "<iframe src='https://codepen.io/zntj/embed/jOgBwZq?default-tab=js%2Cresult&theme-id=dark'></iframe>",
  },
  {
    title: "Cases Verifier",
    description: `Our Case Battle game ensures fairness by using a combination of server-generated randomness and public blockchain data.<br /><br />
When a new round starts, our server creates a random seed and immediately creates a hash of this seed, sharing it publicly. This hash acts like a fingerprint of our secret seed.<br /><br />
We then wait for the next block on the EOS blockchain. The hash of this block becomes our public seed. We combine our secret server seed with this public blockchain data to generate the final random number for the Case drop.<br /><br />`,
    iframe:
      "<iframe src='https://codepen.io/zntj/embed/zYgwooV?default-tab=html%2Cresult&theme-id=dark' </iframe>",
  },
];

export { verifiers };
