import { motion } from "framer-motion";
import { useState } from "react";
import { Clock, Calendar, Bell, ListTodo, GitBranch, Settings, FileText, Folder, Copy, Check } from "lucide-react";

type TreeNode = {
  name: string;
  icon: React.ReactNode;
  color: string;
  tag?: string;
  children?: TreeNode[];
};

const tree: TreeNode[] = [
  {
    name: "cron.yaml",
    icon: <Clock className="w-3 h-3" />,
    color: "text-primary",
    tag: "config",
  },
  {
    name: "schedules/",
    icon: <Calendar className="w-3 h-3" />,
    color: "text-foreground",
    tag: "schedules",
    children: [
      { name: "nightly-review.yaml", icon: <FileText className="w-3 h-3" />, color: "text-muted-foreground" },
      { name: "weekly-lint.yaml", icon: <FileText className="w-3 h-3" />, color: "text-muted-foreground" },
    ],
  },
  {
    name: ".gitcron/",
    icon: <Folder className="w-3 h-3" />,
    color: "text-foreground",
    children: [
      {
        name: "tasks/",
        icon: <ListTodo className="w-3 h-3" />,
        color: "text-primary",
        tag: "tasks",
        children: [
          { name: "TASK-001.yaml", icon: <FileText className="w-3 h-3" />, color: "text-muted-foreground" },
          { name: "TASK-002.yaml", icon: <FileText className="w-3 h-3" />, color: "text-muted-foreground" },
        ],
      },
    ],
  },
  {
    name: "reminders/",
    icon: <Bell className="w-3 h-3" />,
    color: "text-primary",
    tag: "reminders",
    children: [
      { name: "weekly-status.yaml", icon: <FileText className="w-3 h-3" />, color: "text-muted-foreground" },
    ],
  },
  {
    name: ".github/",
    icon: <GitBranch className="w-3 h-3" />,
    color: "text-foreground",
    children: [
      {
        name: "workflows/",
        icon: <Folder className="w-3 h-3" />,
        color: "text-foreground/70",
        tag: "generated",
        children: [
          { name: "gitcron-nightly-review.yml", icon: <Settings className="w-3 h-3" />, color: "text-primary/70" },
          { name: "gitcron-weekly-lint.yml", icon: <Settings className="w-3 h-3" />, color: "text-primary/70" },
        ],
      },
    ],
  },
];

function flattenTree(nodes: TreeNode[], depth = 0, parentIsLast: boolean[] = []): { node: TreeNode; depth: number; isLast: boolean; guides: boolean[] }[] {
  const result: { node: TreeNode; depth: number; isLast: boolean; guides: boolean[] }[] = [];
  nodes.forEach((node, i) => {
    const isLast = i === nodes.length - 1;
    result.push({ node, depth, isLast, guides: parentIsLast });
    if (node.children) {
      result.push(...flattenTree(node.children, depth + 1, [...parentIsLast, isLast]));
    }
  });
  return result;
}

