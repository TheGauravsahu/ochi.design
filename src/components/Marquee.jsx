import { motion } from "motion/react";

function Marquee() {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed=".3"
      className="w-full py-20 bg-[#004D43] rounded-t-2xl z-8"
    >
      <div className="marquee-text w-full flex  font-[FoundersGrotesk]  border-y border-zinc-400 whitespace-nowrap  overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.h1
            key={i}
            initial={{ x: 0 }}
            animate={{
              x: "-100%",
              transition: {
                ease: "linear",
                repeat: Infinity,
                duration: 10,
              },
            }}
            className="text-[25vw] leading-none -my-8 -mt-16  pr-14"
          >
            WE ARE OCHI
          </motion.h1>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
