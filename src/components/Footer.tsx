import { motion } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="px-6 pt-32 pb-12 bg-bg border-t border-fg/5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 mb-32">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent font-mono uppercase tracking-[0.3em] mb-6"
          >
            Have a project in mind?
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-[10vw] leading-[0.8] font-black uppercase mb-12"
          >
            Let's<br />Collaborate
          </motion.h2>
          
          <motion.a 
            href="mailto:shashwat.codes12@gmail.com"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl md:text-4xl font-light hover:text-accent transition-colors flex items-center gap-4 group"
          >
            shashwat.codes12@gmail.com
            <ArrowUpRight className="w-10 h-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
          </motion.a>
        </div>

        <div className="flex flex-col gap-8 w-full md:w-auto">
          <div className="flex gap-4">
            {[
              { icon: Github, href: "https://github.com/shashwat" },
              { icon: Linkedin, href: "https://linkedin.com/in/shashwat" },
              { icon: Twitter, href: "https://twitter.com/shashwat" },
              { icon: Mail, href: "mailto:shashwat.codes12@gmail.com" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ y: -5, color: "var(--color-accent)" }}
                className="w-16 h-16 rounded-full border border-fg/10 flex items-center justify-center hover:border-accent transition-all"
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-fg/40 space-y-2">
            <div>Based in Lucknow, India</div>
            <div>Working Worldwide (Remote)</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-fg/5 pt-12 text-fg/40 text-[10px] uppercase tracking-[0.2em] font-mono">
        <div>© {currentYear} Shashwat Singh. Build for the future.</div>
        <div className="flex gap-12">
          <a href="#" className="hover:text-fg transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-fg transition-colors">Terms of Service</a>
        </div>
        <div>v1.0.0 — Crafted with AI Studio</div>
      </div>
    </footer>
  );
}
