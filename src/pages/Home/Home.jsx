import Hero from "./sections/Hero/Hero.jsx";
import MaxMeaning from "./sections/MaxMeaning/MaxMeaning.jsx";
import DomainSearchSection from "./sections/DomainSearchSection/DomainSearchSection.jsx";
import Services from "./sections/Services/Services.jsx";
import Technology from "./sections/Technology/Technology.jsx";
import Providers from "./sections/Providers/Providers.jsx";
import Projects from "./sections/Projects/Projects.jsx";
import Process from "./sections/Process/Process.jsx";
import About from "./sections/About/About.jsx";
import Statistics from "./sections/Statistics/Statistics.jsx";
import Contact from "./sections/Contact/Contact.jsx";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <MaxMeaning />
      <DomainSearchSection />
      <Services />
      <Technology />
      <Providers />
      <Projects />
      <Process />
      <About />
      <Statistics />
      <Contact />
    </div>
  );
}
