import { motion } from "motion/react";

const featuredProjects = [
  {
    title: "Salience Labs",
    image: "/images/p1.png",
    tags: ["Brand Identity", "Pitch Deck", "Strategy", "Website"],
  },
  {
    title: "Medallia Experience",
    image: "/images/p2.png",
    tags: ["Conference", "Executive Keynote", "Product launch"],
  },
  {
    title: "AH2 & Matt Horn",
    image: "/images/p3.png",
    tags: ["Pitch Deck"],
  },
  {
    title: "Vise",
    image: "/images/p4.png",
    tags: ["Agency", "Company presentation"],
  },
  {
    title: "Softstart",
    image: "/images/p5.jpg",
    tags: ["Branded template", "Sales deck"],
  },
  {
    title: "Vise",
    image: "/images/p6.png",
    tags: ["Audit", "Copywriting", "Sales deck", "Slides design"],
  },
  {
    title: "All Things Go",
    image: "/images/p7.png",
    tags: ["Brand identity", "Pitch deck"],
  },
  {
    title: "Vise",
    image: "/images/p8.jpg",
    tags: ["Brand identity", "Design research", "Investor deck"],
  },
  {
    title: "Cardboard Spaceship",
    image: "/images/p9.png",
    tags: ["Branded template", "Sales deck", "Social media templates"],
  },
  {
    title: "Premium Blend",
    image: "/images/p10.png",
    tags: ["Branded templates"],
  },
];

function Projects() {
  const container = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.03,
      },
    },
  };

  const letter = {
    initial: { y: "100%" },
    hover: {
      y: "0%",
      transition: { ease: [0.22, 1, 0.36, 1], duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen w-full">
      <div className="border-b p-10 px-12 pt-24 border-zinc-600">
        <h2 className="text-5xl">Featured projects</h2>
      </div>

      <div className="p-8 px-12 w-full flex flex-wrap gap-4">
        {featuredProjects.map((p, i) => (
          <motion.div
            initial="initial"
            whileHover="hover"
            key={i}
            className="card w-[49%] rounded-lg cursor-pointer h-[40vw] mt-8 relative"
          >

            <div className="absolute  inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
              <motion.h1
                variants={container}
                className="text-8xl flex text-[#CDEA68]  overflow-hidden font-[FoundersGrotesk] leading-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"
              >
                {p.title.split("").map((item, index) => (
                  <motion.span
                    key={index}
                    variants={letter}
                    className="inline-block"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.h1>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-white" />
              <h3 className="uppercase text-sm">{p.title}</h3>
            </div>

            <div className="overflow-hidden h-[85%] w-full my-4  rounded-xl">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-2">
              {p.tags.map((t, idx) => (
                <div
                  key={idx}
                  className="rounded-full py-1 px-2 uppercase text-sm border border-zinc-500"
                >
                  {t}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
