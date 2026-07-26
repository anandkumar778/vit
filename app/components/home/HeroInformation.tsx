"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Bot,
  Palette,
  Activity,
  Sprout,
  Brain,
  BedDouble,
  Presentation,
  Bus,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface LearningPathItem {
  id: string;
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  image: string;
}

const learningPath: LearningPathItem[] = [
  {
    id: "ai-robotics",
    icon: Bot,
    label: "AI & Robotics",
    title: "AI & Robotics",
    description:
      "The future belongs to creators and problem-solvers, and Pavna prepares students for that future today. Our dedicated AI and Robotics program introduces students to computational thinking and, through project-based challenges and competitions, enables them to design, build, and program intelligent systems, gaining real-world STEM skills in high demand across modern industries.",
    image: "/robot.png",
  },
  {
    id: "co-curricular",
    icon: Palette,
    label: "Co-Curricular Exposure",
    title: "Co-Curricular Exposure",
    description:
      "Beyond academics, students explore art, music, drama and debate — building confidence, creativity and communication skills that shape well-rounded individuals ready for the real world.",
    image: "/dans.png",
  },
  {
    id: "sports",
    icon: Activity,
    label: "State-of-the-Art Sports",
    title: "State-of-the-Art Sports",
    description:
      "World-class sports facilities and dedicated coaches help students build discipline, teamwork and physical fitness through a wide range of athletic programs.",
    image: "/sports.png",
  },
  {
    id: "holistic",
    icon: Sprout,
    label: "Holistic Development",
    title: "Holistic Development",
    description:
      "We nurture the mind, body and character of every child through a balanced blend of academics, values education and life skills.",
    image: "/holistic.png",
  },
  {
    id: "seel",
    icon: Brain,
    label: "SEEL Learning",
    title: "SEEL Learning",
    description:
      "Our Social, Emotional & Experiential Learning framework helps students build empathy, resilience and self-awareness alongside academic growth.",
    image: "/seed.png",
  },
  {
    id: "boarding",
    icon: BedDouble,
    label: "Boarding Life",
    title: "Boarding Life",
    description:
      "A safe, structured and caring residential environment where students grow in independence, responsibility and lifelong friendships.",
    image: "/learning-boarding.jpg",
  },
  {
    id: "faculty",
    icon: Presentation,
    label: "Teaching Faculty",
    title: "Teaching Faculty",
    description:
      "Over 250 experienced and passionate educators dedicated to inspiring curiosity, critical thinking and a genuine love for learning.",
    image: "/learning-faculty.jpg",
  },
  {
    id: "transport",
    icon: Bus,
    label: "Transport",
    title: "Transport",
    description:
      "A safe, GPS-tracked transport fleet connecting the campus to every corner of the city, giving parents complete peace of mind.",
    image: "/learning-transport.jpg",
  },
];

export default function LearningPathSection() {
  const [activeId, setActiveId] = useState(learningPath[0].id);
  const active = learningPath.find((item) => item.id === activeId)!;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          {/* Soft decorative glow behind the heading */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-indigo-100/60 rounded-full blur-3xl -z-10" />

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-indigo-300" />
            <span className="text-indigo-600 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
              Our Learning Philosophy
            </span>
            <span className="h-px w-8 bg-indigo-300" />
          </div>

          {/* Heading */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-indigo-950 leading-tight tracking-tight">
            Where Learning{" "}
            <span className="relative inline-block text-indigo-600">
              Inspires Greatness
              <svg
                viewBox="0 0 300 12"
                className="absolute left-0 -bottom-1 w-full h-3 text-orange-300"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C60 2 240 2 298 9"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mt-6 text-slate-500 text-sm sm:text-base">
            A quick insight into our students&apos; learning path
          </p>
        </div>

        {/* Mobile / tablet: horizontal scrollable chip tabs. Desktop: two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 lg:gap-8">
          {/* ── Tab list ─────────────────────────── */}
          <div
            className="
              flex lg:flex-col gap-3
              overflow-x-auto lg:overflow-x-visible
              lg:max-h-[560px] lg:overflow-y-auto
              pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0
              scrollbar-thin
            "
          >
            {learningPath.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`
                    group flex items-center gap-3 sm:gap-4 shrink-0 lg:shrink
                    w-[240px] sm:w-[280px] lg:w-full
                    text-left rounded-2xl border px-4 sm:px-5 py-3.5 sm:py-4
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-indigo-50 border-indigo-300 shadow-sm"
                        : "bg-white border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/40"
                    }
                  `}
                >
                  <span
                    className={`
                      flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full shrink-0
                      transition-colors duration-200
                      ${
                        isActive
                          ? "bg-indigo-600 text-white"
                          : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100"
                      }
                    `}
                  >
                    <Icon size={18} />
                  </span>

                  <span
                    className={`flex-1 text-xs sm:text-sm font-bold uppercase tracking-wide ${
                      isActive ? "text-indigo-950" : "text-slate-600"
                    }`}
                  >
                    {item.label}
                  </span>

                  <span
                    className={`
                      flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border shrink-0
                      transition-colors duration-200
                      ${
                        isActive
                          ? "bg-indigo-600 border-indigo-600 text-white"
                          : "border-indigo-200 text-indigo-500 group-hover:bg-indigo-100"
                      }
                    `}
                  >
                    <ArrowUpRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* ── Detail panel ─────────────────────── */}
          <div className="relative rounded-3xl border border-slate-100 bg-white shadow-[0_10px_40px_-15px_rgba(79,70,229,0.15)] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
              {/* Text */}
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-indigo-900 mb-4 sm:mb-6">
                  {active.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {active.description}
                </p>
              </div>

              {/* Image */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/13] md:aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
