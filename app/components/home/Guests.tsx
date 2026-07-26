import Image from "next/image";
import { Award } from "lucide-react";

interface Guest {
  id: string;
  name: string;
  role: string;
  image: string;
}

const guests: Guest[] = [
  {
    id: "shobhana-narayan",
    name: "Shobhana Narayan",
    role: "Renowned Kathak Dancer; Civil Servant",
    image: "/guest-shobhana-narayan.jpg",
  },
  {
    id: "shyama-chona",
    name: "Shyama Chona",
    role: "Educationist, Padma Bhushan, Padma Shri Awardee",
    image: "/guest-shyama-chona.jpg",
  },
  {
    id: "gopaldas-neeraj",
    name: "Gopaldas Neeraj",
    role: "Renowned Poet & Lyricist; Padma Shri, Padma Bhushan Awardee",
    image: "/guest-gopaldas-neeraj.jpg",
  },
  {
    id: "apj-abdul-kalam",
    name: "Dr. A.P.J. Abdul Kalam",
    role: "Former President",
    image: "/apj.png",
  },
];

export default function DistinguishedGuests() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-8 w-1.5 rounded-full bg-orange-400" />
            <span className="text-indigo-600 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
              Our Legacy
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-indigo-950 leading-tight">
            Distinguished Guests At Pavna School Legacy
          </h2>
        </div>

        {/* Guest cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {guests.map((guest) => (
            <div
              key={guest.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Photo */}
              <div className="relative w-full aspect-[4/5] overflow-hidden">
                <Image
                  src={guest.image}
                  alt={guest.name}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                {/* Accent top bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 to-orange-400" />
              </div>

              {/* Text */}
              <div className="p-4 sm:p-5">
                <div className="flex items-start gap-2">
                  <Award
                    size={16}
                    className="text-indigo-400 mt-0.5 shrink-0"
                    strokeWidth={2}
                  />
                  <h3 className="text-sm sm:text-base font-extrabold text-indigo-950 leading-snug">
                    {guest.name}
                  </h3>
                </div>
                <p className="mt-2 text-indigo-600 text-xs sm:text-sm leading-relaxed">
                  {guest.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
