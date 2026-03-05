import { motion } from "framer-motion";

const adapters = [
  {
    name: "Claude Code",
    adapter: "claude",
    runtime: "Claude Code via gitagent",
    best: "Code changes, PRs",
    install: "gitagent",
  },
  {
    name: "OpenAI",
    adapter: "openai",
    runtime: "OpenAI API via gitagent",
    best: "Analysis, reviews",
    install: "gitagent",
  },
  {
    name: "gitclaw",
    adapter: "gitclaw",
    runtime: "gitclaw runtime (pi-agent-core)",
    best: "Full agent with tools, hooks, audit, compliance",
    install: "gitclaw",
  },
  {
    name: "System Prompt",
    adapter: "system-prompt",
    runtime: "System prompt export via gitagent",
    best: "Generic LLM integration",
    install: "gitagent",
  },
  {
    name: "Shell Command",
    adapter: "command",
    runtime: "Direct shell execution",
    best: "Linting, builds, scripts, pipelines",
    install: "none",
  },
];

export function AdaptersSection() {
  return (
    <section id="adapters" className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Adapters</h2>
          <p className="text-sm text-muted-foreground max-w-lg font-body">
            Gitcron works with any agent framework. Pick an adapter or use raw shell commands.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {adapters.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="paper-card p-5 group"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-heading font-semibold text-foreground">{a.name}</span>
                  <code className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-body">
                    adapter: {a.adapter}
                  </code>
                </div>
                <p className="text-xs text-muted-foreground font-body mb-2">{a.runtime}</p>
                <div className="flex items-center justify-between text-[10px] font-body">
                  <span className="text-muted-foreground/70">Best for: <span className="text-foreground/70">{a.best}</span></span>
                </div>
                {a.install !== "none" && (
                  <code className="text-[10px] text-primary/60 font-body mt-2 block">requires: {a.install}</code>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
