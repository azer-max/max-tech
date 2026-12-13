import ServicesHero from "./sections/ServicesHero/ServicesHero.jsx";
import ServicesGrid from "./sections/ServicesGrid/ServicesGrid.jsx";
import ServicesDetail from "./sections/ServicesDetail/ServicesDetail.jsx";
import ServicesApproach from "./sections/ServicesApproach/ServicesApproach.jsx";
import ServicesCTA from "./sections/ServicesCTA/ServicesCTA.jsx";
import "./Services.css";

export default function Services() {
  return (
    <div className="services-page">
      <ServicesHero />
      <ServicesGrid />
      <ServicesDetail />
      <ServicesApproach />
      <ServicesCTA />
    </div>
  );
}
