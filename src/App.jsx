import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import Footer from "./components/Footer.jsx";
import InternCard from "./components/InternCard.jsx";

export default function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [internship, setInternship] = useState([]);
  useEffect(() => {
  fetch("/src/data/site.config.json").then(r => r.json()).then(setProfile);
  fetch("/src/data/projects.json").then(r => r.json()).then(setProjects);
  fetch("/src/data/internship.json").then(r => r.json()).then(setInternship);
  }, []);
  if (!profile) return null;

  return (
    <div>
      <Navbar />
      <Header profile={profile} />
      <main className="max-w-5xl mx-auto px-6">
        {/* 实习经历 */}
        {internship.length > 0 && (
          <section id="internship" className="mt-16">
            <h2 className="text-2xl font-semibold mb-4">实习经历</h2>
            <div className="space-y-6">
              {internship.map((item, i) => (
                <InternCard key={i} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* 项目经历 */}
        <section className="mt-16 mb-6" id="projects-header">
          <h2 className="text-2xl font-semibold">项目作品</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
            包含我最近的个人项目、课程项目与合作项目展示
          </p>
        </section>

        <section id="projects" className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => <ProjectCard key={i} p={p} />)}
        </section>

        {/* 关于我 */}
        <section id="about" className="mt-16 prose dark:prose-invert max-w-none">
          <h2>关于我</h2>
          <p>这里写一段 3–5 句的个人简介，突出技术栈、领域兴趣与过往结果。</p>
        </section>

        {/* 联系方式 */}
        <section id="contact" className="mt-16">
          <h2 className="text-2xl font-semibold mb-4">联系我</h2>
          <p className="text-zinc-600 dark:text-zinc-300">
            邮箱：<a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}