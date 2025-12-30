"use client";

import Image from "next/image";
import { useLang } from "@/app/context/LanguageContext";
import { motion } from "framer-motion";

const content = {
  vi: {
    heroTitle: "Hoạt động tại AEschool",
    heroDesc:
      "AEschool không chỉ tư vấn mà còn đồng hành cùng học viên trong suốt hành trình học tiếng, hoàn thiện hồ sơ và ổn định cuộc sống tại Đức.",

    activities: [
      {
        title: "Hoạt động giảng dạy",
        desc: "AEschool tổ chức các lớp đào tạo tiếng Đức với giáo trình chuẩn, giảng viên giàu kinh nghiệm và phương pháp học tập hiệu quả, sát với kỳ thi và thực tế tại Đức.",
        image: "/images/Teaching.png",
      },
      {
        title: "Tuyển sinh & tư vấn tại các trường",
        desc: "AEschool trực tiếp đến các trường và cơ sở giáo dục để tư vấn định hướng học tập và làm việc tại Đức cho học sinh và phụ huynh.",
        image: "/images/TS1.png",
      },
      {
        title: "Lễ trao Visa",
        desc: "Những khoảnh khắc học viên chính thức nhận visa – cột mốc quan trọng đánh dấu sự sẵn sàng cho hành trình học tập và làm việc tại Đức.",
        image: "/images/Visa.png",
      },
      {
        title: "Tiễn học viên ra sân bay",
        desc: "AEschool đồng hành cùng học viên và gia đình trong ngày xuất cảnh, hỗ trợ hoàn tất thủ tục và chuẩn bị tâm lý trước khi sang Đức.",
        image: "/images/SB.png",
      },
      {
        title: "Học viên AEschool tại Đức",
        desc: "Hình ảnh học viên AEschool học tập, làm việc và hòa nhập cuộc sống tại Đức – minh chứng cho lộ trình bền vững và thực tế.",
        image: "/images/inGm.png",
      },
      {
        title: "Hoạt động Halloween tại AEschool",
        desc: "Hoạt động Halloween giúp học viên giao lưu, thực hành tiếng Đức và làm quen với văn hóa châu Âu trong môi trường học tập thân thiện.",
        image: "/images/Halloween.png",
      },
      {
        title: "Giáng sinh tại AEschool",
        desc: "Hoạt động Giáng sinh giúp học viên tìm hiểu văn hóa Đức, tăng cường sự gắn kết và chuẩn bị tâm thế hòa nhập khi sang Đức.",
        image: "/images/Christmas.png",
      },
    ],
  },

  de: {
    heroTitle: "Aktivitäten bei AEschool",
    heroDesc:
      "AEschool begleitet Lernende während des gesamten Prozesses – vom Spracherwerb über die Visavorbereitung bis zur Integration des Lebens in Deutschland.",

    activities: [
      {
        title: "Unterricht & Sprachvorbereitung",
        desc: "AEschool organisiert strukturierte Deutschkurse mit praxisnahen Lernmethoden, abgestimmt auf Prüfungen und den Alltag in Deutschland.",
        image: "/images/Teaching.png",
      },
      {
        title: "Schulbesuche & Bildungsberatung",
        desc: "AEschool informiert und berät an Schulen und Bildungseinrichtungen über Bildungs- und Berufswege in Deutschland.",
        image: "/images/TS1.png",
      },
      {
        title: "Visa-Übergabe",
        desc: "Ein bedeutender Meilenstein, an dem Lernende ihr Visum für ihren Bildungs- und Berufsweg in Deutschland erhalten.",
        image: "/images/Visa.png",
      },
      {
        title: "Abschied am Flughafen",
        desc: "AEschool begleitet Lernende und ihre Familien am Tag der Ausreise und unterstützt bei organisatorischen Abläufen.",
        image: "/images/SB.png",
      },
      {
        title: "AEschool-Lernende in Deutschland",
        desc: "Authentische Eindrücke vom Lernen, Arbeiten und Leben in Deutschland – ein Zeichen nachhaltiger Bildungswege.",
        image: "/images/inGm.png",
      },
      {
        title: "Halloween-Aktivitäten",
        desc: "Halloween-Aktivitäten fördern den kulturellen Austausch und die Anwendung der deutschen Sprache in einem offenen Lernumfeld.",
        image: "/images/halloween.png",
      },
      {
        title: "Weihnachten bei AEschool",
        desc: "Weihnachtsaktivitäten stärken das Gemeinschaftsgefühl und helfen Lernenden, deutsche Kultur besser zu verstehen.",
        image: "/images/Christmas.png",
      },
    ],
  },
};

export default function ActivitiesPage() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <main className="bg-white font-sans">
      {/* HERO */}
      <section className="bg-slate-50 border-b">
              <motion.div
                className="max-w-3xl mx-auto px-6 py-24 text-center"
              
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
                  {t.heroTitle}
                </h1>
                <p className="mt-6 text-lg text-slate-600 leading-relaxed text-center">
                  {t.heroDesc}
                </p>
              </motion.div>
            </section>
      {/* CONTENT */}
      <section>
        <div className="max-w-7xl mx-auto px-6 py-24 space-y-28 text-center">
          {t.activities.map((item, index) => (
            <div
              key={item.title}
              className="grid md:grid-cols-2 gap-14 items-center"
            >
              <div
                className={`relative h-[360px] rounded-lg overflow-hidden border border-slate-200 ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>

              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <h2 className="text-2xl md:text-3xl font-bold text-blue-950">
                  {item.title}
                </h2>
                <p className="mt-5 text-slate-600 leading-relaxed text-lg">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}