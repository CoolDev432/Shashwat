import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item: any = {
    hidden: { y: 200, skewY: 10 },
    show: { 
      y: 0, 
      skewY: 0, 
      transition: { 
        duration: 2, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    },
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-end px-6 pb-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-2/3 h-full grayscale opacity-20 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1500" 
          className="w-full h-full object-cover" 
          alt="Abstract background"
        />
      </div>
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent opacity-10 blur-[150px] rounded-full" />
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10"
      >
        <div className="overflow-hidden mb-2">
          <motion.p variants={item} className="text-accent font-mono text-sm uppercase tracking-[0.3em] mb-4">
            Shashwat Singh — Web & AI/ML
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h1 
            variants={item}
            className="text-[12vw] leading-[0.85] font-black uppercase text-fg"
          >
            Creative
          </motion.h1>
        </div>
        <div className="overflow-hidden flex items-baseline gap-4">
          <motion.h1 
            variants={item}
            className="text-[12vw] leading-[0.85] font-black uppercase italic outline-text text-transparent"
          >
            Developer
          </motion.h1>
          <motion.div 
            variants={item}
            className="hidden lg:block w-32 h-2 bg-accent mb-4" 
          />
        </div>
        <div className="overflow-hidden">
          <motion.h1 
            variants={item}
            className="text-[12vw] leading-[0.85] font-black uppercase text-fg"
          >
            Innovator
          </motion.h1>
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <motion.div 
            variants={item}
            className="max-w-md text-lg text-fg/60 leading-relaxed font-light"
          >
            Bridging the gap between robust Full Stack architectures and cutting-edge 
            AI/ML solutions. Crafting seamless user experiences powered by intelligent agents.
          </motion.div>

          <motion.div variants={item} className="flex gap-4">
            <a 
              href="#projects" 
              className="group flex items-center gap-2 border border-fg/20 px-8 py-4 rounded-full hover:bg-fg hover:text-bg transition-all duration-500"
            >
              <span className="uppercase text-sm tracking-widest font-bold">View Works</span>
              <ArrowDownRight className="group-hover:rotate-45 transition-transform" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        .outline-text {
          -webkit-text-stroke: 2px var(--color-fg);
        }
      `}</style>
    </section>
  );
}
