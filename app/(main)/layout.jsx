import { Unbounded, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-heading",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: { default: "The Young Millionaire", template: "%s | The Young Millionaire" },
  description: "Financial literacy courses, school workshops and mentoring for young Nigerians.",
};

export default function MainLayout({ children }) {
  return (
    <div
      className={`
        ${unbounded.variable} 
        ${plusJakartaSans.variable} 
        ${plusJakartaSans.className} 
        relative w-full antialiased
      `}
    >
      <Navbar />
      <main className="relative w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}