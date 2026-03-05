import { motion } from "framer-motion";
import { FolderPlus, CheckCircle, Play, Eye, List, BarChart3, ListTodo, Bell } from "lucide-react";
import { type LucideIcon } from "lucide-react";

const commands: { name: string; cmd: string; desc: string; icon: LucideIcon; features: string[] }[] = [
  {
    name: "init",
    cmd: "gitcron init --template standard",
    desc: "Scaffold a new cron.yaml configuration.",
    icon: FolderPlus,
    features: ["--template minimal", "--template standard", "--template full"],
  },
  {
    name: "generate",
    cmd: "gitcron generate",
    desc: "Compile cron.yaml into GitHub Actions workflow files.",
    icon: Play,
    features: ["--dry-run", "--diff", "--force"],
  },
  {
    name: "validate",
    cmd: "gitcron validate",
    desc: "Validate cron.yaml against the schema.",
    icon: CheckCircle,
    features: ["--strict"],
  },
  {
    name: "list",
    cmd: "gitcron list",
    desc: "List all schedules, tasks, and reminders.",
    icon: List,
    features: ["--schedules", "--tasks", "--reminders"],
  },
  {
    name: "status",
    cmd: "gitcron status",
    desc: "Overview of your gitcron configuration and run history.",
    icon: BarChart3,
    features: ["schedule count", "last run times", "workflow sync status"],
  },
  {
    name: "task",
    cmd: "gitcron task create \"Fix login bug\"",
    desc: "Git-native task management. Every mutation is a commit.",
    icon: ListTodo,
    features: ["create", "list", "update", "show"],
  },
  {
    name: "remind",
    cmd: "gitcron remind create weekly-sync",
    desc: "Create and manage recurring reminders.",
    icon: Bell,
    features: ["create", "list", "fire", "pause", "resume"],
  },
  {
    name: "preview",
    cmd: "gitcron generate --dry-run",
    desc: "Preview generated workflows without writing files.",
    icon: Eye,
    features: ["stdout output", "no file writes", "diff comparison"],
  },
];

export function CLISection() {
  return (
    <section id="cli" className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">CLI Commands</h2>
          <p className="text-sm text-muted-foreground font-body">
            Everything you need from the command line.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {commands.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="paper-card p-5 group"
            >
              <div className="flex items-center gap-2 mb-2 relative z-10">
                <c.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-heading font-semibold text-foreground">{c.name}</span>
              </div>
              <code className="text-[10px] text-primary/80 font-body block mb-2 relative z-10">{c.cmd}</code>
              <p className="text-xs text-muted-foreground leading-relaxed font-body mb-3 relative z-10">{c.desc}</p>
              <div className="flex flex-wrap gap-1.5 relative z-10">
                {c.features.map((f) => (
                  <span key={f} className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-body">
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
