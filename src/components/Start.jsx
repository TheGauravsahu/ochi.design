import React from "react";
import { PlayfulEyes } from "./Eyes";

function Start() {
  return (
    <div className="w-full h-[150vh] flex flex-col items-center justify-center bg-[#CDEA68]">
      <div className="relative">
        <h1 className="font-[FoundersGrotesk] text-zinc-900 text-[17vw] leading-[12vw]  tracking-tight uppercase text-center">
          Ready
        </h1>
        <h1 className="font-[FoundersGrotesk] text-zinc-900 text-[17vw] leading-[12vw]  tracking-tight uppercase text-center">
          to start
        </h1>
        <h1 className="font-[FoundersGrotesk] text-zinc-900 text-[17vw] leading-[12vw]  tracking-tight uppercase text-center">
          the project?
        </h1>

        <div className="absolute top-30 left-1/2 -translate-x-1/2 ">
          <PlayfulEyes />
        </div>
      </div>

      <div className="my-8">
        <button className="py-4 tracking-tight px-8 rounded-full border border-black bg-zinc-900 text-sm uppercase text-zinc-100 flex items-center gap-8">
          Start the project
          <div className="w-2 h-2 rounded-full bg-white" />
        </button>
        <h4 className="text-center text-black my-4">OR</h4>
        <button className="py-4 tracking-tight px-7 rounded-full border border-black b text-sm uppercase text-black flex items-center gap-8">
          Hello@ochi.design
          <div className="w-2 h-2 rounded-full bg-zinc-900" />
        </button>
      </div>
    </div>
  );
}

export default Start;
