import {
  Phone,
  Mail,
  Instagram,
  Github,
  MapPin,
  Building2
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-32 bg-[#1F1B14] text-[#E8DFC8]">
      <div className="h-px bg-gradient-to-r from-transparent via-[#CFB284]/60 to-transparent" />

      <div className="section-padding">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-[#F3EAD2]">
              Ariani Putri Andini
            </h3>
            <p className="text-[#BFB39A] max-w-sm">
              UI/UX Designer & Front-End Developer dengan fokus pada
              desain bersih, interaktif, dan scalable.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-medium mb-6 text-[#F3EAD2]">
              Kontak
            </h4>

            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/6285642706152"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#BFB39A] hover:text-white transition"
                >
                  <Phone size={20} className="text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:ariani11arar@gmail.com"
                  className="flex items-center gap-3 text-[#BFB39A] hover:text-white transition"
                >
                  <Mail size={20} className="text-[#CFB284]" />
                  <span>Email</span>
                </a>
              </li>

              <li>
                <a
                  href="https://instagram.com/arnptriaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#BFB39A] hover:text-white transition"
                >
                  <Instagram size={20} className="text-pink-500" />
                  <span>Instagram</span>
                </a>
              </li>

              <li>
                <a
                  href="https://github.com/ArianiPutriAndini018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#BFB39A] hover:text-white transition"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6 text-[#F3EAD2]">
              Lokasi
            </h4>

            <div className="space-y-3 text-[#BFB39A]">
              <div className="flex items-start gap-3">
                <MapPin size={22} className="text-[#CFB284] mt-1" />
                <p>Bantul, Yogyakarta, Indonesia</p>
              </div>

              <div className="flex items-start gap-3 text-[#BFB39A]">
                <Building2 size={22} className="text-[#CFB284] mt-1" />
                <p>Universitas Ahmad Dahlan Yogyakarta</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center text-sm text-[#9F947D]">
          © {new Date().getFullYear()} Ariani Putri Andini. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
