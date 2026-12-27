import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { PortfolioNav, PortfolioFooter, PortfolioHome, PortfolioProjects, PortfolioSkills, PortfolioServices, PortfolioContact, PortfolioNotFound } from "./pages/Portfolio";

function ScrollToPage() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) { target.scrollIntoView(); return; }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return <>
    <ScrollToPage/>
    <PortfolioNav/>
      <Routes>
        <Route path="/" element={<PortfolioHome/>}/>
        <Route path="/projects" element={<PortfolioProjects/>}/>
        <Route path="/skills" element={<PortfolioSkills/>}/>
        <Route path="/services" element={<PortfolioServices/>}/>
        <Route path="/contact" element={<PortfolioContact/>}/>
        <Route path="*" element={<PortfolioNotFound/>}/>
      </Routes>
    <PortfolioFooter/>
  </>;
}
