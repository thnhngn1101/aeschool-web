import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-white text-blue-950">
      <div className="max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight">
            Tư vấn Du học & Ngoại ngữ
            <br />
            <span className="text-blue-400">Định hướng tương lai vững chắc</span>
          </h1>

          <p className="mt-8 text-lg text-slate-300 max-w-xl">
            AEschool đồng hành cùng học viên trên hành trình du học Đức,
            đào tạo ngôn ngữ và phát triển nghề nghiệp quốc tế.
          </p>

          <div className="mt-12 flex gap-4">
            <Link
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-md font-semibold transition"
            >
              Liên hệ tư vấn
            </Link>

            <Link
              href="/programmes"
              className="border border-white/30 hover:border-white px-7 py-3 rounded-md font-semibold transition"
            >
              Xem chương trình
            </Link>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="h-[380px] rounded-xl bg-slate-700" />
        </div>
      </div>
    </section>
  );
}
