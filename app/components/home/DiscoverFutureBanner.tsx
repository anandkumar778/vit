import Image from "next/image";
import { Download } from "lucide-react";

export default function DiscoverFutureBanner() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-950 shadow-2xl">
          {/* Faint dot-grid texture */}
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,.8) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          {/* Soft glow accents */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-indigo-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 items-stretch">
            {/* ── Text content ─────────────────────── */}
            <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-20">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 bg-white/5 border border-cyan-400/40 backdrop-blur-sm text-cyan-300 text-xs sm:text-sm font-medium px-4 py-2 rounded-full mb-6 sm:mb-8">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shrink-0" />
                Inspiring Students To Learn, Grow And Lead
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                <span className="text-white">Discover The Future Of</span>
                <br />
                <span className="text-orange-400">Learning At Pavna</span>
              </h2>

              {/* Divider + highlights */}
              <div className="mt-6 sm:mt-8 border-l-2 border-orange-400 pl-4 sm:pl-5">
                <p className="text-white font-semibold text-sm sm:text-base">
                  Academic Excellence
                  <span className="text-orange-400 mx-2">•</span>
                  Leadership Skills
                </p>
                <p className="mt-2 text-indigo-200 text-sm sm:text-base">
                  Understanding The Path Of Learning At Pavna.
                </p>
              </div>

              {/* CTA */}
              <a
                href="/brochure.pdf"
                download
                className="mt-8 sm:mt-10 inline-flex items-center gap-2.5 bg-indigo-400 hover:bg-yellow-300 text-indigo-950 font-bold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-lg shadow-yellow-500/20 transition-all hover:scale-105 active:scale-95"
              >
                Download Brochure
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-950/10">
                  <Download size={14} />
                </span>
              </a>
            </div>

            {/* ── Photo ────────────────────────────── */}
            <div className="relative h-64 sm:h-80 lg:h-auto">
              <Image
                src="/student-library.png"
                alt="Pavna School student in the library"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top lg:object-center"
                priority
              />
              {/* Blend the photo into the indigo panel */}
              <div className="absolute inset-y-0 left-0 w-16 sm:w-24 lg:w-40 bg-gradient-to-r from-indigo-950 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-16 lg:hidden bg-gradient-to-b from-indigo-950 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
