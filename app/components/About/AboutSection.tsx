import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Eye,
  GraduationCap,
  Users,
  Trophy,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "CBSE Curriculum",
    desc: "A robust, nationally-recognised academic pathway for every student.",
  },
  {
    icon: Users,
    title: "250+ Expert Faculty",
    desc: "Experienced educators dedicated to personalised student growth.",
  },
  {
    icon: Trophy,
    title: "28+ Years Legacy",
    desc: "Decades of academic excellence and holistic development.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure Campus",
    desc: "24/7 surveillance and a fully gated, child-safe environment.",
  },
];

export default function AboutSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Heading ──────────────────────────────── */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-orange-500 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3">
            About Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-indigo-950 tracking-tight">
            Welcome To Pavna School, Aligarh
          </h2>
        </div>

        {/* ── Image + Introduction ─────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 items-center mb-16 sm:mb-20">
          <div className="relative order-1 rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
            <Image
              src="/about-school.jpg"
              alt="Pavna School campus"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>

          <div className="order-2 text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-indigo-950 mb-4">
              A Legacy Of Academic & Holistic Excellence
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Founded in 1998 by Shri Pawan Jain (Founder, Pavna Group), Pavna
              School (formerly DPS Aligarh) began as a dream to provide
              innovative, world-class education, shaping young minds in a
              supportive environment. We strive to ignite a passion for
              learning and develop practical skills for a rapidly evolving
              world, nurturing every student to achieve their full potential.
            </p>

            <Link
              href="/about"
              className="mt-6 sm:mt-8 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-7 sm:px-8 py-3.5 rounded-full shadow-lg shadow-indigo-600/25 transition-all hover:scale-105 active:scale-95"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* ── Mission & Vision ─────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
          <div className="bg-indigo-50/60 rounded-3xl p-7 sm:p-9 border border-indigo-100">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-5">
              <Target size={24} className="text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-indigo-950 mb-3">
              Our Mission
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To provide a nurturing, inclusive environment where every
              student is empowered to explore their unique potential, build
              strong values, and develop the skills needed to thrive in a
              rapidly evolving world.
            </p>
          </div>

          <div className="bg-orange-50/60 rounded-3xl p-7 sm:p-9 border border-orange-100">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-5">
              <Eye size={24} className="text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-indigo-950 mb-3">
              Our Vision
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To be a leading institution that shapes ethical, knowledgeable
              and impactful leaders — ready to contribute meaningfully to
              society and excel in their chosen fields.
            </p>
          </div>
        </div>

        {/* ── Highlights / Features ────────────────── */}
        <div>
          <h3 className="text-center text-xl sm:text-2xl font-bold text-indigo-950 mb-8 sm:mb-10">
            Why Families Choose Pavna
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 bg-indigo-50 group-hover:bg-indigo-600 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon
                    size={20}
                    className="text-indigo-600 group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h4 className="font-bold text-indigo-950 text-sm sm:text-base mb-2">
                  {title}
                </h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Final CTA ─────────────────────────────── */}
        <div className="mt-14 sm:mt-16 text-center">
          <Link
            href="/admission"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 sm:px-10 py-4 rounded-full shadow-lg shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
          >
            Admission Open
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
