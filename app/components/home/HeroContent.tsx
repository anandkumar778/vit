import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 sm:gap-16 lg:gap-20 items-center">
        {/* ── Image collage ───────────────────────── */}
        <div className="relative order-1 mb-10 sm:mb-14 lg:mb-0">
          {/* Main image */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] sm:aspect-[16/12] lg:aspect-[4/3]">
            <Image
              src="/heroContent.png"
              alt="Students working together in the science lab at Pavna School"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Small overlapping image, bottom-left */}
          {/* <div className="absolute -bottom-8 sm:-bottom-10 -left-4 sm:-left-6 w-28 sm:w-36 md:w-44 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white">
            <Image
              src="/about-swim.jpg"
              alt="Pavna School student diving in at swim practice"
              fill
              sizes="200px"
              className="object-cover"
            />
          </div> */}
        </div>

        {/* ── Text content ────────────────────────── */}
        <div className="order-2 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-indigo-900 leading-tight tracking-tight">
            Welcome To Pavna School,
            <br className="hidden sm:block" /> Aligarh
          </h2>

          <div className="mt-6 space-y-4 text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            <p>
              Founded in 1998 by Shri Pawan Jain (Founder, Pavna Group), Pavna
              School (formerly DPS Aligarh) began as a dream to provide
              innovative, world-class education, shaping young minds in a
              supportive environment.
            </p>
            <p>
              We strive to ignite a passion for learning and develop
              practical skills for a rapidly evolving world. Our cultural
              tapestry cohesively envelops a nurturing, inclusive community
              where every student is empowered to achieve their full
              potential.
            </p>
            <p>
              Guided by our commitment to excellence, we dedicate ourselves
              to preparing students to be ethical, knowledgeable, and
              impactful leaders, ready to contribute to society and excel in
              their chosen fields.
            </p>
          </div>

          <Link
            href="/about"
            className="mt-8 sm:mt-10 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
          >
            Read More
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
