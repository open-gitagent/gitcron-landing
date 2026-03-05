import { motion } from "framer-motion";
import { GitBranch, Zap, Clock, Terminal } from "lucide-react";
import { type LucideIcon } from "lucide-react";

const features: { label: string; desc: string; icon: LucideIcon }[] = [
  {
    label: "No Infrastructure",
    desc: "No servers, no queues, no databases. GitHub Actions IS the scheduler. Push cron.yaml and you're done.",
    icon: Zap,
  },
  {
    label: "Git-Native",
    desc: "Schedules, tasks, and reminders are version-controlled YAML files. Branch, diff, and PR your scheduling changes.",
    icon: GitBranch,
  },
  {
    label: "Agent-First",
    desc: "Built for AI agents. Schedule gitclaw, gitagent, Claude Code, OpenAI, or any CLI tool on a cron. Adapters for every runtime.",
    icon: Clock,
  },
  {
    label: "Any Command",
    desc: "Not just agents — schedule any shell command. Linting, builds, data pipelines, health checks. If it runs in a terminal, gitcron schedules it.",
    icon: Terminal,
  },
];

export function WhySection() {
  return (
    <section id="why" className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Why gitcron</h2>
          <p className="text-sm text-muted-foreground max-w-lg font-body">
            AI agents need cron. There's no standard way to schedule them. Until now.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="paper-card p-6 group"
            >
              <div className="flex items-center gap-2 mb-3 relative z-10">
                <f.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-heading font-semibold text-foreground">{f.label}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed font-body relative z-10">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
