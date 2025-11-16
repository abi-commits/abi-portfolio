import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, ArrowRight, Send, Download } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="relative py-20 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-[#070707]" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-gradient-radial from-[#FF6B00]/20 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-radial from-[#FF8C42]/20 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      <div className="relative z-10 w-full px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.span 
              className="inline-block px-4 py-2 rounded-full border border-[#FF6B00]/30 text-[#FF6B00] text-sm font-semibold uppercase tracking-[0.2em] mb-8"
              style={{
                background: 'linear-gradient(45deg, rgba(255, 107, 0, 0.1), rgba(255, 140, 66, 0.1))',
              }}
              animate={{
                borderColor: ['rgba(255, 107, 0, 0.3)', 'rgba(255, 140, 66, 0.6)', 'rgba(255, 107, 0, 0.3)'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              05 / Let's Connect
            </motion.span>

            <motion.h2 
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-white via-[#FF8C42] to-white bg-clip-text text-transparent">
                Ready to Create
              </span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-[#FF6B00] via-[#FF8C42] to-[#FFB366] bg-clip-text text-transparent"
                style={{
                  backgroundSize: '200% 200%',
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  backgroundPosition: {
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }
                }}
              >
                Something Amazing?
              </motion.span>
            </motion.h2>

            <motion.p 
              className="text-gray-300 text-xl leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Whether it's machine learning, AI solutions, or data-driven insights, 
              let's collaborate to turn your vision into impactful reality.
            </motion.p>
          </motion.div>

          {/* Contact cards grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Email card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/50 transition-all duration-500"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FF6B00]/20 to-[#FF8C42]/20 border border-[#FF6B00]/20">
                  <Mail className="h-8 w-8 text-[#FF6B00]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
                  <p className="text-gray-400 mb-4">Drop me a line for collaborations or just to say hello</p>
                  <a 
                    href="mailto:abinesh.ai.ml@gmail.com"
                    className="inline-flex items-center text-[#FF6B00] hover:text-[#FF8C42] transition-colors group-hover:translate-x-1 transform transition-transform duration-300"
                  >
                    abinesh.ai.ml@gmail.com
                    <Send className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Resume card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/50 transition-all duration-500"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FF6B00]/20 to-[#FF8C42]/20 border border-[#FF6B00]/20">
                  <Download className="h-8 w-8 text-[#FF6B00]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">View My Resume</h3>
                  <p className="text-gray-400 mb-4">Explore my experience, skills, and achievements</p>
                  <a 
                    href="https://drive.google.com/file/d/1KdhyiCefCUiGjkTRTqIFJBJQHC5mKPjr/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#FF6B00] hover:text-[#FF8C42] transition-colors group-hover:translate-x-1 transform transition-transform duration-300"
                  >
                    Download CV
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="text-center mt-16"
          >
            <p className="text-gray-400 mb-6">Find me on social platforms</p>
            <div className="flex justify-center gap-6">
              <motion.a 
                href="https://github.com/abi-commits" 
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/50 text-gray-400 hover:text-[#FF6B00] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="h-6 w-6" />
              </motion.a>
              
              <motion.a 
                href="https://www.linkedin.com/in/abinesh05/" 
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/50 text-gray-400 hover:text-[#FF6B00] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="h-6 w-6" />
              </motion.a>
              
              <motion.a 
                href="mailto:abinesh.ai.ml@gmail.com" 
                className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/50 text-gray-400 hover:text-[#FF6B00] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="h-6 w-6" />
              </motion.a>
            </div>
          </motion.div>

          {/* Bottom accent */}
          <motion.div
            className="mt-20 h-1 w-full max-w-md mx-auto rounded-full bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            style={{
              filter: 'drop-shadow(0 0 10px rgba(255, 107, 0, 0.5))'
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
