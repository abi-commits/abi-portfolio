import React, { useRef, useState } from "react";
import { motion, Variants, useScroll, useTransform } from "framer-motion";

// --------------------------------------------------
// Types
// --------------------------------------------------
type Project = {
  id: string;
  title: string;
  subtitle?: string;
  heroImage: string;
  heroAlt?: string;
  description: string;
  highlights?: string[];
  techStack: string[];
  ctaUrl?: string;
  githubUrl?: string;
  extra?: React.ReactNode;
  flagship?: boolean;
};

// --------------------------------------------------
// Assets
// --------------------------------------------------
const HERO_INTERVIEWIQ = "/interview.png";
const HERO_GRAPHMIND = "/graphmind.png";
const HERO_CHURN = "/customer_churn.png";
const HERO_IQA = "/iqa.png";
const HERO_ECOM = "/ecom.png";

// --------------------------------------------------
// Cinematic Projects (Top 3)
// --------------------------------------------------
const cinematicProjects: Project[] = [
  {
    id: "iqa",
    title: "Image Quality Assessment (IQA)",
    subtitle: "Deep Learning + MLOps Pipeline",
    heroImage: HERO_IQA,
    heroAlt: "IQA Model Visual",
    description:
      "A perceptual image quality system powered by a CNN backbone and backed by a production-grade MLOps pipeline. Includes dataset versioning, MLflow experiment tracking, CI/CD-driven retraining, and cloud batch inference.",
    highlights: [
      "CNN predicts MOS perceptual quality scores",
      "DVC for dataset + lineage versioning",
      "MLflow experiment tracking",
      "CI/CD-based model promotion pipeline",
      "GCP batch inference with monitoring",
    ],
    techStack: [
      "PyTorch",
      "FastAPI",
      "MLflow",
      "DVC",
      "Docker",
      "GitHub Actions",
      "GCP Batch",
    ],
    ctaUrl: "#",
    flagship: true,
  },

  {
    id: "interviewiq",
    title: "InterviewIQ",
    subtitle: "Real-time AI Interview Simulator",
    heroImage: HERO_INTERVIEWIQ,
    heroAlt: "InterviewIQ UI",
    description:
      "A real-time AI interview simulator powered by streaming speech recognition and multi-agent reasoning. Generates follow-up questions, feedback, difficulty progression, and coaching reports instantly.",
    highlights: [
      "Live audio input → instant transcription",
      "Agentic interviewer, scorer, and coach",
      "Automatic transcript + improvement summary",
      "Realtime session state machine for stability",
    ],
    techStack: ["Next.js", "WebSocket", "OpenAI Realtime", "Google STT", "LangGraph", "Postgres"],
    ctaUrl: "https://interviewiq.example.com",
  },

  {
    id: "graphmind",
    title: "GraphMind",
    subtitle: "Agentic AI for Knowledge Discovery",
    heroImage: HERO_GRAPHMIND,
    heroAlt: "GraphMind Semantic Network",
    description:
     "An agentic AI system that ingests documents, builds a semantic search index, and constructs an entity-relationship graph to facilitate deep knowledge discovery and reasoning over complex information.",
    highlights: [
      "Multi-agent AI workflow for ingestion, retrieval, and reasoning",
      "Semantic search powered by ChromaDB + HF embeddings",
      "Automatic entity–relationship graph generation",
      "Full-stack deployment with FastAPI + Next.js",
    ],
    techStack: ["FastAPI", "LangGraph", "ChromaDB", "Hugging Face", "Redis", "Docker", "Next.js"],
    ctaUrl: "https://graph-mind-rho.vercel.app/",
  },
];

// --------------------------------------------------
// Additional Projects Grid
// --------------------------------------------------
const gridProjects: Project[] = [
  {
    id: "churn",
    title: "Customer Churn Prediction",
    subtitle: "ANN-powered retention intelligence",
    heroImage: HERO_CHURN,
    description:
      "Neural network churn model with explainability and retention insights dashboard.",
    techStack: ["Python", "TensorFlow", "Streamlit", "Scikit-learn"],
    ctaUrl: "https://customer-churn-gut.streamlit.app/",
  },
  {
    id: "ecom",
    title: "E-commerce Analytics Platform",
    subtitle: "Forecasting & BI",
    heroImage: HERO_ECOM,
    description:
      "GCP-based ETL pipelines, interactive Tableau dashboards, and ARIMA-based forecasting.",
    techStack: ["Pandas", "BigQuery", "Tableau", "GCP Scheduler"],
    ctaUrl: "#",
  },
];

// --------------------------------------------------
// Motion Variants
// --------------------------------------------------
const sectionVariant: Variants = {
  hidden: { opacity: 0, y: 55 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: "easeOut" } },
};

