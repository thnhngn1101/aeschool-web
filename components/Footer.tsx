export default function Footer() {
  return (
    <footer className="bg-blue-950 text-slate-300">

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className=" text-white">
          © {new Date().getFullYear()} AEschool. All rights reserved.
        </p>

        <a
          href="https://www.facebook.com/aeschool.duhocngoaingu.edu.vn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook AEschool"
          className="flex items-center gap-2 text-white hover:text-blue-800 transition"
        >
          {/* Facebook SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12Z" />
          </svg>

          <span className="text-sm">AEschool Fanpage</span>
        </a>
      </div>
    </footer>
  );
}
