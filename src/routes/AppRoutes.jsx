import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout/MainLayout.jsx";
import Loader from "../components/Loader/Loader.jsx";

const Home = lazy(() => import("../pages/Home/Home.jsx"));
const Services = lazy(() => import("../pages/Services/Services.jsx"));
const Solutions = lazy(() => import("../pages/Solutions/Solutions.jsx"));
const Projects = lazy(() => import("../pages/Projects/Projects.jsx"));
const About = lazy(() => import("../pages/About/About.jsx"));
const Contact = lazy(() => import("../pages/Contact/Contact.jsx"));
const DomainSearch = lazy(() => import("../pages/DomainSearch/DomainSearch.jsx"));
const DomainRegister = lazy(() => import("../pages/DomainRegister/DomainRegister.jsx"));
const Legal = lazy(() => import("../pages/Legal/Legal.jsx"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/domain-search" element={<DomainSearch />} />
          <Route path="/domain-search/register" element={<DomainRegister />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
