import Link from "next/link";
import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaTiktok, FaYoutube } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#1A120C] text-[#D4C4B5] border-t border-[#3A2E24] py-16 px-6">
      
      {/* 1. Changed to flex-col on mobile, md:flex-row on desktop */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-10 justify-between">
        
        {/* COLUMN 1: Brand & Socials */}
        <div className="md:w-1/3">
          <Link href="/" className="inline-block mb-6">
             <Image
               src="/coin-logo.png"
               alt="The Young Millionaire"
               height={800}
               width={800}
               // Cleaned up duplicate width classes (was w-25 w-auto)
               className="h-24 w-auto hover:opacity-80 transition-opacity"
             />
          </Link>
          <p className="text-sm leading-relaxed mb-6">
              {/* Hid the <br/> on mobile so the text flows naturally */}
              The Young Millionaire is the next-generation <span className="hidden md:inline"><br /></span>financial literacy platform for young people.          
          </p>
          <a href="https://community.unesco.org/milAlliance/s/contact/003Sm00000l5iKGIAY/yadirichi-oyibo?language=en_US" target="_blank" rel="noopener noreferrer" className="text-sm text-amber-500 font-bold flex items-center gap-2" >
            A Proud Member of the UNESCO MIL Alliance <FiExternalLink /> 
          </a> 

          {/* SOCIAL MEDIA ICONS */}
          <div className="flex items-center gap-4 mt-8">
            <a href="https://www.instagram.com/theyoungmillionairetym" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-[#3A2E24] flex items-center justify-center hover:bg-amber-500 hover:text-[#1A120C] transition-all duration-300 hover:-translate-y-1">
              <FaInstagram className="text-lg" />
            </a>
            <a href="https://www.facebook.com/theyoungmillionairetym" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-[#3A2E24] flex items-center justify-center hover:bg-amber-500 hover:text-[#1A120C] transition-all duration-300 hover:-translate-y-1">
              <FaFacebookF className="text-lg" />
            </a>
            <a href="https://www.linkedin.com/company/the-young-millionaire" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-[#3A2E24] flex items-center justify-center hover:bg-amber-500 hover:text-[#1A120C] transition-all duration-300 hover:-translate-y-1">
              <FaLinkedinIn className="text-lg" />
            </a>
            <a href="https://www.tiktok.com/@theyoungmillionairetym" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-10 h-10 rounded-full bg-[#3A2E24] flex items-center justify-center hover:bg-amber-500 hover:text-[#1A120C] transition-all duration-300 hover:-translate-y-1">
              <FaTiktok className="text-lg" />
            </a>
            <a href="https://www.youtube.com/@TheYoungMillionaireTYM" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full bg-[#3A2E24] flex items-center justify-center hover:bg-amber-500 hover:text-[#1A120C] transition-all duration-300 hover:-translate-y-1">
              <FaYoutube className="text-lg" />
            </a>
          </div>
        </div>

        {/* COLUMN 2: Legal */}
        <div>
          {/* 2. Removed pt-10 on mobile so the vertical gaps remain even, kept it for desktop */}
          <h4 className="text-[#F4EFE6] font-bold mb-5 md:pt-10 uppercase tracking-widest text-sm">Get involved</h4>
          <ul className="space-y-4 text-sm mb-8">
            <li><Link href="/our-model" className="hover:text-amber-400">Our Model</Link></li>
            <li><Link href="/volunteer" className="hover:text-amber-400">Volunteer</Link></li>
            <li><Link href="/donate" className="hover:text-amber-400">Donate</Link></li>
            <li><Link href="/contact-us" className="hover:text-amber-400">Contact Us</Link></li>
          </ul>
          <h4 className="text-[#F4EFE6] font-bold mb-5 uppercase tracking-widest text-sm">Legal</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/privacy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-amber-400 transition-colors">Terms of Service</Link></li>
            <li><Link href="/refunds" className="hover:text-amber-400 transition-colors">Refund Policy</Link></li>
          </ul>
        </div>

        {/* COLUMN 3: Newsletter / CTA */}
        <div>
          <h4 className="text-[#F4EFE6] font-bold mb-6 md:pt-10 uppercase tracking-widest text-sm">Grow Richer</h4>
          
          <p className="text-sm mb-6 leading-relaxed text-justify max-w-[10rem]">
           Get money tips, free resources, and much more. 
          </p>
          
          <Link 
            href="https://learn.theyoungmillionaire.org/newsletter" 
            className="inline-block w-[12rem] md:w-auto text-center px-6 py-3 bg-[#3A2E24] hover:bg-amber-500 hover:text-[#1A120C] text-[#F4EFE6] font-bold rounded-xl transition-all"
          >
            Get Free Access
          </Link>
        </div>

      </div>

      {/* BOTTOM COPYRIGHT */}
      {/* 4. Added text-center for mobile, md:text-left for desktop to keep it clean when stacked */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#3A2E24] flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 text-xs text-[#887A6D]">
        <p>© {new Date().getFullYear()} The Young Millionaire Development Network. All rights reserved.</p>
        <p>Designed for the next generation.</p>
      </div>
    </footer>
  );
}