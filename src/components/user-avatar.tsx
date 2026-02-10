import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "facehash";

interface UserAvatarProps {
  imageSrc?: string;
  alt?: string;
  size?: number;
  rounded?: string;
  borderColor?: string;
  className?: string;
  facehashSize?: number;
}

const UserAvatar = ({
  imageSrc,
  alt = "User Avatar",
  size = 32,
  rounded = "md",
  borderColor,
  className,
  facehashSize,
}: UserAvatarProps) => {
  console.log("UserAvatar imageSrc:", imageSrc);
  const imageSrcWithFallback =
    imageSrc === "https://cdn.csgold.bet/assets/default_avatar.webp"
      ? undefined
      : imageSrc;
  return (
    <Avatar
      style={{
        width: size,
        height: size,
      }}
      className={cn(
        "overflow-hidden cursor-pointer select-none",
        borderColor && `border border-${borderColor}`,
        rounded ? `rounded-${rounded}` : "rounded-md",
        className,
      )}
    >
      <AvatarImage
        src={imageSrcWithFallback}
        alt={alt}
        width={size}
        height={size}
      />
      <AvatarFallback
        name={alt}
        facehashProps={{
          variant: "solid",
          intensity3d: "medium",
          size: facehashSize || size,
        }}
      />
    </Avatar>
  );
};

export default UserAvatar;
