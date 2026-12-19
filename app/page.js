
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Interest from "./components/Interest";
import Skill from "./components/Skill";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#10251B] text-[#F7F5EF]">
      <Navbar />
      <Home />
      <About />
      <Education />
      <Experience />
     <Interest />
      <Skill />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
