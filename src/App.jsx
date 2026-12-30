import { useEffect, useRef } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import {
  GermanHome,
  PortfolioNav,
  PortfolioFooter,
  PortfolioHome,
  PortfolioVision,
  PortfolioSkills,
  PortfolioAbout,
  PortfolioServices,
  PortfolioContact,
  PortfolioNotFound,
} from "./pages/Portfolio";
import { applySeo } from "./seo";

function PageLifecycle() {
  const { pathname, hash, search } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    applySeo(pathname);
    const anchor = hash.slice(1);
    if (anchor) {
      const target = document.getElementById(anchor);
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, search]);
  return null;
}

export default function App() {
  const de = ["/de", "/kontakt"].includes(useLocation().pathname);
  return (
    <>
      <PageLifecycle />
      <a href="#main-content" className="skip-link">
        {de ? "Zum Hauptinhalt" : "Skip to main content"}
      </a>
      <PortfolioNav />
      <Routes>
        <Route path="/de" element={<GermanHome />} />
        <Route path="/kontakt" element={<PortfolioContact key="de" de />} />
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/vision" element={<PortfolioVision />} />
        <Route path="/projects/*" element={<Navigate to="/services" replace />} />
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
