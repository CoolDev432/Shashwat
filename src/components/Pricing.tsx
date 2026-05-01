import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";

const PLANS = [
  {
    name: "Standard Project",
    price: "$30",
    description: "Full-stack development, AI integration, and code optimization tasks.",
    features: ["Bi-weekly Updates", "Source Code Access", "Production Deployment", "High Performance Code"],
    accent: true,
  },
  {
    name: "Custom Integration",
    price: "$30",
    description: "Complex AI agent workflows and large-scale industrial architecture.",
    features: ["LLM Orchestration", "Custom Vector DB", "24/7 Agent Monitoring", "Technical Consulting"],
    accent: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="text-center mb-20">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="font-mono text-accent uppercase tracking-widest mb-4"
        >
          Investment
        </motion.p>
        <h2 className="text-5xl md:text-7xl font-black uppercase">Standard Rates</h2>
      </div>

      <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] p-10 border ${plan.accent ? 'border-accent bg-accent/5' : 'border-fg/10 bg-neutral-900/40'} rounded-2xl relative group hover:border-accent/40 transition-colors`}
          >
            {plan.accent && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-bg px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Most Popular
              </span>
            )}
            
            <h3 className="text-2xl font-bold mb-2 uppercase tracking-tighter">{plan.name}</h3>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-black text-accent">{plan.price}</span>
              <span className="text-fg/40 text-sm uppercase font-mono">/ hr</span>
            </div>
            
            <p className="text-fg/60 text-sm mb-8 leading-relaxed">
              {plan.description}
            </p>

            <ul className="space-y-4 mb-10">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                  <Check size={16} className="text-accent" />
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all duration-300 ${plan.accent ? 'bg-accent text-bg hover:scale-[1.02]' : 'bg-fg text-bg hover:bg-accent'}`}>
              Get Started <ArrowRight size={14} />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
