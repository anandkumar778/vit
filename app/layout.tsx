import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pavna School | Empowering Future Leaders",
  description:
    "Pavna School offers holistic education, innovation, creativity and academic excellence across campuses in Aligarh and Hathras, Uttar Pradesh.",
  keywords: "Pavna School, Aligarh, Hathras, school admission, CBSE school UP",
  openGraph: {
    title: "Pavna School | Empowering Future Leaders",
    description:
      "Holistic education, innovation and academic excellence at Pavna School, Uttar Pradesh.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased font-sans">
        <Navbar />
        <main className="m-0 t-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className="min-h-screen m-0 p-0 overflow-x-hidden">
//         <Navbar />

//         {/* Navbar ki height = 80px */}
//         <main className="m-0 p-0">
//           {children}
//         </main>
//          <Footer />
//       </body>
//     </html>
//   );
// }