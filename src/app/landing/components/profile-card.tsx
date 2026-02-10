import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/user-avatar";
import { levelData } from "@/features/app/constants/level";
import { IMinUser } from "@/features/user/types";
import { rankToColor } from "@/utils/role-to-color";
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
    (level) => level.level === user.currentLevel.level + 1,
  );

  const xpProgress = nextRewardLevel
    ? ((user.xp - user.currentLevel.xp) /
        (nextRewardLevel.xp - user.currentLevel.xp)) *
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
                <UserAvatar
                  size={36}
                  imageSrc={user.avatar}
                  alt="User Avatar"
                  className="z-50 rounded-full"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <p className="font-bold text-lg text-light-1">{user.username}</p>
            <LevelArea
              level={user.currentLevel.level}
              rank={user.currentLevel.tier}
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
          <div
            className="flex items-center gap-1 px-2 py-1.5 bg-white/20 rounded-full"
            style={{
              backgroundColor: rankToColor(user.currentLevel.tier) + "33",
            }}
          >
            <LevelArea
              level={user.currentLevel.level}
              rank={user.currentLevel.tier}
              size="md"
            />
            <p
              className="text-xs text-white font-semibold"
              style={{
                color: rankToColor(user.currentLevel.tier),
              }}
            >
              {user.currentLevel.tier}
            </p>
          </div>
          <div className="flex rounded-lg bg-dark-2 h-2.5 w-full">
            <div
              className="rounded-lg bg-white h-2.5 shadow-[0_0_10px_rgba(255,255,255,0.6)]"
              style={{ width: `${xpProgress}%` }}
            ></div>
          </div>
          <div
            className="flex items-center gap-1 px-2 py-1.5 bg-white/20 rounded-full"
            style={{
              backgroundColor: nextRewardLevel
                ? rankToColor(nextRewardLevel.tier) + "33"
                : rankToColor(user.currentLevel.tier) + "33",
            }}
          >
            <LevelArea
              level={
                nextRewardLevel
                  ? nextRewardLevel.level
                  : user.currentLevel.level
              }
              rank={
                nextRewardLevel ? nextRewardLevel.tier : user.currentLevel.tier
              }
              size="md"
            />
            <p
              className="text-xs text-white font-semibold"
              style={{
                color: rankToColor(
                  nextRewardLevel
                    ? nextRewardLevel.tier
                    : user.currentLevel.tier,
                ),
              }}
            >
              {nextRewardLevel ? nextRewardLevel.tier : user.currentLevel.tier}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
