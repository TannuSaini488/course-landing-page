import { motion, useReducedMotion } from 'framer-motion';

export default function HeroIllustration() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative h-full w-full overflow-hidden rounded-[2rem]"
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -4,
              scale: 1.01,
        }
      }
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <img
        src="https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561851/right_Side_transparent_t7b8ka.png"
        alt="Professional person working at a desk with a laptop"
        className="relative h-full w-full object-cover object-center"
        draggable="false"
      />
    </motion.div>
  );
}
