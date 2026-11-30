import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Menu from "./components/Menu";
import Header from "./container/Header";
import Projects from "./container/Projects";
import About from "./container/About";
import DesignSystem from "./container/DesignSystem";

const ScrollProgressBar = styled.div<{ progress: number }>`
  position: fixed;
  top: 0;
  left: 0;
  height: 2px;
  width: ${(props) => props.progress}%;
  background-color: var(--accent);
  z-index: 9999;
  transition: width 0.1s linear;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const PaperGrainOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 9998;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
`;

const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showDesignSystem, setShowDesignSystem] = useState(
    window.location.pathname === "/design-system" ||
    window.location.hash === "#design-system"
  );

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };

    const handleHash = () => {
      setShowDesignSystem(
        window.location.pathname === "/design-system" ||
        window.location.hash === "#design-system"
      );
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("popstate", handleHash);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("popstate", handleHash);
    };
  }, []);

  if (showDesignSystem) {
    return (
      <DesignSystem
        onBackToSite={() => {
          window.location.hash = "";
          setShowDesignSystem(false);
        }}
      />
    );
  }

  return (
    <div
      style={{
        backgroundColor: "var(--bg-canvas)",
        color: "var(--text-primary)",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <ScrollProgressBar progress={scrollProgress} />
      <PaperGrainOverlay />

      <Menu />
      <main>
        <Header />
        <Projects />
        <About />
      </main>
    </div>
  );
};

export default App;
