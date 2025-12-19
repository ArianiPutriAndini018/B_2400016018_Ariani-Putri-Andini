import ProjectCard from "../components/ProjectCard";
import { motion } from "framer-motion";

import p1 from "../assets/projects/proyek kmo.png";
import p2 from "../assets/projects/proyek tekweb.png";
import p3 from "../assets/projects/proyek SIM.png";
import p4 from "../assets/projects/proyek minihack.png"
import p5 from "../assets/projects/proyek apollo.png"
import p6 from "../assets/projects/proyek ruang ekspresi.png"
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const projects = [
  {
    title: "Proyek KMO - MEDITRA",
    desc: "Prototype platform yang mempertemukan investor dan UMKM di Yogyakarta",
    image: p1,
    link: "#",
  },
  {
    title: "Personal Portfolio Website",
    desc: "Portofolio pribadi responsif menggunakan CSS modern",
    image: p2,
    link: "#",
  },
  {
    title: "Proyek SIM - SIRAMA",
    desc: "Desain UI/UX sistem informasi manajemen dakwah berbasis CRM",
    image: p3,
    link: "#",
  },
  {
    title: "MiniHack IS - WeightWise",
    desc: "Web pencatat barang bawaan yang menampilkan total berat dan batas aman.",
    image: p4,
    link: "#",
  },
  {
    title: "Slicing Landing Page – APOLLO",
    desc: "Proyek slicing landing page dari desain Figma ke HTML menggunakan Tailwind CSS dengan tampilan responsif pada desktop dan mobile.",
    image: p5,
    link: "#",
  },
  {
    title: "Rekayasa Frontend Modern – Ruang Ekspresi",
    desc: "Pengembangan antarmuka web modern menggunakan React, Vite, dan Tailwind CSS dengan desain responsif.",
    image: p6,
    link: "#",
  }
];

export default function Projects() {
  return (
    <motion.section
      className="min-h-screen pt-40 pb-32 section-padding"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          variants={fadeUp}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-semibold mb-4">
            Proyek Pilihan
          </h2>
          <p className="text-[#6B5A3E] max-w-xl mx-auto">
            Berikut kumpulan proyek yang menampilkan proses saya dalam membangun website yang fungsional, terstruktur, dan nyaman digunakan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 items-stretch">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
