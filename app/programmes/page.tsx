"use client";

import Link from "next/link";
import { useLang } from "@/app/context/LanguageContext";
import { motion } from "framer-motion";
import {
  Briefcase,
  Award,
  Users,
  CheckCircle,
  LucideIcon,
} from "lucide-react";

/* ================= ANIMATION ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

/* ================= CONTENT ================= */
const content = {
  vi: {
    headerTitle: "CHƯƠNG TRÌNH ĐỨC CHẤT LƯỢNG CAO",
    headerDesc:
      "AEschool triển khai các chương trình Đức chất lượng cao theo quy định hiện hành, đồng hành cùng học viên trong quá trình học tập, thực tập và làm việc hợp pháp tại Đức.",

    /* ===== PROGRAM 1 ===== */
    program1Title: "CHƯƠNG TRÌNH ĐỨC CHẤT LƯỢNG CAO VỪA HỌC VỪA LÀM",
    program1Desc:
      "Chương trình được triển khai theo mô hình kết hợp học tập và thực hành tại doanh nghiệp tại Đức. Học viên tham gia chương trình được miễn học phí, ký hợp đồng thực hành với doanh nghiệp tiếp nhận và hưởng trợ cấp hàng tháng theo quy định pháp luật Đức. Sau khi hoàn thành chương trình, học viên có thể tiếp tục làm việc tại Đức theo điều kiện pháp lý hiện hành.",
    program1Jobs: "Nhóm ngành tuyển sinh",
    program1JobList: [
      "Điều dưỡng – Y tế",
      "Nhà hàng – Khách sạn – Ẩm thực",
      "Kỹ thuật – Cơ khí – Điện",
      "Bán hàng – Dịch vụ – Xã hội",
    ],
    program1BenefitTitle: "Quyền lợi học viên",
    program1Benefits: [
      "Miễn học phí theo quy định của hệ thống giáo dục Đức",
      "Trợ cấp lương trong thời gian thực tập theo hợp đồng với doanh nghiệp",
      "Cam kết 100% có việc làm sau khi tốt nghiệp",
      "Hưởng trợ cấp lương từ 1.050 – 1.500 EUR/tháng trong thời gian thực tập",
      "Hưởng an sinh xã hội như người Đức",
      "Sau khi tốt nghiệp sẽ được cấp chứng chỉ nghề Đức có giá trị quốc tế",
      "Mức lương tối thiểu sau tốt nghiệp 2.600 – 3.500 EUR/tháng",
      "Cơ hội định cư sau khi làm việc liên tục tối thiểu 2 năm",
    ],

    /* ===== PROGRAM 2 ===== */
    program2Title:
      "CHƯƠNG TRÌNH ĐỨC CHẤT LƯỢNG CAO LÀM VIỆC TẠI ĐỨC",
    program2Desc:
      "Chương trình dành cho ứng viên đã tốt nghiệp Cao đẳng hoặc Đại học, mong muốn làm việc hợp pháp tại Đức theo hợp đồng lao động. Việc tham gia chương trình tuân thủ quy định về công nhận trình độ, nhu cầu lao động và luật cư trú của Đức.",
    program2Target: "Điều kiện",
    program2TargetList: [
      "Tốt nghiệp Cao đẳng hoặc Đại học",
      "Có chuyên môn hoặc kinh nghiệm phù hợp",
      "Đáp ứng yêu cầu ngoại ngữ theo quy định",
    ],
    program2BenefitTitle: "Quyền lợi chương trình",
    program2Benefits: [
      "Thu nhập bình quân 34.000 – 37.000 EUR/năm",
      "Làm việc hợp pháp tại Đức theo hợp đồng lao động",
      "Bằng cấp được công nhận quốc tế",
      "Thu nhập theo thỏa thuận và khung lương của doanh nghiệp tiếp nhận",
      "Tham gia đầy đủ các chế độ bảo hiểm theo luật lao động Đức",
      "Hưởng an sinh xã hội như người Đức",
      "Có cơ hội sinh sống và làm việc tại 27 quốc gia EU",
      "Có cơ hội gia hạn visa hoặc chuyển sang cư trú dài hạn",
    ],

    ctaTitle: "Khởi đầu lộ trình sang Đức cùng AEschool",
    ctaDesc:
      "AEschool đồng hành cùng học viên từ giai đoạn chuẩn bị hồ sơ đến khi ổn định học tập và làm việc tại Đức.",
    ctaBtn: "Liên hệ tư vấn",
  },

  de: {
  headerTitle: "HOCHWERTIGE DEUTSCHLAND-PROGRAMME",
  headerDesc:
    "AEschool bietet hochwertige Deutschland-Programme gemäß den geltenden Vorschriften an und begleitet die Teilnehmenden während des gesamten Prozesses von Studium, Ausbildung, Praktikum bis hin zur legalen Beschäftigung in Deutschland.",

  /* ===== PROGRAM 1 ===== */
  program1Title:
    "HOCHWERTIGES DEUTSCHES AUSBILDUNGSPROGRAMM – LERNEN UND ARBEITEN IN DEUTSCHLAND",
  program1Desc:
    "Das Programm wird nach dem dualen Ausbildungssystem durchgeführt und kombiniert theoretischen Unterricht mit praktischer Ausbildung in deutschen Unternehmen. Die Teilnehmenden sind von Studiengebühren befreit, schließen einen Ausbildungsvertrag mit dem aufnehmenden Unternehmen ab und erhalten eine monatliche Vergütung gemäß den deutschen gesetzlichen Bestimmungen. Nach erfolgreichem Abschluss des Programms besteht die Möglichkeit, weiterhin legal in Deutschland zu arbeiten.",
  program1Jobs: "Rekrutierte Berufsfelder",
  program1JobList: [
    "Pflege – Gesundheitswesen",
    "Gastronomie – Hotellerie – Kulinarik",
    "Technik – Mechanik – Elektrotechnik",
    "Verkauf – Dienstleistungen – Soziales",
  ],
  program1BenefitTitle: "Vorteile für Teilnehmende",
  program1Benefits: [
    "Studiengebührenfrei gemäß dem deutschen Bildungssystem",
    "Vergütung während der Ausbildungs- und Praxisphase gemäß Ausbildungsvertrag",
    "100% Beschäftigungsperspektive nach erfolgreichem Abschluss",
    "Monatliche Vergütung von 1.050 – 1.500 EUR während der Ausbildung",
    "Voller Zugang zu den deutschen Sozialversicherungssystemen",
    "Erhalt eines international anerkannten deutschen Berufsabschlusses",
    "Mindestgehalt nach Abschluss von 2.600 – 3.500 EUR pro Monat",
    "Möglichkeit zur Niederlassung nach mindestens 2 Jahren kontinuierlicher Beschäftigung",
  ],

  /* ===== PROGRAM 2 ===== */
  program2Title:
    "HOCHWERTIGES DEUTSCHLAND-PROGRAMM – ARBEITEN IN DEUTSCHLAND",
  program2Desc:
    "Dieses Programm richtet sich an Bewerberinnen und Bewerber, die einen Hochschulabschluss (Fachhochschule oder Universität) besitzen und den Wunsch haben, legal in Deutschland auf Grundlage eines Arbeitsvertrags zu arbeiten. Die Teilnahme erfolgt gemäß den Vorschriften zur Anerkennung von Abschlüssen, dem aktuellen Arbeitskräftebedarf sowie dem deutschen Aufenthaltsrecht.",
  program2Target: "Teilnahmevoraussetzungen",
  program2TargetList: [
    "Abschluss einer Fachhochschule oder Universität",
    "Geeignete Fachkenntnisse oder relevante Berufserfahrung",
    "Erfüllung der sprachlichen Anforderungen gemäß den geltenden Vorschriften",
  ],
  program2BenefitTitle: "Programmvorteile",
  program2Benefits: [
    "Durchschnittliches Jahreseinkommen von 34.000 – 37.000 EUR",
    "Legale Beschäftigung in Deutschland auf Basis eines Arbeitsvertrags",
    "International anerkannte Abschlüsse und Qualifikationen",
    "Einkommen gemäß Vereinbarung und Vergütungsrahmen des aufnehmenden Unternehmens",
    "Vollständige Teilnahme an den Sozialversicherungen nach deutschem Arbeitsrecht",
    "Gleiche soziale Absicherung wie deutsche Arbeitnehmerinnen und Arbeitnehmer",
    "Möglichkeit, in 27 Ländern der Europäischen Union zu leben und zu arbeiten",
    "Option zur Verlängerung des Visums oder zum Wechsel in einen langfristigen Aufenthaltstitel",
  ],

  ctaTitle: "Starten Sie Ihren Weg nach Deutschland mit AEschool",
  ctaDesc:
    "AEschool begleitet die Teilnehmenden von der Vorbereitung der Unterlagen bis zur erfolgreichen Integration in Studium, Ausbildung und Arbeitsleben in Deutschland.",
  ctaBtn: "Beratung kontaktieren",
},

};