const flatTree = flattenTree(tree);

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const cmd = "npm install -g gitcron";

  const handleCopy = () => {
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-20 pb-20 px-6">
      <div className="flame-bg" />

      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 sketch-border rounded-full px-2 sm:px-3 py-1 text-xs text-muted-foreground mb-3 flex-wrap">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-primary font-medium">Open Source</span> v0.1.0
              <span className="text-muted-foreground/40 hidden sm:inline">·</span>
              <span className="tracking-widest uppercase text-[10px] hidden sm:inline">Cron for AI agents</span>
            </div>

            <div className="flex items-center gap-3 mb-1">
              <Clock className="w-10 h-10 sm:w-14 sm:h-14 text-primary" />
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-bold leading-none tracking-tight text-foreground">
                <span className="text-foreground">Git</span><span className="text-primary">Cron</span>
              </h1>
            </div>
            <p className="text-sm text-muted-foreground/60 mb-4 font-body italic">cron.yaml to GitHub Actions</p>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-2 font-body">
              Schedule any AI agent — <span className="text-foreground/80">gitclaw, gitagent, Claude Code SDK, OpenAI, or your own</span> — using <code className="text-primary">cron.yaml</code> compiled to GitHub Actions. No servers. No queues. Just git.
            </p>
            <p className="text-[11px] text-muted-foreground/60 mb-8 font-body">
              Part of the <a href="https://github.com/open-gitagent" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">open-gitagent</a> ecosystem
            </p>

            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              <a
                href="#quickstart"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-xs font-medium px-3 sm:px-4 py-2 rounded-md transition-opacity hover:opacity-90 font-body sketch-border border-primary"
              >
                Get Started
              </a>
              <a
                href="https://github.com/open-gitagent/gitcron"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 sketch-border text-xs font-medium text-foreground px-3 sm:px-4 py-2 rounded-md transition-colors hover:bg-accent font-body"
              >
                View on GitHub
              </a>
            </div>

            {/* Copyable install command */}
            <div className="mt-6">
              <div className="code-block sketch-border border-primary/30 flex items-center gap-2 !py-2 sm:!py-2.5 !px-3 sm:!px-4">
                <span className="text-xs text-muted-foreground font-body truncate flex-1 cursor-pointer" onClick={handleCopy}>
                  <span className="text-primary">$ </span>
                  <span className="text-foreground/90">{cmd}</span>
                </span>
                <button
                  onClick={handleCopy}
                  className="text-muted-foreground/50 hover:text-foreground transition-colors shrink-0"
                  aria-label="Copy command"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-5 mb-2 font-body">Works with</p>
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              {[
                { label: "gitclaw", href: "https://github.com/open-gitagent/gitclaw" },
                { label: "gitagent", href: "https://github.com/open-gitagent/gitagent" },
                { label: "Claude Code", href: "https://github.com/anthropics/claude-code" },
                { label: "OpenAI", href: "https://openai.com" },
                { label: "Any CLI", href: "#adapters" },
              ].map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  target={a.href.startsWith("#") ? undefined : "_blank"}
                  rel={a.href.startsWith("#") ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-2 sketch-border rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:bg-accent transition-colors font-body"
                >
                  <span>{a.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Terminal tree */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="code-block sketch-border">
              <div className="terminal-header">
                <span className="terminal-dot bg-primary/30" />
                <span className="terminal-dot bg-primary/20" />
                <span className="terminal-dot bg-primary/10" />
                <span className="ml-3 text-xs text-muted-foreground font-body">terminal</span>
              </div>

              {/* Flow indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2 mb-3 pb-3 border-b border-border"
              >
                <Clock className="w-3 h-3 text-muted-foreground/50" />
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50 mr-1 font-body">Flow</span>
                <div className="flex items-center gap-1.5">
                  {[
                    { name: "cron.yaml", color: "bg-primary/50", text: "text-primary/70" },
                    { name: "generate", color: "bg-foreground/40", text: "text-foreground/60" },
                    { name: "workflows/", color: "bg-primary", text: "text-primary" },
                  ].map((step, i) => (
                    <span key={step.name} className="flex items-center gap-1">
                      {i > 0 && <span className="text-muted-foreground/30 text-[10px]">&rarr;</span>}
                      <span className={`inline-flex items-center gap-1 text-[10px] font-body font-semibold ${step.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${step.color}`} />
                        {step.name}
                      </span>
                    </span>
                  ))}
                </div>
              </motion.div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 font-body">
                <span className="text-primary">$</span> tree my-project/
              </div>

              <div className="font-body text-[11px] sm:text-[13px] leading-[18px] sm:leading-[22px] overflow-x-auto">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-2 mb-1"
                >
                  <Folder className="w-3.5 h-3.5 text-primary" />
                  <span className="text-foreground font-semibold">my-project/</span>
                </motion.div>

                {flatTree.map((item, i) => {
                  const { node, depth, isLast, guides } = item;
                  let guideStr = "";
                  for (let d = 0; d < depth; d++) {
                    guideStr += guides[d] ? "    " : "|   ";
                  }
                  const connector = isLast ? "└── " : "├── ";

                  return (
                    <motion.div
                      key={`${node.name}-${i}`}
                      initial={{ opacity: 0, x: -3 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + i * 0.03 }}
                      className="flex items-center group hover:bg-accent/30 rounded-sm -mx-1 px-1"
                    >
                      <span className="text-muted-foreground/50 whitespace-pre select-none">{guideStr}{connector}</span>
                      <span className={`${node.color} mr-1.5 flex-shrink-0`}>{node.icon}</span>
                      <span className={node.children ? "text-foreground font-medium" : "text-muted-foreground"}>
                        {node.name}
                      </span>
                      {node.tag && (
                        <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">
                          {node.tag}
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
