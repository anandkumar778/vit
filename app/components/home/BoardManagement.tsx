import Image from "next/image";

interface BoardMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

const boardMembers: BoardMember[] = [
  {
    id: "priya-jain",
    name: "Ms. Priya Jain",
    role: "Our Chairperson",
    bio: "At Pavna School (formerly DPS Aligarh), we take pride in shaping not only bright minds but also compassionate hearts. For us, education is a holistic journey that extends beyond academic success, nurturing emotional well-being, moral values, and resilience. We believe learning should be a joyful and enriching experience, free from undue pressure. By fostering a positive and stress-free environment, we empower students to explore their unique potential with confidence. This approach instills a genuine love for learning, sharpens focus, and helps shape well-rounded individuals prepared to thrive in all aspects of life.",
    image: "/board.png",
  },
  // Add more board members here — the layout below supports any number of them.
];

export default function BoardOfManagement() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-extrabold text-indigo-950 tracking-tight mb-10 sm:mb-14">
          School Board Of Management
        </h2>

        {/* Member cards */}
        <div className="space-y-8 sm:space-y-10">
          {boardMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 lg:p-12"
            >
              <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr] gap-6 sm:gap-8 lg:gap-12 items-start">
                {/* Photo — dashed frame */}
                <div className="mx-auto sm:mx-0 w-full max-w-[260px] sm:max-w-none">
                  <div className="p-2.5 sm:p-3 border-2 border-dashed border-slate-300 rounded-3xl">
                    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(min-width: 1024px) 260px, (min-width: 640px) 220px, 260px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="text-center sm:text-left">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-indigo-950">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-indigo-900 font-semibold uppercase tracking-wide text-sm sm:text-base">
                    {member.role}
                  </p>
                  <p className="mt-5 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
