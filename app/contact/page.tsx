"use client";

import Link from "next/link";
import { useLang } from "@/app/context/LanguageContext";

const content = {
  vi: {
    headerTitle: "Liên hệ AEschool",
    headerDesc:
      "AEschool luôn sẵn sàng đồng hành và tư vấn lộ trình học tập – làm việc tại Đức phù hợp nhất cho bạn.",

    infoTitle: "Thông tin liên hệ",
    fanpageLabel: "Fanpage",
    fanpageName: "Trung tâm tư vấn Du học – Ngoại ngữ AE",
    hotlineLabel: "Hotline",
    addressLabel: "Địa chỉ",
    address:
      "7–9 Nguyễn Bỉnh Khiêm, Phường Sài Gòn, TP. Hồ Chí Minh",

    backHome: "Quay về trang chủ",
  },

  de: {
    headerTitle: "Kontakt AEschool",
    headerDesc:
      "AEschool begleitet Sie zuverlässig und berät Sie individuell bei Ihrem Bildungs- und Karriereweg in Deutschland.",

    infoTitle: "Kontaktinformationen",
    fanpageLabel: "Facebook-Seite",
    fanpageName: "AE – Beratungszentrum für Auslandsstudium & Sprachen",
    hotlineLabel: "Hotline",
    addressLabel: "Adresse",
    address:
      "7–9 Nguyen Binh Khiem, Saigon Ward, Ho-Chi-Minh-Stadt, Vietnam",

    backHome: "Zurück zur Startseite",
  },
};

export default function ContactPage() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <main>
      {/* HEADER */}
      <section className="border-b bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h1 className="text-4xl md:text-5xl font-serift font-bold text-slate-900 text-center">
            {t.headerTitle}
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed text-center">
            {t.headerDesc}
          </p>
        </div>
      </section>

      {/* INFO */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-serift font-bold text-slate-950">
              {t.infoTitle}
            </h2>

            <ul className="mt-8 space-y-4 text-slate-700">
              <li>
                <strong>{t.fanpageLabel}:</strong>{" "}
                <a
                  href="https://www.facebook.com/aeschool.duhocngoaingu.edu.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-900 hover:underline"
                >
                  {t.fanpageName}
                </a>
              </li>

              <li>
                <strong>{t.hotlineLabel}:</strong> +84 286 283 6800
              </li>

              <li>
                <strong>{t.addressLabel}:</strong> {t.address}
              </li>
            </ul>

            <Link
              href="/"
              className="inline-block mt-10 bg-blue-950 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-800 transition"
            >
              {t.backHome}
            </Link>
          </div>

          {/* MAP */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <iframe
              title="Google Map AEschool"
              src="https://www.google.com/maps?q=7-9%20Nguyen%20Binh%20Khiem%20Quan%201%20HCM&output=embed"
              className="w-full h-[360px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}