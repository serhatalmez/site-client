import React from "react";
import { twMerge } from "tailwind-merge";

interface AnnouncementBannerProps {
  title: string;
  content: string;
  color: string; // Assuming this is a color name or hex code that Tailwind understands
  img: string;
}

const AnnouncementBanner: React.FC<AnnouncementBannerProps> = ({
  title,
  content,
  color,
  img,
}) => {
  // Convert the color prop to a Tailwind class for border color

  return (
    <div
      className={twMerge(
        "border rounded-md text-white p-6  h-64 bg-center w-full min-w-[580px] max-md:min-w-[334px] max-md:h-48 ",
        `border-${color} `,
      )}
      style={{ borderColor: color, backgroundImage: `url(${img})` }}
    >
      <p className="max-w-[270px] text-4xl font-bold uppercase max-md:max-w-none max-md:text-2xl">
        {title}
      </p>
      <p className="mt-4 max-w-[370px] font-medium max-md:max-w-[250px] max-md:text-sm">
        {content}
      </p>
    </div>
  );
};

export default AnnouncementBanner;
