import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-10">

          {/* Left */}
          <div className="lg:col-span-2">
            <Image
              src="/logo.png"
              alt="Pavna School Logo"
              width={180}
              height={60}
              priority
            />

            <p className="mt-6 text-slate-600 leading-8">
              Empowering future leaders through holistic education,
              innovation, creativity and academic excellence.
            </p>

            {/* Campus */}
            <div className="mt-8">
              <h3 className="font-bold text-indigo-900 text-lg mb-5">
                Our Campus
              </h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="text-indigo-600 mt-1" size={22} />
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      Pavna School, Aligarh
                    </h4>
                    <p className="text-slate-500 text-sm mt-1">
                      Agra Highway, Near Gyan Mahavidyalaya,
                      Aligarh, Uttar Pradesh
                    </p>
                    <p className="text-indigo-600 font-medium mt-2">
                      <a href="tel:+918006409344">+91 8006409344</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="text-indigo-600 mt-1" size={22} />
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      Pavna International School
                    </h4>
                    <p className="text-slate-500 text-sm mt-1">
                      Sasni, Hathras, Uttar Pradesh
                    </p>
                    <p className="text-indigo-600 font-medium mt-2">
                      <a href="tel:+918266954007">+91 8266954007</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-indigo-900 mb-6">About</h3>
            <ul className="space-y-4 text-slate-600">
              <li><Link href="/overview">Overview</Link></li>
              <li><Link href="/vision-mission">Vision & Mission</Link></li>
              <li><Link href="/management">Management</Link></li>
              <li><Link href="/infrastructure">Infrastructure</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="text-xl font-bold text-indigo-900 mb-6">Academics</h3>
            <ul className="space-y-4 text-slate-600">
              <li><Link href="/faculty">Faculty</Link></li>
              <li><Link href="/curriculum">Curriculum</Link></li>
              <li><Link href="/assessment">Assessment</Link></li>
              <li><Link href="/sports">Sports</Link></li>
              <li><Link href="/library">Library</Link></li>
            </ul>
          </div>

          {/* Admissions */}
          <div>
            <h3 className="text-xl font-bold text-indigo-900 mb-6">Admissions</h3>
            <ul className="space-y-4 text-slate-600">
              <li><Link href="/admission-process">Admission Process</Link></li>
              <li><Link href="/apply-online">Apply Online</Link></li>
              <li><Link href="/fee-structure">Fee Structure</Link></li>
              <li><Link href="/prospectus">Prospectus</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2026 Pavna School. All Rights Reserved.
          </p>

          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-indigo-50 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition">
              <FaFacebook size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-indigo-50 flex items-center justify-center hover:bg-pink-500 hover:text-white transition">
              <FaInstagram size={18} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-indigo-50 flex items-center justify-center hover:bg-red-500 hover:text-white transition">
              <FaYoutube size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-indigo-50 flex items-center justify-center hover:bg-blue-600 hover:text-white transition">
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
}
