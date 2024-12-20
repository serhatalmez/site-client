import { motion } from "framer-motion";
import React from "react";

interface UserOptionsProps {
  isExpanded: boolean;
  onOptionClick: (option: string) => void;
}

const UserOptions: React.FC<UserOptionsProps> = React.memo(
  ({ isExpanded, onOptionClick }) => {
    if (!isExpanded) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute -bottom-24 left-0 z-10 flex h-24 w-full flex-col items-start gap-1 rounded-md border border-gray-main bg-gray-main p-2"
      >
        {["Block", "Tip"].map((option) => (
          <button
            key={option}
            className="text-md text-gray-400 transition-colors duration-200 hover:text-red-500"
            onClick={() => onOptionClick(option)}
          >
            {option}
          </button>
        ))}
      </motion.div>
    );
  },
);

UserOptions.displayName = "UserOptions";

export { UserOptions };
