import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Technologies from "./components/Technologies/Technologies";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Education from "./components/Education/Education";
import Certificates from "./components/Certificates/Certificates";
import Exploring from "./components/Exploring/Exploring";
import Footer from "./components/Footer/Footer";
import AstronomyBackground from "./components/AstronomyBackground/AstronomyBackground";
import { useCallback, useEffect, useRef, useState } from "react";
import BlackHoleIntro from "./components/BlackHoleIntro/BlackHoleIntro";
import { rememberIntro, shouldShowIntro } from "./components/BlackHoleIntro/introSession";
import Reveal from "./components/Reveal/Reveal";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import { useSpotlight } from "./hooks/useSpotlight";

function App() {
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const mainRef = useRef<HTMLElement>(null);
  const introWasShown = useRef(showIntro);
  const finishIntro = useCallback(() => {
    rememberIntro();
    setShowIntro(false);
  }, []);
  useSpotlight();

  // The skip button disappears with the intro, so hand focus to the page content.
  useEffect(() => {
    if (!showIntro && introWasShown.current) {
      introWasShown.current = false;
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [showIntro]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-page p-4 text-foreground md:p-8">
      {showIntro && <BlackHoleIntro onComplete={finishIntro} />}
      {!showIntro && <ScrollProgress />}
      <AstronomyBackground />

      <main ref={mainRef} tabIndex={-1} className="relative z-10 outline-none" inert={showIntro}>
        <div
          data-sky-cover
          className="
            mx-auto
            max-w-6xl
            space-y-20
            rounded-lg
            border
            border-line/20
            bg-panel/80
            px-4
            py-8
            md:px-8
          "
        >
          <Navbar />

          <Hero
            name="Felippe Leite"
            description="hero.description"
            github="https://github.com/felippe-leite"
            linkedin="https://www.linkedin.com/in/felippeleite27/"
            resume="/curriculo.pdf"
          />

          <Reveal>
            <About />
          </Reveal>

          <Reveal>
            <Experience />
          </Reveal>

          <Reveal>
            <Projects />
          </Reveal>

          <Reveal>
            <Education />
          </Reveal>

          <Reveal>
            <Certificates />
          </Reveal>

          <Reveal>
            <Technologies />
          </Reveal>

          <Reveal>
            <Exploring />
          </Reveal>

          <Reveal>
            <Contact />
          </Reveal>

          <Footer />
        </div>
      </main>
    </div>
  );
}

export default App;
