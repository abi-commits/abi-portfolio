import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Trophy, Users } from "lucide-react";

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const educationData = [
    {
      type: "Degree",
      title: "B.Sc. in Data Science",
      institution: "SRM University", 
      year: "2023",
      location: "Chennai, India",
      details: ["GPA: 8.9/10", "Statistics, Data Structures, Machine Learning, Data Engineering"],
      icon: GraduationCap
    },
    {
      type: "Certificate",
      title: "Machine Learning Certificate", 
      institution: "Stanford University (Andrew Ng)",
      year: "2024",
      location: "Online",
      details: ["Supervised learning, CNNs, model evaluation", "Multiple projects deployed to cloud endpoints"],
      icon: Award
    }
  ];

  const achievements = [
    {
      title: "Hugging Face — AI Agents Certification",
      description: "Completed Hugging Face's AI Agents program where I learned to build, run, and customize modern agentic workflows.",
      icon: Trophy
    },
    {
      title: "Hacktoberfest 2024 — Finisher",
      description: "Completed 4 high-quality PRs and earned official Holopin badges.",
      icon: Award
    },
    {
      title: "Data Science Intern", 
      description: "Working on real pipelines, real datasets, real deadlines. Learned a ton, broke a few things, fixed more than I broke.",
      icon: Users
    }
  ];

  return (
    <section id="education" ref={ref} className="relative py-20 overflow-hidden">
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
              04 / Education & Growth
            </motion.span>
          </motion.div>

          {/* Section title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="bg-gradient-to-r from-white via-[#FF8C42] to-white bg-clip-text text-transparent">
                Learning Never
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
                Stops
              </motion.span>
            </motion.h2>

            <motion.p 
              className="text-gray-300 text-xl leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              From academic foundations to cutting-edge certifications, 
              every step has shaped my approach to building intelligent systems.
            </motion.p>
          </motion.div>

          {/* Education cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/50 transition-all duration-500"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FF6B00]/20 to-[#FF8C42]/20 border border-[#FF6B00]/20">
                    <edu.icon className="h-8 w-8 text-[#FF6B00]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="text-xs uppercase tracking-[0.2em] text-[#FF6B00] font-semibold">{edu.type}</span>
                        <h3 className="text-2xl font-bold text-white mt-1">{edu.title}</h3>
                        <p className="text-gray-400">{edu.institution}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-400 font-semibold">{edu.year}</p>
                        <p className="text-gray-500 text-sm">{edu.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {edu.details.map((detail, i) => (
                        <li key={i} className="flex items-center text-gray-300 text-sm">
                          <span className="w-1.5 h-1.5 bg-[#FF6B00] rounded-full mr-3" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievements section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10"
          >
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF8C42] bg-clip-text text-transparent">
                Honors & Achievements
              </span>
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/30 transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B00]/20 to-[#FF8C42]/20 border border-[#FF6B00]/20 mb-4 w-fit mx-auto">
                    <achievement.icon className="h-6 w-6 text-[#FF6B00]" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">{achievement.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
