import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/src/data/site.config.json").then(r => r.json()).then(setProfile);
    fetch("/src/data/projects.json").then(r => r.json()).then(setProjects);
  }, []);

  if (!profile) return null;

  return (
    <div>
      <Header profile={profile} />
      <main className="max-w-5xl mx-auto px-6">
        <section className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => <ProjectCard key={i} p={p} />)}
        </section>
      </main>
      <Footer />
    </div>
  );
}