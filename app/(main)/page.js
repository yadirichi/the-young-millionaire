'use client'; 

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { righteous } from '@/app/fonts';

import { 
  HiOutlineSparkles, 
  HiOutlineAcademicCap, 
  HiOutlineUserGroup
} from "react-icons/hi";
import { 
  FiArrowUpRight, 
  FiShield, 
  FiCheckCircle, 
  FiAward,
  FiChevronLeft,
  FiChevronRight,
  FiTrendingUp,
} from "react-icons/fi";
import { BiCoinStack } from "react-icons/bi";
import { FaArrowTrendUp } from "react-icons/fa6";


// --- DATA ARRAYS FOR CAROUSELS ---
const COURSES = [
  {
    tag: "Mindset & Psychology",
    level: "Beginner Friendly",
    title: "Think Like a Millionaire 101",
    desc: "Learn how wealthy people think, and start thinking that way too. A solid first step for anyone starting their financial literacy journey.",
    image: "/images/course-1.jpg", 
    link: "https://learn.theyoungmillionaire.org/b/think" 
  },
  {
    tag: "Money Management",
    level: "Intermediate",
    title: "Budget Without Giving Up Your Life",
    desc: "A financial literacy class online that helps you create a budget without killing your social life.",
    image: "/images/course-2.jpg",
    link: "https://learn.theyoungmillionaire.org/b/budgeting"
  },
  {
    tag: "Spending & Consumerism",
    level: "All Ages",
    title: "Spend Smarter Than Your Friends",
    desc: "Learn how to make better money choices, avoid common scams, and beat the pressure to overspend.",
    image: "/images/course-3.jpg",
    link: "https://learn.theyoungmillionaire.org/b/spending"
  },

  { tag: "Growth & Investment",
    level: "Easy to Learn",
    title: "Saving & Investing for the Life You Want",
    desc: "Even with a small income, you can save. This course helps you build habits that last.",
    image: "/images/course-4.jpg",
    link: "https://learn.theyoungmillionaire.org/b/saving-investing"
  },

  { tag: "Planning & Strategy",
    level: "All Ages",
    title: "Financial Planning for Beginners",
    desc: "It’s never too early to plan. Learn how to set goals and create a money roadmap. A top pick from our financial education online courses library.",
    image: "/images/course-5.jpg",
    link: "https://learn.theyoungmillionaire.org/b/planning"
  },

  { tag: "Income Generation",
    level: "Entry Level",
    title: "Make Your First Million Before 25",
    desc: "This is where we go all in. Learn step-by-step how to turn your ideas, skills, and habits into real income.",
    image: "/images/course-6.jpg",
    link: "https://learn.theyoungmillionaire.org/b/earning"
  },

];

const TESTIMONIALS = [
  {
    quote: "I learned how to put a scale of preference to every single expense.",
    name: "Jason",
    age: "17",
    role: "Outreach Graduate",
    image: "/images/jason.jpg"
  },
  {
    quote: "If you have an important expense coming up, you have to reduce your spending. I didnt know this before, but now I do.",
    name: "Esther & Ifunaya",
    age: "15 and 16",
    role: "Outreach Graduate",
    image: "/images/esther-ifunaya.jpg"
  },
  {
    quote: "I learned how valuable money is and how to compare prices before making any purchase. ",
    name: "Abigail",
    age: "16",
    role: "Outreach Graduate",
    image: "/images/abigail.jpg"
  }
];


