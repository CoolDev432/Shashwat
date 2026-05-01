import { motion } from "motion/react";

const SKILLS = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind", "Motion", "Three.js"],
  backend: ["Node.js", "Python", "PostgreSQL", "Redis", "Docker", "AWS"],
  ai: ["TensorFlow", "PyTorch", "LangChain", "OpenAI", "HuggingFace", "Agents"],
};

const SkillRow = ({ words, direction = 1 }: { words: string[], direction?: 1 | -1 }) => {
  return (
    <div className="flex overflow-hidden py-4 border-y border-fg/5">
      <motion.div
        animate={{
          x: direction === 1 ? [0, -1000] : [-1000, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-12 whitespace-nowrap px-6 shrink-0"
      >
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span 
            key={i} 
            className="text-6xl md:text-8xl font-black uppercase text-fg opacity-20 hover:opacity-100 hover:text-accent transition-all duration-300 cursor-default px-4"
          >
            {word}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-neutral-900/30">
      <div className="px-6 mb-20">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="font-mono text-accent uppercase tracking-widest mb-4"
        >
          My Toolbox
        </motion.p>
        <h2 className="text-5xl md:text-7xl font-black max-w-2xl leading-none">
          Forging the future with <span className="text-accent underline decoration-4 underline-offset-8 italic">modern</span> stacks.
        </h2>
      </div>

      <div className="mt-20">
        <SkillRow words={SKILLS.frontend} />
        <SkillRow words={SKILLS.backend} direction={-1} />
        <SkillRow words={SKILLS.ai} />
      </div>

      <div className="px-6 mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 text-sm font-light leading-relaxed text-fg/60">
        <div>
          <h4 className="text-fg font-bold mb-4 uppercase tracking-widest text-xs">Architectural Philosophy</h4>
          Scalable, modular, and performance-first. I believe in writing code that is as beautiful and maintainable as the interfaces it powers.
        </div>
        <div>
          <h4 className="text-fg font-bold mb-4 uppercase tracking-widest text-xs">AI-First Approach</h4>
          Beyond simple prompts. I build autonomous agents that can plan, execute, and learn within complex business environments.
        </div>
        <div>
          <h4 className="text-fg font-bold mb-4 uppercase tracking-widest text-xs">Design Sensibility</h4>
          Pixels matter. I bridge the gap between engineering and aesthetics to deliver immersive digital experiences.
        </div>
      </div>
    </section>
  );
}
