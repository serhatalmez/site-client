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
        "border rounded-md text-white p-6 h-64 bg-center w-full min-w-[580px] max-md:min-w-[334px] max-md:h-48 ",
        `border-${color} `,
      )}
      style={{
        borderColor: color,
        backgroundImage: `url(${img})`,
        backgroundSize: "100%",
      }}
    >
      <p className="max-w-[280px] font-bebas-neue text-6xl font-medium uppercase [text-shadow:_0_0px_4px_rgb(0_0_0_/_80%)] max-md:max-w-none max-md:text-2xl">
        {title}
      </p>
      <p className="max-w-[350px] leading-tight [text-shadow:_0_0px_4px_rgb(0_0_0_/_60%)] max-md:max-w-[250px] max-md:text-sm">
        {content}
      </p>
    </div>
  );
};

export default AnnouncementBanner;
