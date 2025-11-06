export default function Footer() {
  return (
    <footer className="py-12 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} · Built with React & Tailwind · Hosted on GitHub Pages
    </footer>
  );
}