export default function Main() {
  // --- CAROUSEL STATE ---
  const [activeCourse, setActiveCourse] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-play timers
  useEffect(() => {
    const courseTimer = setInterval(() => {
      setActiveCourse((prev) => (prev + 1) % COURSES.length);
    }, 6000);
    const testTimer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    
    return () => {
      clearInterval(courseTimer);
      clearInterval(testTimer);
    };
  }, []);

  return (
    <div className="w-full bg-white text-neutral-900 font-sans selection:bg-amber-400 selection:text-black">
      
      {/* =========================================
          1. HERO SECTION 
      ========================================= */}
   <section className="relative w-full min-h-[100dvh] overflow-hidden flex flex-col items-center pt-5 md:pt-8">

       {/* Desktop Background */}
      <Image
        src="/background-desktop.svg"
        alt="desktop background"
        fill
        sizes="90vw"
        className="object-cover object-center z-0 hidden md:block" 
        priority
      />
      {/* Mobile Background */}
      <Image
        src="/mobile-background.jpg"
        alt="mobile background"
        fill
        sizes="90vw"
        className="object-cover object-center z-0 block md:hidden" 
        priority
      />

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-20 flex flex-col items-center gap-8 px-4 w-full max-w-4xl"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150%] bg-black/30 blur-3xl -z-10 rounded-[100%]" />

          <div className="text-center pt-20 md:pt-8">
            <h1 className={`${righteous.className} text-6xl md:text-[150px] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-600 drop-shadow-[0_8px_12px_rgba(0,0,0,0.8)] leading-tight`}>
              Money Map
            </h1>
            <p className="text-sm md:text-lg text-white font-light drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)]">
              See the patterns behind your money decisions.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 150 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="absolute bottom-[-1%] lg:bottom-[-30%] left-1/2 -translate-x-1/2 w-[230%] md:w-[150%] lg:w-[110%] max-w-none z-10 pointer-events-none"      
        >
          <Image
            src="/characters.svg"
            alt="Characters"
            width={1000}
            height={900}
            className="w-full object-bottom drop-shadow-[0_-20px_40px_rgba(0,0,0,0.4)]"
            priority
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-12 md:bottom-20 z-30 flex justify-center w-full px-4"
        >
          <Link 
            href="/game"
            className="inline-block text-center bg-gradient-to-r from-yellow-400 to-amber-600 text-white md:text-xl font-bold py-4 md:py-5 px-8 md:px-12 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:from-yellow-500 hover:to-amber-700 hover:scale-105 active:scale-95 transition-all duration-300" 
          >
            Start Simulation
          </Link>
        </motion.div>
      </section>

      {/* =========================================
          2. UNESCO ACCREDITATION (Crisp White)
      ========================================= */}
      <section className="relative py-20 bg-gradient-to-b from-amber-50/40 to-white border-b border-neutral-100 overflow-hidden">
  <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-8">
    
        <div className="relative group cursor-default">
          {/* Glowing backdrop that pulses behind the pill */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full blur-md opacity-30 group-hover:opacity-60 transition duration-500" />
          
          <div className="relative grid grid-cols-[2rem_auto_2rem] items-center justify-items-center gap-2 rounded-full border border-amber-200 bg-white px-3 py-3 shadow-xl sm:gap-4 sm:px-6 md:px-8 md:py-4">
            <FiAward aria-hidden="true" className="text-3xl text-amber-500" />
            <span className="whitespace-nowrap text-center text-[min(3.6vw,0.875rem)] font-black uppercase leading-snug tracking-wide text-neutral-900 md:text-lg">
              Proud Member of the{" "}
              <span className="block md:inline">UNESCO MIL Alliance</span>
            </span>
            <span aria-hidden="true" className="relative flex size-4 md:size-5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex size-full rounded-full bg-amber-500" />
            </span>
          </div>
        </div>

    {/* THE COPY */}
          <div className="flex flex-col gap-4 mt-2 px-9">
            <h3 className="text-3xl md:text-4xl font-black text-neutral-900 tracking-tight">
              Connected Globally <br/> <span className="text-amber-500 text-xl tracking-wide">For Your Future.</span>
            </h3>
            <p className="text-base md:text-xl text-neutral-600 max-w-3xl mx-auto font-medium leading-relaxed">
              The Young Millionaire Development Network is a member of an alliance of over 100 countries working together to provide access to meaningful information and fight financial misinformation in Africa and beyond. 
            </p>
          </div>

        </div>
      </section>



   {/* =========================================
    APP SHOWCASE SECTION (Meet MillionR)
========================================= */}
<section className="relative pt-16 md:pt-24 px-6 bg-[#161311] overflow-hidden">
  {/* Ambient Background Glow */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] h-[150dvh] md:h-[600px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
    
    {/* TEXT CONTENT (Left) */}
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left pb-4 md:pb-20 md:pl-5"
    >
      <p className="text-amber-400 font-bold text-sm md:text-2xl tracking-wider uppercase mb-3 drop-shadow-md">
        Your personalized financial advisor
      </p>
      
      <h2 className="text-6xl md:text-6xl font-black tracking-tight text-white leading-[1] mb-10">
        in your pocket.
      </h2>
      
      <Link 
        href="/download"
        className="inline-flex items-center justify-center bg-gradient-to-r from-amber-200 to-amber-800 text-neutral-950 md:text-xl font-black py-4 md:py-5 px-8 md:px-12 rounded-full shadow-[0_10px_30px_rgba(245,158,11,0.3)] hover:from-amber-300 hover:to-amber-500 hover:scale-105 active:scale-95 transition-all duration-300"
      >
        Try MillionR For Free
      </Link>
    </motion.div>

    {/* IMAGE & FLOATING UI (Right) */}
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      // FIX 1: Set explicit heights here (400px mobile, 500px desktop) and added mt-10 for mobile spacing
      className="w-full md:w-1/2 flex justify-center items-end relative h-[400px] md:h-[500px] mt-10 md:mt-auto"
    >
      
      {/* FLOATING UI 1 */}
      <motion.div 
        animate={{ y: [0, -10, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 md:left-0 z-30 bg-white/10 backdrop-blur-xl border border-white/20 p-3 md:p-4 rounded-2xl shadow-xl"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xl border border-green-500/30">
            <FiTrendingUp />
          </div>
          <div className="text-left">
            <p className="text-xs text-neutral-300 font-medium">Goal Reached!</p>
            <p className="text-sm font-bold text-white">₦50,000 Made</p>
          </div>
        </div>
      </motion.div>

      {/* FLOATING UI 2 */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-22 md:top-29 right-0 md:right-3 lg:right-5 z-30 bg-white/10 backdrop-blur-xl border border-white/20 p-3 md:p-4 rounded-2xl shadow-xl"
      >
         <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 text-xl border border-amber-500/30">
            <BiCoinStack />
          </div>
          <div className="text-left">
            <p className="text-xs text-black lg:text-neutral-300 font-medium">Level Unlocked</p>
            <p className="text-sm font-bold text-black lg:text-white">The Dollar Hedge</p>
          </div>
        </div>
      </motion.div>

      {/* CROPPED PHONE CONTAINER */}
      {/* FIX 2: Matched the height exactly to the parent (400px mobile, 500px desktop) */}
      <div className="relative w-[280px] md:w-[340px] h-[399px] md:h-[500px] rounded-t-[3rem] p-2 pb-0">
        
        {/* FIX 3: Removed the broken mt-50 class */}
        <div className="w-full h-full rounded-t-[2.5rem] overflow-hidden bg-neutral-950 relative border-t border-x border-neutral-800">
          <Image 
            src="/images/millionr-mockup3.png" 
            alt="MillionR App Mockup"
            sizes="(min-width: 768px) 322px, 262px"
            fill
            className="object-cover object-top"
          />
        </div>
        
      </div>

    </motion.div>
  </div>
</section>



      {/* =========================================
    NEXT SECTION: THE METHODOLOGY (Canva/Graphic Design Style)
========================================= */}
      <section className="py-24 px-6 bg-[#FDF8F3] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          {/* REFINED, BALANCED HEADER */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >


      <div className="flex max-sm:flex-col justify-between md:items-center md:mx-5">

            <div className="">
                 <span className="inline-block py-1.5 px-4 rounded-full bg-amber-200/50 text-amber-700 font-bold text-sm tracking-widest uppercase mb-4">
                    The Playbook
                  </span>
                  {/* 3 Massive Words */}
                  <h2 className="text-5xl md:text-7xl font-black tracking-tight text-neutral-900 leading-none mb-6 ">
                    Actuallly <br/>Useful <br/>Skills.
                  </h2>
            </div>
               
      {/* The rest of the context as a smaller paragraph */}
      <p className="text-lg md:text-xl md:text-2xl text-neutral-600 font-medium leading-relaxed md:w-[280px] lg:min-w-2xl">
        Clear, practical money skills you can use right now to make smarter decisions and build a stronger future.
      </p>

      </div>
      
    </motion.div>

    {/* THREE GRAPHIC-STYLE CARDS */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* CARD 1: The Skills */}
      <div className="relative h-[420px] md:h-[480px] bg-white rounded-[2.5rem] p-8 md:p-10 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-100 group hover:shadow-[0_20px_40px_rgb(245,158,11,0.1)] transition-all duration-500">
        
        {/* Decorative Canva-style background bleed */}
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-amber-100 rounded-full mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-out" />

        {/* Massive Floating Graphic (Top Right Offset) */}
        <motion.div 
          animate={{ y: [0, -12, 0] }} 
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-8 -right-4 md:right-8"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-amber-300 to-amber-500 rounded-3xl rotate-12 flex items-center justify-center shadow-[0_15px_35px_rgba(245,158,11,0.4)] group-hover:rotate-6 transition-transform duration-500">
            {/* Counter-rotate the icon so it stands straight inside the tilted box */}
            <BiCoinStack className="text-white text-[70px] md:text-[85px] -rotate-12 drop-shadow-md" />
          </div>
        </motion.div>
        
        {/* Text anchored to the bottom */}
        <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10 md:right-10">
          <h3 className="text-2xl md:text-xl lg:text-3xl font-black text-neutral-900 mb-3">
            The Money Playbook
          </h3>
          <p className="text-neutral-600 text-base md:text-sm lg:text-lg font-medium leading-relaxed">
            Learn exactly how to budget, save, and invest your cash to build real wealth starting today, all from young people like you.
          </p>
        </div>
      </div>

      {/* CARD 2: The Outreaches */}
      <div className="relative h-[420px] md:h-[480px] bg-white rounded-[2.5rem] p-8 md:p-10 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-100 group hover:shadow-[0_20px_40px_rgb(245,158,11,0.1)] transition-all duration-500">
        
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-yellow-100 rounded-full mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-out" />

        <motion.div 
          animate={{ y: [0, -10, 0] }} 
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-8 -right-4 md:right-8"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-yellow-300 to-amber-400 rounded-3xl -rotate-6 flex items-center justify-center shadow-[0_15px_35px_rgba(250,204,21,0.4)] group-hover:rotate-0 transition-transform duration-500">
            <HiOutlineAcademicCap className="text-white text-[70px] md:text-[85px] rotate-6 group-hover:rotate-0 transition-transform duration-500 drop-shadow-md" />
          </div>
        </motion.div>
        
        <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10 md:right-10">
          <h3 className="text-2xl md:text-xl lg:text-3xl font-black text-neutral-900 mb-3">
            Live In Your School
          </h3>
          <p className="text-neutral-600 text-base md:text-sm lg:text-lg font-medium leading-relaxed">
            We bring the energy straight to secondary schools with high-stakes simulations, games, and real talk about money.
          </p>
        </div>
      </div>

      {/* CARD 3: The Mentorship */}
      <div className="relative h-[420px] md:h-[480px] bg-white rounded-[2.5rem] p-8 md:p-10 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-100 group hover:shadow-[0_20px_40px_rgb(245,158,11,0.1)] transition-all duration-500">
        
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-orange-100/80 rounded-full mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-out" />

        <motion.div 
          animate={{ y: [0, -14, 0] }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-8 -right-4 md:right-8"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl rotate-12 flex items-center justify-center shadow-[0_15px_35px_rgba(249,115,22,0.3)] group-hover:rotate-6 transition-transform duration-500">
            <HiOutlineUserGroup className="text-white text-[70px] md:text-[85px] -rotate-12 drop-shadow-md" />
          </div>
        </motion.div>
        
        <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10 md:right-10">
          <h3 className="text-2xl md:text-xl lg:text-3xl font-black text-neutral-900 mb-3">
            Your Personal Squad
          </h3>
          <p className="text-neutral-600 text-base md:text-sm lg:text-lg font-medium leading-relaxed">
            You aren't doing this alone. Get matched with mentors who actually care and will help you map out your next big move.
          </p>
        </div>
      </div>

    </div>


        <div className="mt-16 flex justify-center">
              <Link 
                href="/our-model"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white md:text-xl font-bold py-4 md:py-5 px-8 md:px-12 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:from-amber-500 hover:to-orange-650 hover:scale-105 active:scale-95 transition-all duration-300" 
              >
                See Our Model <FaArrowTrendUp className="text-xl" />
              </Link>
            </div>

  </div>


  
</section>

      {/* =========================================
          5. COURSES SLIDER (Crisp White)
      ========================================= */}
      <section id="courses" className="scroll-mt-20 py-24 px-6 bg-white border-b border-neutral-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-amber-500 font-bold text-sm tracking-wider uppercase">
                The Curriculum              
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight max-w-2xl text-neutral-900 mt-2">
                Courses They Don’t Teach In School.
              </h2>
            </div>
            
            {/* Custom Slider Controls */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActiveCourse(prev => prev === 0 ? COURSES.length - 1 : prev - 1)}
                className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 transition-colors"
              >
                <FiChevronLeft size={24} />
              </button>
              <button 
                onClick={() => setActiveCourse(prev => (prev + 1) % COURSES.length)}
                className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 transition-colors"
              >
                <FiChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Animated Course Card */}
          <div className="relative min-h-[500px] w-full rounded-3xl bg-neutral-50 border border-neutral-200 p-2 md:p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCourse}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100"
              >
                {/* Course Image */}
                <div className="relative h-64 md:h-full w-full bg-neutral-200">
                  <Image 
                    src={COURSES[activeCourse].image} 
                    alt={COURSES[activeCourse].title}
                    loading={activeCourse === 0 ? "eager" : "lazy"}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                
                {/* Course Details */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
                      {COURSES[activeCourse].tag}
                    </span>
                    <span className="text-xs font-semibold text-neutral-500 pl-4 uppercase">
                      {COURSES[activeCourse].level}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-black text-neutral-900 mb-4 leading-tight">
                    {COURSES[activeCourse].title}
                  </h3>
                  <p className="text-neutral-600 text-lg mb-10 leading-relaxed">
                    {COURSES[activeCourse].desc}
                  </p>
                  
                  <div>
                    <a
                      href={COURSES[activeCourse].link}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex px-8 py-3.5 rounded-full bg-neutral-900 hover:scale-105 text-white font-bold text-sm transition-all"
                    >
                      View Syllabus & Enroll
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
        <div className="mt-16 flex justify-center">
              <Link 
                href="https://learn.theyoungmillionaire.org/"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-300 to-amber-600 text-white md:text-xl font-bold py-4 md:py-5 px-8 md:px-12 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:from-amber-400 hover:to-amber-750 hover:scale-105 active:scale-95 transition-all duration-300" 
              >
                Browse All Courses <FaArrowTrendUp className="text-xl" />
              </Link>
            </div>


        </div>
      </section>

      {/* =========================================
          6. TESTIMONIALS SLIDER (Soft Neutral)
      ========================================= */}
      <section className="py-24 px-6 bg-neutral-50 relative overflow-hidden">
        {/* Decorative Quote Icon Background */}
        <div className="absolute top-10 left-10 md:left-24 text-[200px] text-neutral-200/50 font-serif leading-none -z-10">
          “
        </div>
        
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-amber-500 font-bold text-sm tracking-wider uppercase">
            Tracked Transformations
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-neutral-900 mt-2 mb-16">
            First Wins That Matter.
          </h2>

          <div className="min-h-[300px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                <p className="text-xl md:text-3xl text-neutral-800 font-medium leading-relaxed mb-10 max-w-3xl">
                  "{TESTIMONIALS[activeTestimonial].quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                    <Image 
                      src={TESTIMONIALS[activeTestimonial].image}
                      alt={TESTIMONIALS[activeTestimonial].name}
                      fill
                      sizes="(max-width: 768px) 64px, 64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-neutral-900 text-lg">
                      {TESTIMONIALS[activeTestimonial].name}
                    </h4>
                    <p className="text-sm font-medium text-neutral-500">
                      {TESTIMONIALS[activeTestimonial].age && `Age ${TESTIMONIALS[activeTestimonial].age} • `}
                      {TESTIMONIALS[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-12">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activeTestimonial === idx ? "bg-amber-500 w-8" : "bg-neutral-300"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>



          <div className="mt-16 flex justify-center">
              <Link 
                href="/projects"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-300 to-amber-500 text-white md:text-xl font-bold py-4 md:py-5 px-8 md:px-12 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:from-amber-800 hover:to-yellow-950 hover:scale-105 active:scale-95 transition-all duration-300" 
              >
                See Projects <FaArrowTrendUp className="text-xl" />
              </Link>
            </div>

        </div>
      </section>

      {/* =========================================
          7. FOUNDER'S MANIFESTO (Vibrant CTA)
      ========================================= */}
      <section className="py-24 px-6 bg-amber-400">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-950 text-amber-400 mb-8 shadow-lg">
            <FiShield className="text-2xl" />
          </div>
          <blockquote className="text-3xl md:text-5xl font-black text-amber-950 leading-tight tracking-tight mb-10">
            “If we don't teach our youth financial literacy today, they're going to learn financial desperation tomorrow.”
          </blockquote>
          <div className="flex flex-col items-center">
            <cite className="not-italic font-bold text-xl text-neutral-900">
              Yadirichi Oyibo
            </cite>
            <span className="text-sm font-medium text-amber-900 mt-1">
              Founder & Executive Director, The Young Millionaire Development Network
            </span>
          </div>
          
          <div className="mt-16 pt-16 border-t border-amber-500/30">
            <h3 className="text-2xl font-bold text-amber-950 mb-6">Join the Mission</h3>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#courses"
                className="px-8 py-4 bg-neutral-900 hover:bg-black text-white font-bold rounded-full shadow-lg transition-transform transform hover:scale-105"
              >
                Browse Programs
              </Link>
              <Link
                href="/donate"
                className="px-8 py-4 bg-transparent border-2 border-amber-950 text-amber-950 hover:bg-amber-950 hover:text-amber-400 font-bold rounded-full transition-all"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}