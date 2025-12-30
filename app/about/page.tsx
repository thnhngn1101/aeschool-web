"use client";

import { useLang } from "@/app/context/LanguageContext";

const content = {
  vi: {
    headerTitle: "Về AEschool",
    headerDesc:
      "AEschool là trung tâm tư vấn du học nghề Đức và đào tạo tiếng Đức, đồng hành cùng học viên Việt Nam trên hành trình học tập, làm việc và định cư bền vững tại CHLB Đức.",

    aboutTitle: "AEschool là gì?",
    aboutDesc:
      "AEschool là trung tâm tư vấn du học nghề Đức và đào tạo tiếng Đức, chuyên hỗ trợ học viên tiếp cận cơ hội học tập, làm việc và định cư tại Đức một cách minh bạch và bền vững. Chúng tôi không chỉ giúp học viên “đi Đức”, mà còn giúp đi đúng lộ trình và đi xa hơn trong tương lai.",

    coreTitle: "Giá trị cốt lõi",
    coreValues: [
      "Minh bạch – Uy tín",
      "Cá nhân hoá lộ trình",
      "Đồng hành dài hạn",
      "Lấy học viên làm trung tâm",
    ],

    missionTitle: "Sứ mệnh",
    missions: [
      "Mang đến cơ hội học tập và nghề nghiệp chất lượng cao tại Đức",
      "Đồng hành cùng học viên từ lúc bắt đầu đến khi ổn định cuộc sống",
      "Xây dựng lộ trình rõ ràng, phù hợp và bền vững",
    ],

    visionTitle: "Tầm nhìn",
    visions: [
      "Trở thành trung tâm du học nghề Đức uy tín hàng đầu tại Việt Nam",
      "Xây dựng cộng đồng học viên AEschool thành công tại Đức",
    ],

    teamTitle: "Đội ngũ tư vấn",
    teamDesc:
      "Đội ngũ AEschool gồm những người có kinh nghiệm trong lĩnh vực du học nghề Đức, am hiểu hệ thống đào tạo, quy trình visa và thị trường lao động tại Đức. Chúng tôi tư vấn trung thực, rõ ràng và đồng hành xuyên suốt cùng học viên.",
  },

  de: {
    headerTitle: "Über AEschool",
    headerDesc:
      "AEschool ist ein Beratungszentrum für duale Ausbildung und Deutschkurse und begleitet vietnamesische Lernende auf ihrem Weg zu Ausbildung, Arbeit und langfristigem Aufenthalt in Deutschland.",

    aboutTitle: "Was ist AEschool?",
    aboutDesc:
      "AEschool ist ein Beratungszentrum für duale Ausbildung und Deutschkurse und unterstützt Lernende transparent und nachhaltig beim Zugang zu Bildungs-, Arbeits- und Aufenthaltsperspektiven in Deutschland. Wir helfen nicht nur dabei, nach Deutschland zu gehen, sondern den richtigen Weg zu gehen und langfristig erfolgreich zu sein.",

    coreTitle: "Kernwerte",
    coreValues: [
      "Transparenz – Vertrauen",
      "Individuelle Bildungswege",
      "Langfristige Begleitung",
      "Lernende im Mittelpunkt",
    ],

    missionTitle: "Mission",
    missions: [
      "Bereitstellung hochwertiger Bildungs- und Berufsmöglichkeiten in Deutschland",
      "Begleitung der Lernenden von Anfang bis zur Lebensstabilität",
      "Klare, passende und nachhaltige Bildungswege",
    ],

    visionTitle: "Vision",
    visions: [
      "Ein führendes Beratungszentrum für duale Ausbildung in Vietnam zu werden",
      "Eine erfolgreiche AEschool-Gemeinschaft in Deutschland aufzubauen",
    ],

    teamTitle: "Beratungsteam",
    teamDesc:
      "Das AEschool-Team besteht aus erfahrenen Beraterinnen und Beratern im Bereich der dualen Ausbildung in Deutschland. Wir kennen das Ausbildungssystem, Visaverfahren und den deutschen Arbeitsmarkt genau und begleiten Lernende ehrlich und kontinuierlich.",
  },
};

export default function AboutPage() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <main>
      {/* HEADER */}
      <section className="border-b bg-slate-50 text-center">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h1 className="text-4xl md:text-5xl font-serift font-bold text-slate-900 text-center">
            {t.headerTitle}
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed text-center">
            {t.headerDesc}
          </p>
        </div>
      </section>

      {/* AE SCHOOL LÀ GÌ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 ">
          <div>
            <h2 className="text-3xl font-serif font-bold text-slate-900 leading-relaxed text-center">
              {t.aboutTitle}
            </h2>
            <p className="mt-6 text-slate-600 leading-relaxed">
              {t.aboutDesc}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-10 leading-relaxed text-center">
            <h3 className="font-semibold text-lg text-slate-900leading-relaxed text-center ">
              {t.coreTitle}
            </h3>
            <ul className="mt-6 space-y-3 text-slate-700 leading-relaxed text-center">
              {t.coreValues.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SỨ MỆNH – TẦM NHÌN */}
      <section className="bg-slate-50 border-t border-slate-200 py-24 leading-relaxed ">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 leading-relaxed ">
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 leading-relaxed text-center">
              {t.missionTitle}
            </h2>
            <ul className="mt-6 list-disc pl-6 text-slate-600 space-y-2">
              {t.missions.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 leading-relaxed text-center">
              {t.visionTitle}
            </h2>
            <ul className="mt-6 list-disc pl-6 text-slate-600 space-y-2">
              {t.visions.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ĐỘI NGŨ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            {t.teamTitle}
          </h2>
          <p className="mt-6 text-slate-600 max-w-3xl mx-auto">
            {t.teamDesc}
          </p>
        </div>
      </section>
    </main>
  );
}