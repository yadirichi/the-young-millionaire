"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";  
import Link from "next/link";
import { MdMenu, MdClose } from "react-icons/md";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY < previousY) setIsOpen(false);
      setIsScrolled(currentY > 50);
      previousY = currentY;
    };

    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Courses", path: "https://learn.theyoungmillionaire.org/" },
    { name: "Blog", path: "https://learn.theyoungmillionaire.org/blog/financial-literacy" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        isScrolled 
          ? "bg-neutral-950/85 backdrop-blur-lg border-b border-white/10 shadow-lg py-1" 
          : "bg-transparent py-4"
      } ${isOpen ? "max-lg:bg-[#352216] max-lg:border-0 max-lg:shadow-none max-lg:transition-none" : ""} text-[#F4EFE6]`}
    >
      <div className="w-full mx-auto h-20 flex items-center justify-between px-6 md:px-12 lg:px-16">
        
        {/* LOGO AREA */}
        <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center group">
          <Image 
            src="/logo.png" 
            alt="The Young Millionaire" 
            loading="eager"
            height={800}
            width={800}
            className="h-25 w-auto group-hover:scale-105 transition-transform drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" 
          />
        </Link>

        {/* DESKTOP LINKS - Pure white with deep drop-shadow */}
        <div className="hidden lg:flex items-center gap-8 font-medium">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.path}
              className="text-white text-sm hover:text-amber-100 text-shadow-lg text-shadow-black/40 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="/#courses" 
            className="px-6 py-2.5 bg-amber-300 hover:bg-amber-400 text-amber-900 font-bold rounded-full transition-all hover:scale-105 shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
          >
            Start Learning
          </a>
        </div>

        {/* MOBILE HAMBURGER BUTTON - Drop-shadowed for background contrast */}
        <button aria-label="Toggle navigation" aria-expanded={isOpen} 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-3xl text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] hover:text-amber-400 transition-colors"
        >
          {isOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden absolute top-[100%] left-0 w-full bg-[#352216] max-h-[calc(100dvh-7rem)] overflow-y-auto border-b border-white/10 shadow-2xl flex flex-col"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.path}
                onClick={() => setIsOpen(false)} 
                className="px-6 py-5 border-b border-white/10 text-lg font-medium text-white hover:text-amber-400 hover:bg-white/5 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="p-6">
              <a 
                href="/#courses" 
                onClick={() => setIsOpen(false)}
                className="flex justify-center px-6 py-4 bg-amber-500 text-[#1C130D] font-bold rounded-xl text-lg shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
              >
                Start Learning
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}