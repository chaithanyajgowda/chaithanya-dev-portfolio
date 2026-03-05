import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// Scrolls to the right section when route changes
function ScrollHandler() {
  const location = useLocation();

  useEffect(() => {
    const map = {
      "/":         "home",
      "/about":    "about",
      "/skills":   "skills",
      "/projects": "projects",
      "/contact":  "contact",
    };
    const id = map[location.pathname];
    if (id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: "#111111", minHeight: "100vh" }}>
        <Navbar />
        <ScrollHandler />

        {/* All sections always rendered — scroll to them */}
        <div id="home">    <Home />    </div>
        <div id="about">   <About />   </div>
        <div id="skills">  <Skills />  </div>
        <div id="projects"><Projects /></div>
        <div id="contact"> <Contact /> </div>

        {/* Keep Routes so browser URL still updates */}
        <Routes>
          <Route path="/" element={null} />
          <Route path="/about" element={null} />
          <Route path="/skills" element={null} />
          <Route path="/projects" element={null} />
          <Route path="/contact" element={null} />
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}