import Image from "next/image";
import { Quote } from "lucide-react";

interface Leader {
  name: string;
  role: string;
  bio: string;
  image: string;
}

const principal: Leader = {
  name: "Ms. Arti Jha",
  role: "Principal",
  bio: "I am pleased and privileged to be the principal of Pavna School, Aligarh. Formerly known as DPS Aligarh, the institution has established a reputation for academic and holistic excellence through the hard work of our students, teachers, parents, and staff at a school with such a rich tradition both in and out of the classroom. We, on the other hand, do not believe in complacency. Our country's education is changing into a new form, shifting from content to concept. We, too, are committed and dedicated to overcoming the paradigm shift difficulty. The school is embracing and adjusting the modifications in a comprehensive manner.",
  image: "/principal.png",
};

export default function PrincipalMessage() {
  return (
    <section className="relative bg-gradient-to-b from-indigo-50/60 via-white to-white py-16 sm:py-24 lg:py-28 overflow-hidden">
      {/* Faint decorative backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-indigo-100/50 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-orange-100/40 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10 lg:gap-16 items-start">
          {/* ── Portrait, layered classical frame ───────── */}
          <div className="mx-auto lg:mx-0 w-full max-w-[300px] lg:max-w-none">
            <div className="relative">
              {/* outer thin gold-toned ring, offset */}
              <div className="absolute -inset-3 rounded-[2.25rem] border border-orange-200" />
              {/* inner indigo card */}
              <div className="relative p-3 rounded-[2rem] bg-white shadow-[0_20px_60px_-20px_rgba(49,46,129,0.35)] border border-indigo-100">
                <div className="relative w-full aspect-[4/5] rounded-[1.5rem] overflow-hidden ring-1 ring-indigo-900/5">
                  <Image
                    src={principal.image}
                    alt={principal.name}
                    fill
                    sizes="(min-width: 1024px) 340px, 300px"
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Ribbon-style role badge */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-indigo-900 text-white text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] px-5 py-2 rounded-full shadow-lg">
                Principal&apos;s Message
              </div>
            </div>
          </div>

          {/* ── Message ──────────────────────────────────── */}
          <div className="relative text-center lg:text-left pt-8 lg:pt-2">
            {/* Large watermark quote mark */}
            <Quote
              className="absolute -top-4 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 text-indigo-100 -z-10"
              size={96}
              strokeWidth={1}
              fill="currentColor"
            />

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-indigo-950">
              {principal.name}
            </h2>

            <div className="mt-3 flex items-center justify-center lg:justify-start gap-3">
              <span className="h-px w-8 bg-orange-300" />
              <p className="text-indigo-900 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm">
                {principal.role}
              </p>
              <span className="h-px w-8 bg-orange-300 lg:hidden" />
            </div>

            <p className="mt-7 font-serif text-slate-700 text-base sm:text-lg leading-relaxed sm:leading-loose max-w-2xl mx-auto lg:mx-0">
              <span className="float-left text-5xl sm:text-6xl font-serif font-bold text-indigo-900 leading-[0.8] pr-2 pt-1">
                {principal.bio.charAt(0)}
              </span>
              {principal.bio.slice(1)}
            </p>

            <p className="mt-8 font-serif italic text-indigo-900 text-lg">
              — {principal.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
