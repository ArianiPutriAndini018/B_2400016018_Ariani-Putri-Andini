import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Contact() {
  return (
    <motion.section
      className="min-h-screen pt-40 pb-32 section-padding"
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-semibold mb-4">
            Yuk Kerja Sama!
          </h2>
          <p className="text-[#6B5A3E]/80 max-w-xl mx-auto leading-relaxed">
            Jika Anda memiliki ide, rencana kolaborasi, atau sekadar ingin menyapa —
            jangan ragu untuk menghubungi saya kapan saja.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.form
            variants={fadeUp}
            className="glass glow p-10 rounded-3xl space-y-6"
          >
            <Input placeholder="Nama anda" />
            <Input type="email" placeholder="Alamat email" />
            <Textarea placeholder="Tulis pesan anda disini…" />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full py-4 bg-[#CFB284] rounded-xl text-sm font-medium transition hover:bg-[#DFCAA0]"
            >
              Kirim Pesan
              <Send size={18} />
            </button>
          </motion.form>
          <motion.div
            variants={fadeUp}
            className="space-y-6"
          >
            <ContactItem
              icon={<Mail size={20} />}
              label="Email"
              value="ariani11arar@gmail.com"
              iconClass="text-[#CFB284]"
              bgClass="bg-[#CFB284]/15"
            />

            <ContactItem
              icon={<Phone size={20} />}
              label="WhatsApp"
              value="+62 856-4270-6152"
              iconClass="text-green-500"
              bgClass="bg-green-500/15"
            />

            <ContactItem
              icon={<MapPin size={20} />}
              label="Lokasi"
              value="Bantul, Yogyakarta, Indonesia"
              iconClass="text-red-500"
              bgClass="bg-red-500/15"
            />
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}

function ContactItem({ icon, label, value, iconClass, bgClass }) {
  return (
    <div className="glass px-6 py-3 rounded-2xl flex items-center gap-4">
      
      <div className={`p-2 rounded-xl ${bgClass} ${iconClass}`}>
        {icon}
      </div>
      <div className="flex-1 text-center">
        <p className="text-sm uppercase tracking-wide text-[#2E2A24] leading-none">
          {label}
        </p>
        <p className="mt-1 text-sm text-[#6B5A3E]/80 leading-snug">
          {value}
        </p>
      </div>
    </div>
  );
}


function Input({ type = "text", ...props }) {
  return (
    <input
      type={type}
      className="w-full p-4 rounded-xl bg-transparent border border-[#CFB284]/40 focus:outline-none focus:border-[#CFB284] placeholder:text-[#6B5A3E]/60"
      {...props}
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      rows="4"
      className="w-full p-4 rounded-xl bg-transparent border border-[#CFB284]/40 focus:outline-none focus:border-[#CFB284] resize-none placeholder:text-[#6B5A3E]/60"
      {...props}
    />
  );
}
