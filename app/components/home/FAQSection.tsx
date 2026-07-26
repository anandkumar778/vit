"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: "curricula",
    question: "What Curricula Does Pavna School Offer?",
    answer:
      "Pavna School offers academic pathways to cater to diverse learning needs. Students can choose the Central Board of Secondary Education (CBSE) for a robust national curriculum.",
  },
  {
    id: "boarding",
    question: "Is Boarding Mandatory For All Students?",
    answer:
      "No, boarding is optional. Pavna School welcomes both day scholars and boarding students, and families can choose whichever option best suits their child's needs.",
  },
  {
    id: "ratio",
    question: "What Is The Student-Teacher Ratio?",
    answer:
      "We maintain a low student-teacher ratio to ensure every child receives personalised attention, mentorship, and support throughout their academic journey.",
  },
  {
    id: "admission",
    question: "How Does The Admission Process Work?",
    answer:
      "Admissions begin with an online enquiry, followed by campus visit, an interaction/assessment, and document verification. Our admissions team guides parents through every step.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-indigo-500 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3">
            Got Questions?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-indigo-950 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`
                  relative rounded-2xl overflow-hidden transition-all duration-200
                  ${
                    isOpen
                      ? "bg-indigo-50/70 ring-1 ring-indigo-200"
                      : "bg-slate-50 hover:bg-indigo-50/40"
                  }
                `}
              >
                {/* Left accent bar, only visible when open */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 transition-opacity duration-200 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                />

                <button
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-4 sm:gap-5 text-left px-5 sm:px-7 py-5 sm:py-6"
                >
                  {/* Number badge */}
                  <span
                    className={`
                      flex items-center justify-center shrink-0
                      w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-sm sm:text-base font-extrabold
                      transition-colors duration-200
                      ${
                        isOpen
                          ? "bg-indigo-600 text-white"
                          : "bg-white text-indigo-600 border border-indigo-100"
                      }
                    `}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 font-bold text-indigo-950 text-base sm:text-lg leading-snug">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-indigo-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Answer — smooth expand/collapse */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pl-[3.75rem] sm:pl-[4.75rem] pr-5 sm:pr-7 pb-5 sm:pb-6 text-slate-500 text-sm sm:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
