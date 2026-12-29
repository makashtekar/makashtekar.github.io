import Header from "./components/Header";
import HeadOptions from "./components/HeadOptions";
import Home from "./pages/Home";
import Journey from "./pages/Journey";
import SkillsServices from "./pages/SkillsServices";
import Projects from "./pages/Projects";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="flex justify-center w-full h-auto font-semibold mb-10 bg-white">
      <div className="flex justify-center h-auto w-full md:w-[1150px] flex-col px-5 overflow-hidden">
        <HeadOptions />
        <Header />
        <Home />
        <Journey />
        <SkillsServices />
        <Projects />
        <Testimonials />
        <Contact />
      </div>
    </div>
  );
}

export default App;
