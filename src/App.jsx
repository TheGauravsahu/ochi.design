import About from "./components/About";
import Cards from "./components/Cards";
import Eyes from "./components/Eyes";
import Footer from "./components/Footer";
import Landing from "./components/Landing";
import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Start from "./components/Start";
import LocomotiveScroll from "locomotive-scroll";

function App() {
  new LocomotiveScroll();

  return (
    <div className="min-h-screen w-full  text-white font-[NeueMontreal] bg-zinc-900">
      <Navbar />
      <Landing />
      <Marquee />
      <About />
      <Eyes />
      <Projects />
      <Cards />
      <Start />
      <Footer />
    </div>
  );
}

export default App;