/* ================= TYPES ================= */
interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  items: string[];
  center?: boolean;
  small?: boolean;
}

interface ProgramSectionProps {
  title: string;
  desc: string;
  left: InfoCardProps;
  right: InfoCardProps;
}

/* ================= PAGE ================= */
export default function ProgrammesPage() {
  const { lang } = useLang();
  const t = content[lang as "vi"];

  return (
    <main className="font-sans text-slate-900">
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/germany-hero.png"
            alt="Germany"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/70" />
        </div>

        <motion.div
          className="relative z-10 h-full flex items-center justify-center px-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl text-center text-white">
            <h1 className="text-4xl md:text-4xl font-bold whitespace-nowrap truncate">
              {t.headerTitle}
            </h1>
            <p className="mt-6 text-lg text-slate-200 leading-relaxed">
              {t.headerDesc}
            </p>
          </div>
        </motion.div>
      </section>
      

      <ProgramSection
        title={t.program1Title}
        desc={t.program1Desc}
        left={{
          icon: Briefcase,
          title: t.program1Jobs,
          items: t.program1JobList,
        }}
        right={{
          icon: Award,
          title: t.program1BenefitTitle,
          items: t.program1Benefits,
        }}
      />

      <ProgramSection
        title={t.program2Title}
        desc={t.program2Desc}
        left={{
          icon: Users,
          title: t.program2Target,
          items: t.program2TargetList,
        }}
        right={{
          icon: CheckCircle,
          title: t.program2BenefitTitle,
          items: t.program2Benefits,
        }}
      />
    </main>
  );
}

