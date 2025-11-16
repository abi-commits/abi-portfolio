import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code, Database, Zap } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { icon: Brain, title: "Machine Learning", desc: "Deep learning, MLOps pipelines, model optimization" },
    { icon: Code, title: "AI Development", desc: "RAG systems, LangGraph, agentic architectures" },
    { icon: Database, title: "Data Engineering", desc: "ETL pipelines, data versioning, cloud infrastructure" },
    { icon: Zap, title: "Innovation", desc: "Connecting insights to real-world impact" }
  ];

  return (
    <section id="about" ref={ref} className="relative py-20 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-[#070707]" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-32 right-20 w-80 h-80 bg-gradient-radial from-[#FF6B00]/15 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-32 left-20 w-96 h-96 bg-gradient-radial from-[#FF8C42]/15 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 15,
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
            className="mb-16 flex justify-center"
          >
            <motion.span 
              className="inline-block px-4 py-2 rounded-full border border-[#FF6B00]/30 text-[#FF6B00] text-sm font-semibold uppercase tracking-[0.2em] mb-8 mx-auto"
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
              03 / About Me
            </motion.span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <motion.h2 
                className="text-5xl md:text-6xl font-bold leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <span className="bg-gradient-to-r from-white via-[#FF8C42] to-white bg-clip-text text-transparent">
                  I build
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
                  intelligent systems
                </motion.span>
              </motion.h2>

              <motion.div 
                className="space-y-6 text-lg text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <p>
                  I've always been fascinated by understanding how things behave — whether it's a
                  dataset revealing hidden patterns, a model learning to make decisions, or a real-world system
                  optimizing itself. This curiosity led me through Data Science at SRM University and a Stanford ML
                  certificate, eventually diving deep into AI, machine learning, and agentic systems.
                </p>
                <p>
                  Today, I'm building everything from RAG-based assistants to production MLOps pipelines,
                  working with tools like LangGraph, GCP, and the entire modern AI stack. I love projects that
                  challenge me to connect the dots: <span className="text-[#FF6B00] font-semibold">data → logic → insight → real impact</span>.
                </p>
              </motion.div>
            </motion.div>

            {/* Right skills grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-6"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/50 transition-all duration-500"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B00]/20 to-[#FF8C42]/20 border border-[#FF6B00]/20 mb-4 w-fit">
                    <skill.icon className="h-6 w-6 text-[#FF6B00]" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{skill.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{skill.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
