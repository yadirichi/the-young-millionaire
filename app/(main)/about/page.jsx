'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  FiPlay, 
  FiUsers, 
  FiTarget, 
  FiHeart, 
  FiSmartphone,
  FiBookOpen // <-- Moved to the 'fi' import
} from "react-icons/fi"; 

import { 
  BiBuildings, 
  BiGroup, 
  BiCoinStack, 
  BiBulb, 
  BiTransferAlt 
} from "react-icons/bi";



// --- DATA ARRAYS ---
const TEAM = [
  {
    name: "Yadirichi",
    role: "Founder, Executive Director, and Program Lead at TYM.",
    image: "/people/yadirichi.jpg",
    color: "from-amber-300 to-orange-400"
  },
  {
    name: "Beloved",
    role: "Engagement Officer, Instructor, and Mentor at TYM.",
    image: "/people/beloved.jpg",
    color: "from-blue-300 to-indigo-400"
  },
  {
    name: "Crown",
    role: "Instructor at TYM, and Psychology Graduate.",
    image: "/people/crown.jpg",
    color: "from-green-300 to-emerald-400"
  },
  {
    name: "Faith",
    role: "Graphic Designer at TYM.",
    image: "/people/faith.jpg",
    color: "from-purple-300 to-pink-400"
  }
];

