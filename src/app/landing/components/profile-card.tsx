import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { levelData } from "@/features/app/constants/level";
import { IMinUser } from "@/features/user/types";
import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import { useRouter } from "next/navigation";
interface ProfileCardProps {
  user: IMinUser;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  const router = useRouter();

  const handleRewardsClick = () => {
    router.push("/rewards");
  };

  const nextRewardLevel = levelData.find(
    (level) => level.Level === user.currentLevel.Level + 1,
  );

  const xpProgress = nextRewardLevel
    ? ((user.xp - user.currentLevel.XP) /
        (nextRewardLevel.XP - user.currentLevel.XP)) *
      100
    : 100;

  return (
    <div className="relative flex flex-col justify-between w-full h-full py-5 px-6 rounded-xl bg-light-5 border border-white/10">
      <Button onClick={handleRewardsClick} className="absolute top-5 right-6">
        <Trans id="landing.profile.rewards.button">Rewards</Trans>
      </Button>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="flex size-14 min-h-14 min-w-14 items-center justify-center">
            <div className="relative flex size-14 items-center justify-center">
              <div className="absolute left-0 top-0 size-14 rounded-full border border-green-5 opacity-10"></div>
              <div className="relative z-50 flex size-11 items-center justify-center rounded-full border-2 border-green-5">
                <div className="absolute left-1.5 top-1.5 size-7 rounded-full bg-green-5 blur-md"></div>
                <Image
                  width={48}
                  height={48}
                  src={user.avatar}
                  alt="User Avatar"
                  className="z-50 rounded-full"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <p className="font-bold text-lg text-light-1">{user.username}</p>
            <LevelArea
              level={user.currentLevel.Level}
              rank={user.currentLevel.Tier}
              className="!p-0 w-fit -ml-1.5"
              showLevel
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <p className="uppercase text-[10px] text-light-4 font-semibold">
            <Trans id="landing.profile.your_progress">Your Progress</Trans>
          </p>
          <p className="font-bold text-light-1 text-sm">
            {xpProgress.toFixed(2)}%
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-2 py-1.5 bg-white/20 rounded-full">
            <LevelArea
              level={user.currentLevel.Level}
              rank={user.currentLevel.Tier}
              size="md"
            />
            <p className="text-xs text-white font-semibold">
              {user.currentLevel.Tier}
            </p>
          </div>
          <div className="flex rounded-lg bg-dark-2 h-2.5 w-full">
            <div
              className="rounded-lg bg-white h-2.5 shadow-[0_0_10px_rgba(255,255,255,0.6)]"
              style={{ width: `${xpProgress}%` }}
            ></div>
          </div>
          <div className="flex items-center gap-1 px-2 py-1.5 bg-white/20 rounded-full">
            <LevelArea
              level={
                nextRewardLevel
                  ? nextRewardLevel.Level
                  : user.currentLevel.Level
              }
              rank={
                nextRewardLevel ? nextRewardLevel.Tier : user.currentLevel.Tier
              }
              size="md"
            />
            <p className="text-xs text-white font-semibold">
              {nextRewardLevel ? nextRewardLevel.Tier : user.currentLevel.Tier}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
