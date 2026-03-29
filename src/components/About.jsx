function About() {
  return (
    <div
   
      className="min-h-screen w-full bg-[#CDEA68] text-black rounded-t-2xl"
    >
      <div className="w-full h-screen pt-4">
        <h2 className="text-5xl w-[90%] p-16">
          We craft category-defining presentations, brand identities, and
          digital experiences that{" "}
          <span className="underline">drive funding, sales,</span> and{" "}
          <span className="underline">market leadership.</span>
        </h2>

        <div className="w-full flex justify-between items-start gap-40 px-16 border-y border-zinc-500 py-4 pb-12">
          <div className="w-1/2">
            <p>What can you expect:</p>
          </div>

          <div className="flex justify-center items-end gap-22 w-full">
            <div className="flex flex-col gap-12 w-1/3">
              <p>
                We don't just make slides. We shape strategy, storytelling,
                design scalable brand systems, and build presentations that make
                people say: "I want in!"
              </p>
              <p>
                Our clients make the world go round – from deep tech, aerospace
                and robotics to music festivals and Michelin-starred
                restaurants.
              </p>
              <p>
                Since 2019, we've been the go-to partner for Yahoo, Medallia,
                Uber, Lexus, Salience Labs, Trawa and AllThingsGo.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <span>S:</span>
              {["Instagram", "Behance", "Facebook", "Linkedin"].map((i) => (
                <a className="underline">{i}</a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-[40vw] flex items-start justify-between px-16 pt-22">
        <div>
          <h2 className="text-5xl">How we can help:</h2>
          <button className="uppercase mt-4 text-sm py-4 px-6 rounded-full flex items-center gap-8 text-white bg-black">
            Read More
            <div className="w-2 h-2 rounded-full bg-white" />
          </button>
        </div>

        <div className="rounded-xl overflow-hidden h-[30vw] w-[45vw]">
          <img
            src="/images/about.jpg"
            alt="about_img"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default About;
