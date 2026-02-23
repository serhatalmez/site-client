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
    <div className="relative flex size-full flex-col justify-between rounded-xl bg-light-5 px-6 py-5">
      <Button onClick={handleRewardsClick} className="absolute right-6 top-5">
        <Trans id="landing.profile.rewards.button">Rewards</Trans>
      </Button>
      <div className="flex items-center justify-between">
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
            <p className="text-lg font-bold text-light-1">{user.username}</p>
            <LevelArea
              level={user.currentLevel.level}
              rank={user.currentLevel.tier}
              className="-ml-1.5 w-fit !p-0"
              showLevel
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <p className="text-[10px] font-semibold uppercase text-light-4">
            <Trans id="landing.profile.your_progress">Your Progress</Trans>
          </p>
          <p className="text-sm font-bold text-light-1">
            {xpProgress.toFixed(2)}%
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-1.5"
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
              className="text-xs font-semibold text-white"
              style={{
                color: rankToColor(user.currentLevel.tier),
              }}
            >
              {user.currentLevel.tier}
            </p>
          </div>
          <div className="flex h-2.5 w-full rounded-lg bg-dark-2">
            <div
              className="h-2.5 rounded-lg bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)]"
              style={{ width: `${xpProgress}%` }}
            ></div>
          </div>
          <div
            className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-1.5"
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
              className="text-xs font-semibold text-white"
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
