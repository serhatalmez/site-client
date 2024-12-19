import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";

const RewardsLoggedOut = () => {
  return (
    <div className="flex size-full items-center justify-center">
      <div className="main-padding mt-4 flex size-full flex-col gap-12 text-white">
        <div className="flex flex-col gap-6">
          <div className="text-2xl font-semibold">
            Enjoy Premier Rewards at CSGOLD!
          </div>
          <div className="text-lg leading-5 text-white/50 lg:w-1/2">
            Tailored to suit players of all types, our program allows you to
            progress through levels and unlock daily, weekly, and monthly
            chests, while earning gems to access exclusive rewards.
          </div>
          <Button
            className="w-fit"
            size="md"
            onClick={() =>
              window
                .open(
                  `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                  "_self",
                )
                ?.focus()
            }
          >
            Get Started
          </Button>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2 text-2xl font-semibold">
            <Icons.Rank className="mt-1" />
            <div>Ranking System</div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-4 ">
            <div className="flex size-full flex-col gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <div className="flex w-full flex-col items-center gap-2">
                <div className="flex w-full items-center gap-2">
                  <Image
                    src={`/assets/v2/ICONS/gladiator.webp`}
                    alt=""
                    width={26}
                    height={30}
                    className="h-14 w-12"
                  />
                  <span className="text-lg font-medium">Gladiator</span>
                </div>
                <div className="flex w-full flex-col gap-0.5">
                  <div className="flex w-full items-center gap-2">
                    <Icons.Coin className="text-2xl" />
                    <span className="text-xl font-semibold">25</span>
                  </div>
                  <div className="text-white/50">Wager Amount</div>
                </div>
              </div>
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
              </div>
            </div>
            <div className="flex size-full flex-col gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <div className="flex w-full flex-col items-center gap-2">
                <div className="flex w-full items-center gap-2">
                  <Image
                    src={`/assets/v2/ICONS/archer.webp`}
                    alt=""
                    width={26}
                    height={30}
                    className="h-14 w-12"
                  />
                  <span className="text-lg font-medium">Archer</span>
                </div>
                <div className="flex w-full flex-col gap-0.5">
                  <div className="flex w-full items-center gap-2">
                    <Icons.Coin className="text-2xl" />
                    <span className="text-xl font-semibold">25</span>
                  </div>
                  <div className="text-white/50">Wager Amount</div>
                </div>
              </div>
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
              </div>
            </div>
            <div className="flex size-full flex-col gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <div className="flex w-full flex-col items-center gap-2">
                <div className="flex w-full items-center gap-2">
                  <Image
                    src={`/assets/v2/ICONS/centurion.webp`}
                    alt=""
                    width={26}
                    height={30}
                    className="h-14 w-12"
                  />
                  <span className="text-lg font-medium">Centurion</span>
                </div>
                <div className="flex w-full flex-col gap-0.5">
                  <div className="flex w-full items-center gap-2">
                    <Icons.Coin className="text-2xl" />
                    <span className="text-xl font-semibold">25</span>
                  </div>
                  <div className="text-white/50">Wager Amount</div>
                </div>
              </div>
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
              </div>
            </div>
            <div className="flex size-full flex-col gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <div className="flex w-full flex-col items-center gap-2">
                <div className="flex w-full items-center gap-2">
                  <Image
                    src={`/assets/v2/ICONS/senator.webp`}
                    alt=""
                    width={26}
                    height={30}
                    className="h-14 w-12"
                  />
                  <span className="text-lg font-medium">Senator</span>
                </div>
                <div className="flex w-full flex-col gap-0.5">
                  <div className="flex w-full items-center gap-2">
                    <Icons.Coin className="text-2xl" />
                    <span className="text-xl font-semibold">25</span>
                  </div>
                  <div className="text-white/50">Wager Amount</div>
                </div>
              </div>
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icons.Checkbox className="text-xl text-gold-main" />
                  <span className="text-sm font-medium">Lorem Ipsum</span>
                  <Icons.Info className="text-white/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2 text-2xl font-semibold">
            <Icons.Rank className="mt-1" />
            <div>The Advantages</div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex size-full items-center gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white">Lorem Ipsum</div>
                <div className="text-sm text-white/50">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Vestibulum nec dolor et mi euismod pharetra sit amet vel diam.
                  Cras non sollicitudin mauris.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white">Lorem Ipsum</div>
                <div className="text-sm text-white/50">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Vestibulum nec dolor et mi euismod pharetra sit amet vel diam.
                  Cras non sollicitudin mauris.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white">Lorem Ipsum</div>
                <div className="text-sm text-white/50">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Vestibulum nec dolor et mi euismod pharetra sit amet vel diam.
                  Cras non sollicitudin mauris.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 border border-gray-secondary bg-dark-secondary px-6 py-5">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white">Lorem Ipsum</div>
                <div className="text-sm text-white/50">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Vestibulum nec dolor et mi euismod pharetra sit amet vel diam.
                  Cras non sollicitudin mauris.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RewardsLoggedOut;
