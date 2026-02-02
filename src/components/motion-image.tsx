import { motion } from "motion/react";
import Image from "next/image";
import React from "react";

const MotionImage = React.memo(motion.create(Image));

export { MotionImage };
