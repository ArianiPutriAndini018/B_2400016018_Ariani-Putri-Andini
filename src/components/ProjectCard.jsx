import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ title, desc, image, link }) {
  return (
    <div className="
      group glass glow rounded-3xl overflow-hidden
      transition-all duration-300 hover:-translate-y-2
      h-full
    ">
      {/* IMAGE */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            w-full h-full object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition" />
      </div>

      {/* CONTENT GRID 3 ROW */}
      <div className="
        p-8 h-[280px]
        grid grid-rows-[auto_1fr_auto]
      ">
        {/* ROW 1 — TITLE */}
        <h3 className="text-xl font-semibold leading-snug">
          {title}
        </h3>

        {/* ROW 2 — DESCRIPTION (HEIGHT FIXED) */}
        <p className="
          mt-4 text-[#6B5A3E] leading-relaxed
          line-clamp-4
        ">
          {desc}
        </p>

        {/* ROW 3 — CTA (ALWAYS BOTTOM) */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-2
            font-medium mt-6
            self-start
          "
        >
          Lihat Proyek
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}
