'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiFileText, FiArrowRight, FiPlay, FiMapPin, FiCalendar } from "react-icons/fi";

export default function ProjectsPage() {
  return (
    <div className="w-full bg-[#FDF8F3] text-neutral-900 font-sans selection:bg-amber-400 selection:text-black">
      
      {/* =========================================
          1. PROJECTS HERO BANNER
      ========================================= */}
      <section className="relative w-full pt-40 pb-32 md:pt-52 md:pb-40 px-6 flex flex-col items-center text-center overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/projects-bg.svg" 
            alt="Students collaborating"
            fill
            className="object-cover"
            priority
          />
          {/* Sleek dark overlay to make the white text pop */}
          <div className="absolute inset-0 bg-neutral-900/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#FDF8F3]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block py-1.5 px-5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-sm tracking-widest uppercase mb-6 backdrop-blur-md border border-amber-400/30 shadow-lg"
          >
            Our Impact
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.1] drop-shadow-xl mb-6"
          >
            Building Wealth <br />
            <span className="text-amber-400">One Youth at a Time.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-100 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-lg"
          >
            Our projects are designed to make financial literacy real, fun, and life-changing for young Nigerians with school outreaches, mentorship programs, and practical tools like savings boxes and games.
          </motion.p>
        </div>
      </section>

      {/* =========================================
          2. FEATURED PROJECT: BWARI OUTREACH
      ========================================= */}
      <section className="py-24 px-6 relative overflow-hidden">
        {/* Decorative Background Blob */}
        <div className="absolute top-20 left-[-10%] w-[400px] h-[400px] bg-amber-200/40 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            
            {/* Left Side: Context & Buttons */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col items-start"
            >
              {/* Date & Location Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-blue-100 text-blue-800 font-bold text-xs tracking-wider uppercase">
                  <FiMapPin /> Bwari, FCT
                </span>
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-neutral-200 text-neutral-700 font-bold text-xs tracking-wider uppercase">
                  <FiCalendar /> May 20th
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-neutral-900 leading-[1.1] mb-6">
                Government Science & Technical College
              </h2>
              
              <p className="text-lg text-neutral-600 font-medium leading-relaxed mb-8">
                We brought the Next-Gen Financial Literacy experience directly to the students. Through fun, hands-on workshops, savings box giveaways, and our signature guidebook, we empowered teens with the knowledge and tools to take control of their money, and their future.
              </p>

              <Link 
                href="https://drive.google.com/file/d/1F-n2sLfYA2W4BoU_l2xMHsa4pRlYnXBo/view?usp=sharing"
                target="_blank"
                className="inline-flex items-center gap-3 bg-white border-2 border-neutral-200 hover:border-amber-500 hover:text-amber-600 text-neutral-900 font-bold py-3.5 px-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <FiFileText className="text-xl" />
                See Event Booklet
              </Link>
            </motion.div>

            {/* Right Side: Visual Graphic / Intro Image */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7 relative"
            >
              <div className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-neutral-200 shadow-2xl border-4 border-white">
                <Image 
                  src="/images/bwari-student-group.webp" 
                  alt="Students at GSTC Bwari holding Teen, But Rich savings boxes and guidebooks"
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 58vw, 740px"
                  className="object-cover"
                />
              </div>
              
              {/* Canva-style floating decorative element */}
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-amber-400 rounded-3xl -rotate-12 -z-10" />
            </motion.div>

          </div>

          {/* =========================================
              THE YOUTUBE EMBED (Floating Cinema Style)
          ========================================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-5xl mx-auto flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="h-px w-12 bg-neutral-300" />
              <h3 className="text-xl font-bold text-neutral-900 tracking-tight">Watch What Happened</h3>
              <span className="h-px w-12 bg-neutral-300" />
            </div>

            <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(245,158,11,0.2)] border-[8px] md:border-[12px] border-white bg-neutral-100 group">
              
              <div className="absolute inset-0 bg-amber-400/20 animate-pulse -z-10" />

              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-xl"
                src="https://www.youtube.com/embed/6L8PcAa413g?rel=0"
                title="GSTC Bwari Outreach Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
              
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          3. OUTREACH CTA SECTION
      ========================================= */}
      <section className="relative py-24 px-6 bg-[#161311] overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight mb-6">
            Bring The Young Millionaire to your school.
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 font-medium mb-10 max-w-2xl mx-auto">
            We are actively looking for secondary schools, youth hubs, and communities to host our next financial literacy workshop. 
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/contact?subject=Invite+To+School"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-600 text-neutral-950 md:text-lg font-black py-4 px-10 rounded-full shadow-[0_10px_30px_rgba(245,158,11,0.2)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Invite Us <FiArrowRight />
            </Link>
            <Link 
              href="https://selar.com/showlove/theyoungmillionaire"
              className="inline-flex items-center justify-center bg-white/5 border-2 border-white/10 hover:border-amber-500 hover:bg-white/10 text-white md:text-lg font-bold py-4 px-10 rounded-full transition-all duration-300"
            >
              Sponsor an Outreach
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}