/* ================= COMPONENTS ================= */
function ProgramSection({
  title,
  desc,
  left,
  right,
}: ProgramSectionProps) {
  return (
    <section className="py-16 bg-slate-50 border-t">
      <div className="max-w-[1100px] mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">{title}</h2>
        <p className="mt-5 max-w-2xl mx-auto text-center text-slate-600">
          {desc}
        </p>

       <div className="mt-10 grid md:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
  <div className="flex justify-center self-start">
    <InfoCard {...left} small />
  </div>
  <InfoCard {...right} />
</div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, title, items, center, small }: InfoCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`bg-white border rounded-2xl shadow-sm hover:shadow-lg transition
        ${small ? "p-6 max-w-sm" : "p-8"}
      `}
    >
      {/* ICON + TITLE */}
      <div className="flex flex-col items-center mb-6">
        <Icon className="w-9 h-9 text-blue-800 mb-2" />
        <h3 className="text-lg font-semibold text-center">
          {title}
        </h3>
      </div>

      {/* CONTENT LIST */}
      <ul className="space-y-3">
        {items.map((item, idx) => (
          <li key={idx} className="flex gap-3">
            <CheckCircle className="w-4 h-4 mt-1 text-blue-700 shrink-0" />
            <span className="text-slate-600 leading-relaxed text-sm">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}