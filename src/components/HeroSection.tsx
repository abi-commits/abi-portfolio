import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from "framer-motion";
import heroSilhouette from "@/assets/hero_img.jpeg";
import Navbar from "@/components/Navbar";
import React, { useRef, useState, useEffect } from "react";
import { Github, Linkedin, Twitter, ExternalLink } from "lucide-react";

const HeroSection = () => {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 500], [0, -100]);
  const backgroundScale = useTransform(scrollY, [0, 500], [1, 1.1]);
  const middleLayerY = useTransform(scrollY, [0, 500], [0, -40]);
  // Parallax for headline text (subtle)
  const headlineY = useTransform(scrollY, [0, 400], [0, 18]);
  const reduced = useReducedMotion();

  // Smooth scroll helper (runs on user interaction in browser)
  const smoothScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Role switcher
  const roles = [
    "Data Scientist",
    "ML Engineer",
    "Agentic AI",
    "MLOps Engineer",
  ];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative min-h-[60vh] md:min-h-[90vh] w-full overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.img
        src={heroSilhouette}
        alt=""
        aria-hidden="true"
        style={{
          y: backgroundY,
          scale: backgroundScale,
        }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Middle grain/noise layer */}
      <motion.div
        aria-hidden="true"
        style={{ y: middleLayerY, opacity: reduced ? 0.02 : 0.04 }}
        className="absolute inset-0 z-[5] pointer-events-none mix-blend-screen bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.35)_0.4px,transparent_0.5px)] bg-[length:160px_160px]"
      />
      <div className="relative z-20">
        <Navbar />
      </div>
      {/* Content: two-column hero layout */}
  <div className="px-32 pt-32 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-[60vh]">
            {/* Left: intro and title */}
            <div className="col-span-1 md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg font-semibold text-gray-200"
                style={{fontFamily: 'Inter, system-ui, sans-serif'}}
              >
                Hey, I’m Abi
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: reduced ? 0 : 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-extrabold tracking-tight leading-[1.05] text-[2.25rem] sm:text-[3rem] md:text-[5rem] lg:text-[6rem] text-center md:text-left"
                style={{ fontFamily: 'Inter, system-ui, sans-serif', y: headlineY }}
              >
                I build intelligent systems
              </motion.h1>

              {/* Role switcher: fades/slides between career roles */}
              <div
                className="mt-4 min-h-[2.75rem] sm:min-h-[3rem] overflow-hidden"
                aria-live="polite"
                aria-atomic="true"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={roleIndex}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: "easeOut" }}
                    className="flex items-center gap-3 justify-center md:justify-start"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                  >
                    {/* accent marker */}
                    <span
                      className="inline-block w-1.5 h-5 md:h-6 rounded-full bg-[#FF6B00] shadow-sm"
                      aria-hidden="true"
                    />

                    {/* gradient text that matches the theme */}
                    <span className="block text-xl sm:text-2xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B00] via-orange-300 to-yellow-300">
                      {roles[roleIndex]}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Professional Statement */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="hidden md:block absolute bottom-32 right-0 text-right max-w-sm"
              >
                <div className="space-y-3">
                  <p className="text-xl font-medium text-white leading-tight">
                    Crafting Things 
                    <span className="block text-[#FF6B00] font-semibold">People Want to Use</span>
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    I love building ML models and AI systems that actually solve real problems 
                    and make a difference.
                  </p>
                </div>
                <div className="mt-4 w-20 h-px bg-gradient-to-l from-[#FF6B00] to-transparent ml-auto" />
              </motion.div>

              {/* Mobile Version - Centered Below Main Content */}
              {/* Mobile professional statement removed (hidden) to avoid overlap on compact screens */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="hidden"
              >
                <div className="space-y-2">
                  <p className="text-lg font-medium text-white leading-tight">
                    Crafting Things 
                    <span className="block text-[#FF6B00] font-semibold">People Want to Use</span>
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    I love building ML models and AI systems that actually solve real problems 
                    and make a difference.
                  </p>
                </div>
                <div className="mt-4 w-16 h-px bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent mx-auto" />
              </motion.div>

              {/* Scroll Indicator - Desktop (refined pill with animated dot) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="hidden md:flex absolute bottom-8 right-8 flex-col items-center space-y-2"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => smoothScrollTo("about")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                      e.preventDefault();
                      smoothScrollTo("about");
                    }
                  }}
                  aria-label="Explore - scroll to About"
                  className="group flex flex-col items-center space-y-2 focus:outline-none cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full border border-white/10 bg-white/2 backdrop-blur-sm flex items-center justify-center transition-all group-hover:scale-105">
                    <motion.svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-[#FF6B00]"
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </div>
                  <span className="text-xs text-gray-300 font-medium tracking-widest uppercase">Explore</span>
                </div>
              </motion.div>

              {/* scroll mobile: moved to flow-based control below */}

              {/* Subtle Floating Orbs - Desktop Only */}
              <motion.div
                className="hidden md:block absolute bottom-48 right-16 w-8 h-8 rounded-full bg-[#FF6B00]/10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="hidden md:block absolute bottom-60 right-32 w-4 h-4 rounded-full bg-orange-300/10"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              />
            </div>
          </div>

          {/* Mobile Explore control (centered, flow-based) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="md:hidden mt-6 flex flex-col items-center space-y-1 z-30"
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => smoothScrollTo("about")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                  e.preventDefault();
                  smoothScrollTo("about");
                }
              }}
              aria-label="Explore - scroll to About"
              className="flex flex-col items-center space-y-1 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full border border-white/12 bg-white/6 backdrop-blur-sm flex items-center justify-center shadow-sm">
                <motion.svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </div>
              <span className="text-[10px] text-gray-300 font-medium tracking-widest uppercase">Explore</span>
            </div>
          </motion.div>

          {/* Extra bottom padding for separation */}
          <div className="pb-24" />
        </motion.div>
      </div>
    </section>
  );
};



export default HeroSection;