const highlightItem = {
  hidden: { opacity: 0, x: -10 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.12, duration: 0.4, ease: "easeOut" },
  }),
} as Variants;

// subtle accent line that expands from left->right
const accentVariant: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.6 } },
};

// --------------------------------------------------
// UI Helpers
// --------------------------------------------------
const TechPill = ({ name, textColor = "text-black" }: { name: string; textColor?: string }) => (
  <motion.span 
    className={`inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/10 ${textColor}`}
    whileHover={{ 
      scale: 1.05,
      backgroundColor: 'rgba(255, 107, 0, 0.1)',
      borderColor: 'rgba(255, 107, 0, 0.3)'
    }}
    transition={{ duration: 0.2 }}
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    {name}
  </motion.span>
);

// --------------------------------------------------
// Cinematic Case Study Component
// --------------------------------------------------
const CaseStudy = ({ project }: { project: Project }) => {
  return (
    <motion.section
      variants={sectionVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mb-24"
    >
      {/* Container with animated glowing border */}
      <motion.div
        className="relative rounded-3xl p-[2px]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        whileHover={{ opacity: 1 }}
        style={{
          background: 'linear-gradient(45deg, #FF6B00, #FF8C42, #FFB366, #FF6B00)',
          backgroundSize: '400% 400%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          opacity: { duration: 0.8 },
          backgroundPosition: {
            duration: 3,
            repeat: Infinity,
            ease: 'linear'
          }
        }}
      >
        {/* HERO with Ken Burns zoom and ambient spotlight */}
        <motion.div
          className="relative rounded-3xl overflow-hidden shadow-xl bg-gradient-to-b from-black to-[#070707]"
        >
        <motion.img
          src={project.heroImage}
          alt={project.heroAlt ?? project.title}
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
          className="w-full h-[50vh] md:h-[65vh] object-cover will-change-transform"
        />

        {/* Ambient spotlight overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_80%,rgba(255,107,0,0.10)_0%,transparent_100%)]" />
        </div>

        <div className="absolute left-6 md:left-12 bottom-10 max-w-3xl">
          {project.flagship && (
            <motion.span 
              className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-[#FF6B00]/25 to-[#FF8C42]/25 border border-[#FF6B00]/50 text-xs font-semibold"
              style={{
                background: 'linear-gradient(45deg, rgba(255, 107, 0, 0.25), rgba(255, 140, 66, 0.25), rgba(255, 179, 102, 0.25))',
                backgroundSize: '200% 200%',
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                backgroundPosition: {
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF8C42] bg-clip-text text-transparent font-bold">
                Flagship
              </span>
            </motion.span>
          )}

          <motion.h2 
            className="mt-4 text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-[#FF8C42] to-white bg-clip-text text-transparent"
            style={{
              backgroundSize: '300% 300%',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              backgroundPosition: {
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {project.title}
          </motion.h2>
          {project.subtitle && (
            <motion.p 
              className="mt-2 bg-gradient-to-r from-[#FFB366] via-white to-[#FFB366] bg-clip-text text-transparent text-sm md:text-base"
              style={{
                backgroundSize: '200% 200%',
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                backgroundPosition: {
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut'
                },
                opacity: { delay: 0.2, duration: 0.8 },
                x: { delay: 0.2, duration: 0.8 }
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {project.subtitle}
            </motion.p>
          )}
          {/* animated accent line under title */}
          <motion.div
            className="mt-4 h-1 w-36 rounded-full bg-gradient-to-r from-[#FF6B00] to-transparent origin-left shadow-lg"
            variants={accentVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            style={{ 
              transformOrigin: "left center",
              filter: 'drop-shadow(0 0 8px rgba(255, 107, 0, 0.4))'
            }}
            whileHover={{ 
              scaleX: 1.25,
              filter: 'drop-shadow(0 0 12px rgba(255, 107, 0, 0.6))'
            }}
            animate={{
              filter: [
                'drop-shadow(0 0 8px rgba(255, 107, 0, 0.4))',
                'drop-shadow(0 0 12px rgba(255, 107, 0, 0.6))',
                'drop-shadow(0 0 8px rgba(255, 107, 0, 0.4))'
              ]
            }}
            transition={{
              filter: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }}
          />
        </div>
      </motion.div>

      {/* CONTENT */}
      <div className="mx-auto max-w-6xl px-6 md:px-12 mt-4 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT TEXT */}
          <div>
            <p className="text-black leading-relaxed">{project.description}</p>

            {project.highlights && (
              <ul className="mt-6 space-y-3">
                {project.highlights.map((h, i) => (
                  <motion.li
                    key={i}
                    custom={i}
                    variants={highlightItem}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="text-sm text-black flex gap-3"
                  >
                    <span className="w-2 h-2 mt-1 rounded-full bg-[#FF6B00]" />
                    {h}
                  </motion.li>
                ))}
              </ul>
            )}

            {project.extra && <div className="mt-10">{project.extra}</div>}
          </div>

          {/* RIGHT PANEL */}
          <aside className="space-y-6">
            <div className="rounded-xl p-5 bg-white/5 border border-white/10">
              <h4 className="text-black font-semibold text-sm">Tech Stack</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <TechPill key={t} name={t} />
                ))}
              </div>
            </div>

            <div className="rounded-xl p-5 bg-white/5 border border-white/10">
              <h4 className="text-black font-semibold text-sm">Links</h4>
              <div className="mt-3 flex flex-col gap-3">
                {project.ctaUrl && (
                  <a
                    href={project.ctaUrl}
                    target="_blank"
                    className="px-4 py-2 rounded-full bg-[#FF6B00] text-black text-sm font-semibold text-center hover:brightness-110 transition"
                  >
                    View Project
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
      </motion.div>
    </motion.section>
  );
};

// --------------------------------------------------
// Additional Projects Grid
// --------------------------------------------------
const AdditionalProjects = () => (
  <div className="mt-24">
    <motion.h2 
      className="text-3xl font-bold bg-gradient-to-r from-[#FF6B00] via-[#FF8C42] to-[#FFB366] bg-clip-text text-transparent text-center mb-10"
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      Additional Projects
    </motion.h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        {gridProjects.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl p-[1px] hover:bg-white/10 transition"
            style={{
              background: 'linear-gradient(90deg, #FF6B00, #FF8C42, #FFB366, #FF6B00)',
              backgroundSize: '300% 300%',
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{
              backgroundPosition: {
                duration: 4,
                repeat: Infinity,
                ease: 'linear'
              }
            }}
          >
            <div className="rounded-2xl overflow-hidden bg-gradient-to-b from-black to-[#070707]">
              <div className="relative">
                <img src={p.heroImage} alt={p.heroAlt} className="w-full h-48 object-cover" />

                {/* small accent bar at top-right of the image */}
                <motion.div
                  className="absolute right-4 top-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#FF6B00] to-transparent origin-left"
                  variants={accentVariant}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                  style={{ 
                    transformOrigin: "left center",
                    filter: 'drop-shadow(0 0 6px rgba(255, 107, 0, 0.5))'
                  }}
                  whileHover={{ 
                    scaleX: 1.3,
                    filter: 'drop-shadow(0 0 10px rgba(255, 107, 0, 0.8))'
                  }}
                  animate={{
                    filter: [
                      'drop-shadow(0 0 6px rgba(255, 107, 0, 0.5))',
                      'drop-shadow(0 0 10px rgba(255, 107, 0, 0.7))',
                      'drop-shadow(0 0 6px rgba(255, 107, 0, 0.5))'
                    ]
                  }}
                  transition={{
                    filter: {
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }
                  }}
                />
              </div>

              <div className="p-6 relative">
              <motion.h3 
                className="font-semibold text-xl bg-gradient-to-r from-white via-[#FF8C42] to-white bg-clip-text text-transparent"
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
                whileHover={{
                  backgroundPosition: ['100% 50%', '0% 50%'],
                  transition: { duration: 0.8 }
                }}
              >
                {p.title}
              </motion.h3>
              <motion.p 
                className="text-sm bg-gradient-to-r from-[#FFB366] to-white bg-clip-text text-transparent mt-1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                {p.subtitle}
              </motion.p>
              <p className="text-white text-sm mt-3">{p.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {p.techStack.map((t) => (
                  <TechPill key={t} name={t} textColor="text-white" />
                ))}
              </div>

              <div className="mt-5">
                <a
                  href={p.ctaUrl}
                  target="_blank"
                  className="inline-block px-4 py-2 rounded-full bg-[#FF6B00] text-black text-sm font-semibold"
                >
                  View Project →
                </a>
              </div>
            </div>
            </div>
          </motion.div>
        ))}
      </div>
  </div>
);

// --------------------------------------------------
// MAIN COMPONENT EXPORT
// --------------------------------------------------
const ProjectsCentre = () => (
  <section className="bg-gradient-to-b from-black to-[#070707] py-20">
    <div className="mx-auto max-w-7xl px-6 md:px-12">
      {/* Header */}
      <header className="text-center mb-20">
        <motion.h1 
          className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#FF6B00] via-[#FF8C42] to-[#FFB366] bg-clip-text text-transparent"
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Project Centre
        </motion.h1>
        <motion.p 
          className="mt-3 text-white max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Explore my central hub of engineering projects, from flagship builds to production-grade solutions.
        </motion.p>
      </header>

      {/* Cinematic Projects */}
      <div className="space-y-28">
        {cinematicProjects.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
      </div>

      {/* Additional Projects */}
      <AdditionalProjects />
    </div>
  </section>
);

export default ProjectsCentre;
