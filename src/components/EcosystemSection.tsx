import { motion } from "framer-motion";
import { FileText, Cpu, Clock } from "lucide-react";

const projects = [
  {
    name: "gitagent",
    desc: "Git-native AI agent standard",
    href: "https://github.com/open-gitagent/gitagent",
    icon: FileText,
  },
  {
    name: "gitclaw",
    desc: "Universal git-native agent runtime",
    href: "https://github.com/open-gitagent/gitclaw",
    icon: Cpu,
  },
  {
    name: "gitcron",
    desc: "Git-native scheduling and task management",
    href: "https://github.com/open-gitagent/gitcron",
    icon: Clock,
    current: true,
  },
];

export function EcosystemSection() {
  return (
    <section className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Part of the open-gitagent ecosystem</h2>
          <p className="text-sm text-muted-foreground font-body">
            A suite of git-native tools for building, running, and scheduling AI agents.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block paper-card p-5 hover:border-primary/40 transition-colors group ${p.current ? 'border-primary/30' : ''}`}
              >
                <div className="flex items-center gap-2 mb-2 relative z-10">
                  <p.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-heading font-semibold text-foreground">{p.name}</span>
                  {p.current && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-body">
                      you are here
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-body relative z-10">{p.desc}</p>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
