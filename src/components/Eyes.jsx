import { useState } from "react";
import { useEffect } from "react";

export default function Eyes() {
  return (
    <div className="h-screen w-full overflow-hidden">
      <div
        data-scroll
        data-scroll-speed="-.7"
        className="relative h-full w-full cursor-pointer bg-cover  bg-center bg-[url('/images/top-view.jpg')]"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <PlayfulEyes />
        </div>
      </div>
    </div>
  );
}

export function PlayfulEyes() {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const deltaX = mouseX - window.innerWidth / 2;
      const deltaY = mouseY - window.innerHeight / 2;

      var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    });
  });

  return (
    <div className="flex items-center gap-4">
      {/* left eye */}
      <div className="bg-zinc-100 h-44 w-44 rounded-full flex items-center justify-center">
        <div className="bg-zinc-900 h-24 w-24 rounded-full relative">
          <div
            style={{
              transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
            }}
            className="line w-full h-10  absolute top-1/2 left-1/2"
          >
            <div className="bg-zinc-100 h-4 w-4 rounded-full" />
          </div>
        </div>
      </div>
      {/* right eye */}
      <div className="bg-zinc-100 h-44 w-44 rounded-full flex items-center justify-center">
        <div className="bg-zinc-900 h-24 w-24 rounded-full relative">
          <div
            style={{
              transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
            }}
            className="line w-full h-10  absolute top-1/2 left-1/2"
          >
            <div className="bg-zinc-100 h-4 w-4 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
