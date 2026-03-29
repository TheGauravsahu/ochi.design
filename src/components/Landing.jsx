import { motion } from "motion/react";

function Landing() {
  return (
    <div
      data-scroll
      data-scroll-speed="-.3"
      className="pt-32  h-screen w-full z-10"
    >
      <div className="textstructure uppercase text-9xl leading-24  font-[FoundersGrotesk]  pl-22 ">
        <div className="masker">
          <h1>We create</h1>
        </div>
        <div className="masker">
          <h1 className="flex items-baseline gap-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: "128px",
                transition: { ease: [0.76, 0, 0.24, 1], duration: 1 },
              }}
              className="w-32 h-20 overflow-hidden rounded-lg"
            >
              <img
                src="/images/image01.jpg"
                alt="image_01"
                className="w-full h-full object-cover"
              />
            </motion.div>
            Eye-Opening
          </h1>
        </div>
        <div className="masker">
          <h1>Presentations</h1>
        </div>
      </div>

      <div className="border-t border-zinc-600 pt-4 flex justify-between mt-28 px-22">
        <span>Presentation and storytelling agency</span>
        <span>For innovation teams and global brands</span>
        <div className="flex items-center gap-2 hover:*:bg-white hover:*:text-black hover:*:border-white hover:*:font-semibold">
          <button className="uppercase border py-2 px-6 rounded-full text-sm cursor-pointer transition-colors">
            Start the project
          </button>
          <button className="uppercase border py-1 px-1 rounded-full text-xs cursor-pointer transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6"
            >
              <path d="M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landing;
