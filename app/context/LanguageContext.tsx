"use client";

import { createContext, useContext, useState } from "react";

type Lang = "vi" | "de";

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({
  lang: "vi",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("vi");

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
const content = {
  vi: {
    why: {
      title: "Vì sao chọn AEschool?",
      desc:
        "AEschool – Không chỉ là tư vấn, mà là người đồng hành cùng học viên trong suốt hành trình học tập và làm việc tại Đức.",
      items: [
        {
          title: "Lộ trình cá nhân hóa",
          desc: "Tư vấn theo năng lực, hoàn cảnh và mục tiêu của từng học viên.",
        },
        {
          title: "Đào tạo tiếng Đức bài bản",
          desc: "Đào tạo từ A1 đến B2, sát thực tế và kỳ thi.",
        },
        {
          title: "Hồ sơ – Visa trọn gói",
          desc: "Hỗ trợ toàn diện từ chuẩn bị hồ sơ đến xuất cảnh.",
        },
        {
          title: "Đối tác uy tín tại Đức",
          desc: "Hợp tác với doanh nghiệp và trường nghề chất lượng cao.",
        },
        {
          title: "Đồng hành lâu dài",
          desc: "Hỗ trợ học viên cả trước và sau khi sang Đức.",
        },
        {
          title: "Minh bạch – rõ ràng",
          desc: "Quy trình tư vấn minh bạch, cam kết đúng lộ trình.",
        },
      ],
    },
  },

  de: {
    why: {
      title: "Warum AEschool?",
      desc:
        "AEschool – Nicht nur Beratung, sondern ein zuverlässiger Begleiter während des gesamten Bildungs- und Arbeitswegs in Deutschland.",
      items: [
        {
          title: "Individuelle Lernwege",
          desc: "Beratung basierend auf Fähigkeiten, Situation und persönlichen Zielen.",
        },
        {
          title: "Professionelle Deutschkurse",
          desc: "Deutschunterricht von A1 bis B2 – praxisnah und prüfungsorientiert.",
        },
        {
          title: "Komplette Visa-Unterstützung",
          desc: "Ganzheitliche Unterstützung von der Bewerbung bis zur Ausreise.",
        },
        {
          title: "Zuverlässige Partner in Deutschland",
          desc: "Zusammenarbeit mit hochwertigen Unternehmen und Berufsschulen.",
        },
        {
          title: "Langfristige Begleitung",
          desc: "Unterstützung vor und nach der Ankunft in Deutschland.",
        },
        {
          title: "Transparenz & Vertrauen",
          desc: "Klare Prozesse, ehrliche Beratung und verbindliche Zusagen.",
        },
      ],
    },
  },
};