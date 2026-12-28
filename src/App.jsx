import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import {
  PortfolioNav,
  PortfolioFooter,
  PortfolioHome,
  PortfolioProjects,
  PortfolioSkills,
  PortfolioAbout,
  PortfolioServices,
  PortfolioContact,
  PortfolioNotFound,
} from "./pages/Portfolio";
import { applySeo } from "./seo";

function PageLifecycle() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    applySeo(pathname);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <PageLifecycle />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <PortfolioNav />
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects" element={<PortfolioProjects />} />
        <Route path="/about" element={<PortfolioAbout />} />
        <Route path="/skills" element={<PortfolioSkills />} />
        <Route path="/services" element={<PortfolioServices />} />
        <Route path="/contact" element={<PortfolioContact />} />
        <Route path="*" element={<PortfolioNotFound />} />
      </Routes>
      <PortfolioFooter />
    </>
  );
}
