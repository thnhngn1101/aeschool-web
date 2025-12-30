"use client";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/app/context/LanguageContext";
import { motion } from "framer-motion";

/* ===== Animations ===== */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

/* ===== Content ===== */
const content = {
  vi: {
    title: "DU HỌC - NGOẠI NGỮ AESCHOOL",
    desc:
      "AEschool đồng hành cùng học viên xây dựng lộ trình học tập và làm việc tại Đức một cách rõ ràng, minh bạch và phù hợp với quy định hiện hành.",
    contact: "Liên hệ tư vấn",
    programme: "Xem chương trình",
    why: {
      title: "Vì sao chọn AEschool?",
      desc:
        "AEschool không chỉ tư vấn, mà còn đồng hành cùng học viên trong suốt quá trình chuẩn bị, học tập và làm việc tại Đức.",
      items: [
        {
          title: "Lộ trình cá nhân hóa",
          desc: "Tư vấn dựa trên năng lực, hoàn cảnh và mục tiêu của từng học viên.",
        },
        {
          title: "Định hướng ngôn ngữ rõ ràng",
          desc: "Lộ trình học tiếng Đức phù hợp với yêu cầu từng chương trình.",
        },
        {
          title: "Hồ sơ minh bạch – đúng chuẩn",
          desc: "Hướng dẫn hồ sơ theo đúng quy định của Đức.",
        },
        {
          title: "Đối tác tại Đức",
          desc: "Kết nối với trường học, doanh nghiệp và đơn vị tiếp nhận.",
        },
        {
          title: "Đồng hành dài hạn",
          desc: "Hỗ trợ học viên trước và sau khi sang Đức.",
        },
        {
          title: "Tư vấn có trách nhiệm",
          desc: "Định hướng đúng năng lực, không vẽ lộ trình sai thực tế.",
        },
      ],
    },
  },

  de: {
    title: "Auslandsstudium – Fremdsprachen der AEschool",
    desc:
      "AEschool begleitet Sie bei der Planung eines klaren, transparenten und regelkonformen Bildungs- und Berufsweges in Deutschland.",
    contact: "Beratung kontaktieren",
    programme: "Programme ansehen",
    why: {
      title: "Warum AEschool?",
      desc:
        "AEschool begleitet Sie langfristig bei der Vorbereitung, dem Studium und der beruflichen Integration in Deutschland.",
      items: [
        {
          title: "Individuelle Planung",
          desc: "Beratung basierend auf Qualifikation, Situation und Zielen.",
        },
        {
          title: "Klare sprachliche Orientierung",
          desc: "Sprachliche Vorbereitung gemäß Programmvorgaben.",
        },
        {
          title: "Transparente Unterlagen",
          desc: "Begleitung bei der Dokumentenvorbereitung.",
        },
        {
          title: "Partner in Deutschland",
          desc: "Zusammenarbeit mit geeigneten Institutionen.",
        },
        {
          title: "Langfristige Begleitung",
          desc: "Unterstützung vor und nach der Ankunft.",
        },
        {
          title: "Verantwortungsvolle Beratung",
          desc: "Realistische Einschätzung und klare Informationen.",
        },
      ],
    },
  },
};

export default function HomePage() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <main key={lang}>
      {/* ===== HERO FULL SCREEN ===== */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <motion.div
          className="absolute inset-0"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1 }}
        >
          <Image
            src="/images/Home1.png"
            alt="AEschool"
            fill
            priority
            className="object-cover"
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/60" />

        {/* Content */}
        <motion.div
          className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-2xl text-white">
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-4xl font-bold leading-tight whitespace-nowrap"
            >
              {t.title}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg md:text-xl text-slate-200"
            >
              {t.desc}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="bg-blue-900 hover:bg-blue-800 transition text-white px-8 py-4 rounded-md font-semibold"
              >
                {t.contact}
              </Link>

              <Link
                href="/programmes"
                className="border border-white/70 hover:bg-white hover:text-slate-900 transition text-white px-8 py-4 rounded-md font-semibold"
              >
                {t.programme}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ===== WHY AE ===== */}
      <section className="bg-slate-50 border-t border-slate-200">
        <motion.div
          className="max-w-7xl mx-auto px-6 py-24"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-slate-900 text-center"
          >
            {t.why.title}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-center text-slate-600 max-w-3xl mx-auto"
          >
            {t.why.desc}
          </motion.p>

          <div className="mt-16 grid md:grid-cols-3 gap-10">
            {t.why.items.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-slate-600">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}