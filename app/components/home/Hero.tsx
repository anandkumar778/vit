import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Trophy,
  Users,
  Microscope,
  Music,
  ShieldCheck,
  ArrowRight,
  Star,
  MapPin,
  GraduationCap,
  Building2,
} from "lucide-react";

/* ─── Stats ─────────────────────────────────────── */
const stats = [
  { icon: GraduationCap, value: "28+", label: "Years of Excellence" },
  { icon: Users,         value: "250+",   label: "Expert Faculty" },
  { icon: BookOpen,      value: "30,000+",label: "Alumni Worldwide" },
  { icon: Trophy,        value: "20,000+",label: "Awards & Honours" },
  { icon: Building2,     value: "6,000+", label: "Students Enrolled" },
];

/* ─── Features ──────────────────────────────────── */
const features = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    desc: "CBSE-aligned curriculum taught by experienced educators with personalised attention for every student.",
  },
  {
    icon: Microscope,
    title: "Modern Laboratories",
    desc: "State-of-the-art science, computer and language labs equipped with the latest technology.",
  },
  {
    icon: Trophy,
    title: "Sports & Athletics",
    desc: "Olympic-size playground, indoor sports hall and dedicated coaches for holistic physical development.",
  },
  {
    icon: Music,
    title: "Arts & Culture",
    desc: "Music, dance, fine arts and theatre programmes to nurture creativity and self-expression.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Campus",
    desc: "24/7 CCTV surveillance, trained security staff and a fully gated campus for complete peace of mind.",
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    desc: "Over 250 qualified teachers dedicated to inspiring curiosity, critical thinking and lifelong learning.",
  },
];

/* ─── Campuses ───────────────────────────────────── */
const campuses = [
  {
    name: "Pavna School, Aligarh",
    address: "Agra Highway, Near Gyan Mahavidyalaya, Aligarh, Uttar Pradesh",
    phone: "+91 8006409344",
    color: "from-indigo-600 to-indigo-800",
  },
  {
    name: "Pavna International School",
    address: "Sasni, Hathras, Uttar Pradesh",
    phone: "+91 8266954007",
    color: "from-orange-500 to-orange-600",
  },
];

export default function Home() {
  return (
    <>
      {/* ═══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════ */}
      <section className="relative flex items-center overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800  m-0 p-0 lg:min-h-[92vh] lg:py-0">
        {/* Background grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow blobs */}
        <div className="absolute -top-32 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-56 h-56 sm:w-80 sm:h-80 bg-orange-500 rounded-full blur-3xl opacity-15 pointer-events-none" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Right on desktop, TOP on mobile so the school is seen first on every screen size */}
          <div className="relative order-1 lg:order-2 w-full">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 to-transparent border border-white/20 scale-105 -rotate-2 hidden sm:block" />
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/school-campus.jpg"
                alt="Pavna School Campus"
                width={640}
                height={420}
                className="object-cover w-full h-[200px] xs:h-[240px] sm:h-[300px] md:h-[360px] lg:h-[420px]"
                priority
              />
            </div>
          </div>

          {/* Left / text content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-6 sm:mb-8">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
              Aligarh &amp; Hathras Campus
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Nurturing Future{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">
                Leaders
              </span>{" "}
              Through Holistic Education
            </h1>

            <p className="mt-5 sm:mt-6 text-indigo-200 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
              Pavna School blends academic rigour with sports, arts and
              character-building to shape confident, compassionate citizens.
            </p>

            <p className="mt-3 text-orange-400 font-semibold text-sm sm:text-base">#BeYourself</p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-lg shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
              >
                Admission Open
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full backdrop-blur-sm transition-all hover:bg-white/10"
              >
                Learn More
              </Link>
            </div>

            {/* Quick ratings */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-white/80 text-xs sm:text-sm">
                Trusted by <strong className="text-white">30,000+</strong> families across UP
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-white/50 text-xs">
          <span>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════ */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-6 sm:mb-8">
            Impact of Pavna School Legacy
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="group flex flex-col items-center text-center p-4 sm:p-6 rounded-2xl hover:bg-indigo-50 transition-colors"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 group-hover:bg-indigo-600 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 transition-colors">
                  <Icon size={20} className="text-indigo-600 group-hover:text-white transition-colors" />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold text-indigo-900">{value}</span>
                <span className="mt-1 text-slate-500 text-xs sm:text-sm text-center">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES
      ══════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              Why Pavna School
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-indigo-900 leading-tight">
              Everything Your Child Needs to{" "}
              <span className="text-orange-500">Thrive</span>
            </h2>
            <p className="mt-4 text-slate-500 text-sm sm:text-base">
              From world-class infrastructure to passionate teachers — we provide
              the perfect environment for every learner.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-indigo-50 group-hover:bg-indigo-600 rounded-2xl flex items-center justify-center mb-5 sm:mb-6 transition-colors duration-300">
                  <Icon size={24} className="text-indigo-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-indigo-900 mb-3">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CAMPUSES
      ══════════════════════════════════════════════ */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              Our Campuses
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-indigo-900">
              Two Campuses, One Vision
            </h2>
            <p className="mt-4 text-slate-500 text-sm sm:text-base">
              Spread across Aligarh and Hathras, our campuses bring quality
              education closer to you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {campuses.map((c) => (
              <div
                key={c.name}
                className="relative rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-br ${c.color} p-6 sm:p-10 h-full text-white`}>
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-5 sm:mb-6">
                    <MapPin size={22} className="text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 break-words">{c.name}</h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">{c.address}</p>

                  <a
                    href={`tel:${c.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors break-all"
                  >
                    {c.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════ */}
      {/* <section className="bg-gradient-to-r from-indigo-700 to-indigo-900 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Begin Your Child's Journey?
          </h2>
          <p className="text-indigo-200 text-base sm:text-lg mb-8 sm:mb-10 max-w-xl mx-auto">
            Admissions are open for the 2025–26 academic year. Secure your
            child's seat today.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <Link
              href="/admission"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full shadow-lg shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
            >
              Apply Online
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-bold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full transition-all hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section> */}
    </>
  );
}
