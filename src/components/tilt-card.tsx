import { animate, motion, useMotionValue, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
}

const TiltCard: React.FC<TiltCardProps> = ({ children }) => {
  const xMotion = useMotionValue(0);
  const yMotion = useMotionValue(0);

  const rotateXTransform = useTransform(xMotion, [-100, 100], [-10, 10]);
  const rotateYTransform = useTransform(yMotion, [-100, 100], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const middleX = rect.left + rect.width / 2;
    const middleY = rect.top + rect.height / 2;

    const x = ((e.clientX - middleX) / (rect.height / 2)) * 100;
    const y = ((e.clientY - middleY) / (rect.width / 2)) * 100;

    xMotion.set(x);
    yMotion.set(y);
  };

  const handleMouseLeave = () => {
    // Animate back to zero with an ease-out effect
    xMotion.stop(); // Stop any ongoing animations
    yMotion.stop();
    animate(xMotion, 0, { duration: 0.3, ease: "easeOut" });
    animate(yMotion, 0, { duration: 0.3, ease: "easeOut" });
  };
  return (
    <motion.div
      className="h-[234px] w-[172px] rounded-lg"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
      }}
    >
      <motion.div
        style={{
          rotateX: rotateXTransform,
          rotateY: rotateYTransform,
          transformStyle: "preserve-3d",
        }}
        className="size-full rounded-md"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default TiltCard;
