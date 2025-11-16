import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

type Skill = {
  name: string;
  icon: string;
};

const skills: Skill[] = [
  // Core Programming
  { name: "Python", icon: "simple-icons:python" },

  // Machine Learning / Deep Learning
  { name: "TensorFlow", icon: "simple-icons:tensorflow" },
  { name: "PyTorch", icon: "simple-icons:pytorch" },

  // LLM / Agentic AI Ecosystem
  //{ name: "LangChain", icon: "simple-icons:langchain" },
  { name: "LangGraph", icon: "simple-icons:langgraph" },
  { name: "Hugging Face", icon: "simple-icons:huggingface" },


  // Data Science Stack
  { name: "Pandas", icon: "simple-icons:pandas" },
  { name: "NumPy", icon: "simple-icons:numpy" },
  { name: "Scikit-Learn", icon: "simple-icons:scikitlearn" },
  
  // Databases
  { name: "PostgreSQL", icon: "simple-icons:postgresql" },

  // Backend & APIs
  { name: "FastAPI", icon: "simple-icons:fastapi" },

  // MLOps / infra
  { name: "Docker", icon: "simple-icons:docker" },
  { name: "Kubernetes", icon: "simple-icons:kubernetes" },

  // Cloud Platforms
  { name: "Google Cloud", icon: "simple-icons:googlecloud" },
  { name: "AWS", icon: "simple-icons:amazonwebservices" },

  // Tools & Utilities
  { name: "Git", icon: "simple-icons:git" },
  { name: "Linux", icon: "simple-icons:linux" },

];
// Duplicate skills for seamless loop
const duplicatedSkills = [...skills, ...skills];

const SkillsSection = () => {
  return (
    <section
  id="skills"
  className="relative w-full overflow-hidden bg-[#0A0A0A] pb-16"
    >
      {/* Orange Accent Line */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full" />

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-orange-300/80 font-medium mb-12 tracking-wide uppercase text-sm"
        >
          Tools & Technologies
        </motion.p>

      {/* Infinite Scroll Marquee */}
      <div className="overflow-hidden relative">
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{ ease: "linear", duration: 20, repeat: Infinity }}
          className="flex gap-20 items-center"
        >
          {duplicatedSkills.map((skill, i) => (
            <SkillItem key={`${skill.name}-${i}`} skill={skill} />
          ))}
        </motion.div>
      </div>

        {/* Reverse Marquee for Dual Flow */}
        <div className="overflow-hidden relative mt-8">
          <motion.div
            animate={{ x: ["-100%", "0%"] }}
            transition={{ ease: "linear", duration: 25, repeat: Infinity }}
            className="flex gap-20 items-center"
          >
            {[...skills, ...skills].reverse().map((skill, i) => (
              <SkillItem key={`reverse-${skill.name}-${i}`} skill={skill} />
            ))}
          </motion.div>
        </div>
    </section>
  );
};

const SkillItem = ({ skill }: { skill: Skill }) => (
  <div className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-all duration-300 group">
    <Icon
      icon={skill.icon}
      className="w-10 h-10 text-gray-400 group-hover:text-orange-400 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(255,102,0,0.25)]"
    />
    <span className="text-gray-200 font-semibold text-base group-hover:text-orange-400 transition-all duration-300 whitespace-nowrap">
      {skill.name}
    </span>
  </div>
);

export default SkillsSection;