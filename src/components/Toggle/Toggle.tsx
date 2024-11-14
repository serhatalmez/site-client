"use client";

import "./Toggle.scss";

import { twMerge } from "tailwind-merge";

import { Button } from "@/components/Button";

const Toggle: React.FC<{
  toggle: boolean;
  className?: string;
  title?: string;
  handleToggle: () => void;
}> = ({ toggle, className, title, handleToggle }) => {
  return (
    <Button className={twMerge("toggle", className)} onClick={handleToggle}>
      {!title && (toggle ? "ON" : "OFF")}
      {title && <span className="whitespace-nowrap">{title}</span>}
      <div className={`switch ${toggle && "active"}`}>
        <span />
      </div>
    </Button>
  );
};

export { Toggle };
