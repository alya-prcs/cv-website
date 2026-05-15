import { Routes, Route } from "react-router-dom";
import Layout from "../Layout/Layout";

import Home from "../pages/Home/Home";
import Projects from "../pages/Projects/Projects";
import About from "../components/About/About";
import ProjectsSection from "../components/ProjectsSection/ProjectsSection";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/works" element={<ProjectsSection />} />
        <Route path="projects" element={<Projects />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;