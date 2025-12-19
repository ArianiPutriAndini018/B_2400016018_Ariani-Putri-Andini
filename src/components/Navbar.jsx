// components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass glow rounded-full px-10 py-4 flex gap-10">
      <Link to="/" className="hover:text-[#CFB284] transition">Beranda</Link>
      <Link to="/projects" className="hover:text-[#CFB284] transition">Proyek</Link>
      <Link to="/contact" className="hover:text-[#CFB284] transition">Kontak</Link>
    </nav>
  );
}
