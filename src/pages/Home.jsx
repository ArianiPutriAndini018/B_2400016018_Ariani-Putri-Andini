import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import photo from "../assets/me.png";
import {
  ArrowRight,
  User,
  Sparkles,
  Layers,
  Monitor,
  LayoutDashboard,
  Palette,
  Network
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1 }
  }
};

const HIGHLIGHTS = [
  { label: "Arsitektur yang Bersih", icon: Layers },
  { label: "UI Mewah", icon: Sparkles },
  { label: "Fokus pada Performa", icon: Monitor },
];

const SKILLS = [
  {
    title: "Front-End",
    icon: Monitor,
    desc: "Membangun antarmuka responsif dengan struktur yang rapi dan performa optimal."
  },
  {
    title: "Prototype Design",
    icon: LayoutDashboard,
    desc: "Membuat kerangka kerja dan prototipe interaktif untuk memvalidasi ide sejak dini."
  },
  {
    title: "UI/UX",
    icon: Palette,
    desc: "Merancang pengalaman intuitif yang berfokus pada kejelasan, kemudahan penggunaan, dan estetika."
  },
  {
    title: "System Design",
    icon: Network,
    desc: "Membangun sistem skalabel dengan alur data yang jelas dan arsitektur yang mudah dipelihara."
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="min-h-screen flex items-center section-padding relative overflow-hidden">
      <BlurOrnaments />
      <div className="max-w-7xl mx-auto relative z-10 bg-[#FFF4E0] rounded-3xl p-12 shadow-lg">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <HeroContent />
          <HeroImage />
        </div>
      </div>
    </section>
  );
}


function AboutSection() {
  return (
    <section className="section-padding bg-[#FFEFCB]/50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <AboutCard />
        <HighlightList />
      </div>
    </section>
  );
}

function ExpertiseSection() {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl font-semibold mb-14 text-center"
        >
          Keahlian Saya
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-8">
          {SKILLS.map(skill => (
            <SkillCard
              key={skill.title}
              title={skill.title}
              icon={skill.icon}
              desc={skill.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BlurOrnaments() {
  return (
    <>
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#DFCAA0]/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F6E3BA]/60 rounded-full blur-[100px]" />
    </>
  );
}

function HeroContent() {
  return (
    <motion.div variants={fadeUp} initial="hidden" animate="visible">
      <h1 className="text-6xl font-semibold leading-tight">
        Halo, Saya <br />
        <span className="text-[#CFB284]">Ariani</span> Putri Andini
      </h1>

      <p className="mt-8 text-lg text-[#6B5A3E] max-w-xl">
        UI/UX Designer & Front-End Developer yang fokus pada desain visual dan antarmuka web yang interaktif.
      </p>

      <div className="flex gap-6 mt-12">
        <PrimaryButton to="/projects">Lihat Proyek</PrimaryButton>
        <SecondaryButton to="/contact">Hubungi Saya</SecondaryButton>
      </div>
    </motion.div>
  );
}

function HeroImage() {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="relative flex justify-center"
    >
      <div className="absolute inset-0 rounded-3xl bg-[#CFB284]/40 blur-[80px] scale-110" />

      <div className="relative w-[420px] h-[420px] rounded-3xl glass glow p-2">
        <div className="w-full h-full rounded-3xl overflow-hidden">
          <img
            src={photo}
            alt="Profile"
            className="w-full h-full object-cover object-[65%_30%]"
          />
        </div>
      </div>
    </motion.div>
  );
}

function AboutCard() {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="glass glow rounded-3xl p-10"
    >
      <div className="flex items-center gap-3 mb-6">
        <User size={35} className="text-[#CFB284]" />
        <h2 className="text-3xl font-semibold">Tentang Saya</h2>
      </div>

      <p className="text-[#6B5A3E] leading-relaxed">
        Saya adalah UI/UX Designer & Front-End Developer yang memiliki perhatian tinggi pada struktur, estetika, dan keberlanjutan pengembangan jangka panjang.
      </p>
    </motion.div>
  );
}

function HighlightList() {
  return (
    <div className="space-y-6">
      {HIGHLIGHTS.map(({ label, icon: Icon }) => (
        <motion.div
          key={label}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass p-6 rounded-2xl flex items-center gap-4"
        >
          <Icon size={22} className="text-[#CFB284]" />
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}

function SkillCard({ title, icon: Icon, desc }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="glass glow p-8 rounded-3xl"
    >
      <Icon size={28} className="text-[#CFB284] mb-4" />
      
      <h3 className="text-xl font-medium mb-3">
        {title}
      </h3>

      <p className="text-[#6B5A3E] text-sm leading-relaxed">
        {desc}
      </p>
    </motion.div>
  );
}

function PrimaryButton({ to, children }) {
  return (
    <Link
      to={to}
      className="px-8 py-4 bg-[#CFB284] rounded-xl glow
                 flex items-center gap-2 group"
    >
      <span>{children}</span>
      <ArrowRight
        size={18}
        className="transition-transform duration-300
                   group-hover:translate-x-1"
      />
    </Link>
  );
}

function SecondaryButton({ to, children }) {
  return (
    <Link to={to} className="px-8 py-4 glass rounded-xl">
      {children}
    </Link>
  );
}
