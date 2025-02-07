import { animate, motion, useMotionValue, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  color: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, color }) => {
  const xMotion = useMotionValue(0);
  const yMotion = useMotionValue(0);

  const rotateXTransform = useTransform(xMotion, [-100, 100], [-5, 5]);
  const rotateYTransform = useTransform(yMotion, [-100, 100], [5, -5]);

  // For reflection effect
  const reflectionX = useTransform(xMotion, [50, -50], ["50%", "-50%"]);
  const reflectionY = useTransform(yMotion, [50, -50], ["50%", "-50%"]);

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
    xMotion.stop();
    yMotion.stop();
    animate(xMotion, 0, { duration: 0.3, ease: "easeOut" });
    animate(yMotion, 0, { duration: 0.3, ease: "easeOut" });
  };

  return (
    <motion.div
      className="relative h-[234px] w-[172px]  rounded-lg"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
      }}
    >
      {/* <motion.div
        style={{
          rotateX: rotateXTransform,
          rotateY: rotateYTransform,
          transformStyle: "preserve-3d",
        }}
        className="rounded-md size-full"
      >
      </motion.div> */}
      {children}
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-lg"
        style={{
          background: `linear-gradient(to bottom left, transparent, ${color}`,
          opacity: useTransform(
            [xMotion, yMotion],
            ([x, y]: number[]) => Math.sqrt(x * x + y * y) / 300 - 0.1,
          ),
          transform: `translate(${reflectionX}, ${reflectionY})`,
          transition: "opacity 0.3s ease-out",
        }}
      />
    </motion.div>
  );
};

export default TiltCard;
