import { useEffect, useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur dark:bg-zinc-900/70 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="/" className="font-semibold tracking-wide">My Portfolio</a>
        <div className="flex items-center gap-4 text-sm">
          <a href="#internship" className="hover:underline">实习经历</a>
          <a href="#projects" className="hover:underline">作品</a>
          <a href="#about" className="hover:underline">关于</a>
          <a href="#contact" className="hover:underline">联系</a>
          <button
            onClick={() => setDark(v => !v)}
            className="rounded-xl border px-3 py-1 dark:border-zinc-700"
            aria-label="切换深色模式"
            title="切换深色模式"
          >
            {dark ? "🌙" : "🌞"}
          </button>
        </div>
      </div>
    </nav>
  );
}