export default function AboutPage() {
  return (
    <div className="w-full bg-[#FDF8F3] text-neutral-900 font-sans selection:bg-amber-400 selection:text-black">
      
   {/* =========================================
          1A. VISUAL HERO BANNER 
      ========================================= */}
      <section className="relative w-full pt-40 pb-32 md:pt-52 md:pb-40 px-6 flex flex-col items-center text-center overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/about-bg.svg" 
            alt="The Young Millionaire Story"
            fill
            className="object-cover"
            priority
          />
          {/* Sleek dark overlay to make the white text pop */}
          <div className="absolute inset-0 bg-neutral-900/65 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#FDF8F3]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block py-1.5 px-5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-sm tracking-widest uppercase mb-6 backdrop-blur-md border border-amber-400/30 shadow-lg"
          >
            Our Story
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-black tracking-tight text-white leading-[1.1] drop-shadow-xl"
          >
            We became the change we <span className="text-amber-400">couldn't see.</span>
          </motion.h1>
        </div>
      </section>

      {/* =========================================
          1B. THE NARRATIVE & VIDEO
      ========================================= */}
      <section className="relative pt-12 pb-24 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-600 font-medium leading-relaxed space-y-6 max-w-3xl mx-auto"
          >
            <p>
              The Young Millionaire (TYM) started as a passion project. It was primarily a way to help young people master money early.
            </p>
            <p>
              I had always been passionate about youth empowerment, but it wasn’t until I saw just how financially uninformed many young people were that I realized something had to change.
            </p>
            <p>
              We officially launched during the Global Money Week on <strong className="text-neutral-900">March 17, 2025</strong>. And later, we grew from one book, one goal, and one school outreach, to something bigger.
            </p>

            <h3 className="text-amber-400">
              - Yadirichi, Founder & Executive Director
            </h3>
          </motion.div>

          {/* =========================================
              THE YOUTUBE EMBED (Floating Cinema Style)
          ========================================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 w-full max-w-4xl mx-auto"
          >
            <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(245,158,11,0.2)] border-[8px] md:border-[12px] border-white bg-neutral-100 group">
              
              {/* Optional: A subtle glow behind the video container */}
              <div className="absolute inset-0 bg-amber-400/20 animate-pulse -z-10" />

              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-xl"
                src="https://www.youtube.com/embed/CIdFvP2Xeyg?rel=0"
                title="The Young Millionaire Launch Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
              
            </div>
          </motion.div>

           <div className="pt-16 max-w-5xl mx-auto text-center">
          <p className="text-lg md:text-xl font-light font-black text-amber-950 leading-tight">
            Today, The Young Millionaire is a growing movement empowering teens and young adults across Nigeria with practical financial education, mentorship, and saving tools that fit their reality.
          </p>
        </div>
          
        </div>
      </section>
      

      {/* =========================================
          2. WHAT WE DO (Sleek Grid)
      ========================================= */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-neutral-900">
              What We Do
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Guidebooks */}
            <div className="bg-[#FDF8F3] p-10 rounded-[2.5rem] border border-neutral-100 flex gap-6 items-start group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <FiBookOpen className="text-white text-3xl" />
              </div>
              <div>
                <h3 className="text-xl font-black text-neutral-900 mb-2">Financial Literacy Guidebooks</h3>
                <p className="text-neutral-600 font-medium text-lg leading-relaxed">
                  Clear, practical, and written just for young people.
                </p>
              </div>
            </div>

            {/* Mentorship */}
            <div className="bg-[#FDF8F3] p-10 rounded-[2.5rem] border border-neutral-100 flex gap-6 items-start group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-rose-400 to-amber-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <BiGroup className="text-white text-3xl" />
              </div>
              <div>
                <h3 className="text-xl font-black text-neutral-900 mb-2">Mentorship Programs</h3>
                <p className="text-neutral-600 font-medium text-lg leading-relaxed">
                  Teens learn budgeting, saving, and goal-setting with the help of trained mentors.
                </p>
              </div>
            </div>

            {/* Outreaches */}
            <div className="bg-[#FDF8F3] p-10 rounded-[2.5rem] border border-neutral-100 flex gap-6 items-start group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-red-500 to-amber-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <BiBuildings className="text-white text-3xl" />
              </div>
              <div>
                <h3 className="text-xl font-black text-neutral-900 mb-2">School Outreaches</h3>
                <p className="text-neutral-600 font-medium text-lg leading-relaxed">
                  We visit public schools to run 3-day financial workshops in safe, engaging environments.
                </p>
              </div>
            </div>

            {/* Mobile Learning */}
            <div className="bg-[#FDF8F3] p-10 rounded-[2.5rem] border border-neutral-100 flex gap-6 items-start group hover:shadow-xl transition-all duration-300 relative overflow-hidden">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-amber-700 to-neutral-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <FiSmartphone className="text-white text-3xl" />
              </div>
              <div>
                <h3 className="text-xl font-black text-neutral-900 mb-2">Mobile Learning</h3>
                <p className="text-neutral-600 font-medium text-lg leading-relaxed">
                  Our platform brings financial literacy to young Nigerians—no matter where they are.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          4. THE TEAM (Poster/Card Style)
      ========================================= */}
      <section className="py-24 px-6 bg-[#FDF8F3]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block py-1.5 px-4 rounded-full bg-amber-200/50 text-amber-700 font-bold text-sm tracking-widest uppercase mb-4">
              The Minds Behind It
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-neutral-900">
              Our Team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-[2rem] p-4 pb-8 shadow-sm border border-neutral-100 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6 bg-neutral-100">
                  <Image 
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Subtle color wash that sits ON TOP of the image */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-20 group-hover:opacity-10 transition-opacity duration-300 mix-blend-multiply`} />
                  
                  {/* A soft shadow at the bottom to frame the image nicely */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="px-2">
                  <h3 className="text-2xl font-black text-neutral-900 mb-2">{member.name}</h3>
                  <p className="text-neutral-500 text-sm font-medium leading-relaxed">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          5. WHAT WE BELIEVE IN (Dark Contrast Section)
      ========================================= */}
      <section className="py-24 px-6 bg-[#161311] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
              What We Believe In
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Value 1 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-3xl mb-6">
                <FiTarget />
              </div>
              <h3 className="text-xl font-bold mb-3">Start Early</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We believe lifelong habits begin in youth.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-3xl mb-6">
                <BiTransferAlt />
              </div>
              <h3 className="text-xl font-bold mb-3">Meet Them There</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We use local context, familiar language, and real examples.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-3xl mb-6">
                <BiBulb />
              </div>
              <h3 className="text-xl font-bold mb-3">Do More With Less</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We teach teens to make the most of small resources.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-3xl mb-6">
                <FiHeart />
              </div>
              <h3 className="text-xl font-bold mb-3">Give Forward</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Every donation funds a book for another teen.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* =========================================
          6. BOTTOM CTA (Join the Movement)
      ========================================= */}
      <section className="py-24 px-6 bg-amber-400/90 border-t border-amber-500/20 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-amber-950 tracking-tight leading-tight mb-6">
            Ready to change the narrative with us?
          </h2>
          <p className="text-lg md:text-xl text-amber-900/80 font-medium mb-10 max-w-2xl mx-auto">
            Whether you want to learn, mentor, or sponsor an outreach, there’s a place for you in The Young Millionaire Development Network.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/projects"
              className="inline-flex items-center justify-center bg-neutral-900 text-white hover:bg-black md:text-lg font-bold py-4 px-10 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
            >
              See Our Impact
            </Link>
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center bg-transparent border-2 border-amber-950 text-amber-950 hover:bg-amber-950 hover:text-amber-400 md:text-lg font-bold py-4 px-10 rounded-full hover:scale-105 transition-all duration-300"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}