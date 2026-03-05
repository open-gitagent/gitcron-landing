import { motion } from "framer-motion";
import { GitPullRequest, GitBranch, GitCommit, CircleOff } from "lucide-react";
import { type LucideIcon } from "lucide-react";

const strategies: { name: string; behavior: string; icon: LucideIcon; yaml: string }[] = [
  {
    name: "pr",
    behavior: "Create branch, run agent, commit, push, open PR",
    icon: GitPullRequest,
    yaml: 'strategy: pr\nbase: main\nname_template: "gitcron/{{name}}/{{date}}"',
  },
  {
    name: "create",
    behavior: "Create branch, run, commit, push (no PR)",
    icon: GitBranch,
    yaml: "strategy: create\nbase: main",
  },
  {
    name: "commit",
    behavior: "Run, commit, push directly to base branch",
    icon: GitCommit,
    yaml: "strategy: commit\nbase: main",
  },
  {
    name: "none",
    behavior: "Run only (no git operations)",
    icon: CircleOff,
    yaml: "strategy: none",
  },
];

export function BranchStrategiesSection() {
  return (
    <section id="strategies" className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Branch Strategies</h2>
          <p className="text-sm text-muted-foreground max-w-lg font-body">
            Control how scheduled runs interact with git. From full PR workflows to fire-and-forget.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {strategies.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="paper-card p-5 group"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <s.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-heading font-semibold text-foreground">{s.name}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-body mb-3">{s.behavior}</p>
                <pre className="text-[10px] text-primary/70 font-body leading-4 bg-primary/5 rounded px-2 py-1.5">
                  {s.yaml}
                </pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
