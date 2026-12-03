import About from "./components/About/About";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/skills";
import { MotionConfig } from "motion/react";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0b1018]">
        <Header />
        <main className="mx-auto max-w-6xl px-6">
          <Hero />
          <Projects />
          <Skills />
          <About />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
