"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-50 w-full bg-transparent px-6 md:px-10 py-6"
      >
        {/* Glassmorphism background */}
        <div className="absolute inset-0 bg-black/10 backdrop-blur-lg" />
        
        <div className="relative w-full flex items-center justify-between max-w-[1600px] mx-auto">
          {/* Logo with enhanced styling */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white relative">
              <span className="relative z-10">
                Abi
                <motion.span 
                  className="text-[#FF6B00] relative"
                  animate={{
                    textShadow: [
                      "0 0 0px #FF6B00",
                      "0 0 8px #FF6B00",
                      "0 0 0px #FF6B00"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  ®
                </motion.span>
              </span>
              {/* Subtle glow effect */}
              <div className="absolute inset-0 text-[#FF6B00]/30 blur-sm">
                Abi®
              </div>
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:flex items-center gap-8"
          >
            <NavLink label="About" onClick={() => scrollToSection("about")} />
            <NavLink label="Education" onClick={() => scrollToSection("education")} />
            <NavLink label="Contact" onClick={() => scrollToSection("contact")} />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                className="relative rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C42] text-white hover:from-[#FF8C42] hover:to-[#FFB366] transition-all duration-300 px-6 py-2.5 font-semibold shadow-lg hover:shadow-[#FF6B00]/25 hover:shadow-xl border border-[#FF6B00]/30"
                asChild
              >
                <a 
                  href="https://drive.google.com/file/d/1KdhyiCefCUiGjkTRTqIFJBJQHC5mKPjr/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:hidden p-2 text-white hover:text-[#FF6B00] transition-colors duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-b border-white/10 pt-20 pb-6 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              <MobileNavLink label="About" onClick={() => scrollToSection("about")} />
              <MobileNavLink label="Education" onClick={() => scrollToSection("education")} />
              <MobileNavLink label="Contact" onClick={() => scrollToSection("contact")} />
              
              <div className="pt-4">
                <Button
                  className="w-full rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C42] text-white hover:from-[#FF8C42] hover:to-[#FFB366] transition-all duration-300 px-6 py-2.5 font-semibold"
                  asChild
                >
                  <a 
                    href="https://drive.google.com/file/d/1KdhyiCefCUiGjkTRTqIFJBJQHC5mKPjr/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Download CV
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const NavLink = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <motion.button
    onClick={onClick}
    className="relative text-sm uppercase tracking-wider text-gray-300 hover:text-white transition-all duration-300 font-medium group"
    whileHover={{ y: -1 }}
    whileTap={{ y: 0 }}
  >
    {label}
    <motion.span 
      className="absolute left-0 bottom-[-6px] h-[2px] bg-gradient-to-r from-[#FF6B00] to-[#FF8C42] rounded-full"
      initial={{ width: 0 }}
      whileHover={{ width: "100%" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    />
    {/* Glow effect on hover */}
    <motion.span
      className="absolute inset-0 text-[#FF6B00]/0 group-hover:text-[#FF6B00]/20 blur-sm transition-all duration-300"
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
    >
      {label}
    </motion.span>
  </motion.button>
);

const MobileNavLink = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <motion.button
    onClick={onClick}
    className="text-left py-3 px-4 text-white hover:text-[#FF6B00] transition-colors duration-300 text-lg font-medium border-b border-white/10"
    whileTap={{ scale: 0.95 }}
  >
    {label}
  </motion.button>
);

export default Navbar;
