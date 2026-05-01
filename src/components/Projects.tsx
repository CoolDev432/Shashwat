import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "LancerWrite",
    category: "SaaS / Full Stack",
    image: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1200",
    description: "A comprehensive platform for freelance writers to manage their workflow, from drafting and revisions to client delivery.",
    tech: ["Next.js", "Firebase", "TipTap", "Clerk"],
  },
  {
    title: "SureSlot",
    category: "SaaS / Scheduling",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=1200",
    description: "Intelligent appointment booking system designed for service providers, featuring real-time availability and automated notifications.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    title: "AgentX Orchestrator",
    category: "AI Agents",
    image: "https://images.unsplash.com/photo-1675557009875-436f5298a005?auto=format&fit=crop&q=80&w=1200",
    description: "Autonomous multi-agent system that coordinates complex workflows using chain-of-thought reasoning and tool use.",
    tech: ["Python", "LangChain", "OpenAI", "FastAPI"],
  },
  {
    title: "Semantic Search Agent",
    category: "NLP / AI",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1200",
    description: "An AI-powered document retrieval agent that utilizes vector embeddings for hyper-accurate semantic search and synthesis.",
    tech: ["LlamaIndex", "Pinecone", "HuggingFace", "TypeScript"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="flex justify-between items-baseline mb-20">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black"
        >
          Featured<br />Works
        </motion.h2>
        <div className="hidden md:block w-1/3 h-px bg-fg/20" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-24">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i % 2 * 0.2 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[4/5] bg-neutral-900 mb-6">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-accent text-bg px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  {project.category}
                </span>
              </div>
            </div>

            <h3 className="text-3xl font-bold mb-2 group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-fg/60 mb-6 max-w-sm line-clamp-2">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="font-mono text-[10px] text-fg/40 uppercase tracking-tighter border border-fg/10 px-2 py-0.5">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
