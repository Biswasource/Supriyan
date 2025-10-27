import React from "react";
import PortfolioSection from "./components/Herosection";
import ProjectsSection from "./components/ProjectSection";
import ContactSection from "./components/FooterSection";
import Floatingcard from "./UIvault/floatingcard/floatingcard";

function App() {
  return (
    <div>
      <PortfolioSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}

export default App;
