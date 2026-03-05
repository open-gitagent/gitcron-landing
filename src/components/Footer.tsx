export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-12">
          <div>
            <span className="font-heading text-sm font-semibold text-foreground mb-3 block">
              <span className="text-primary">&#x2726;</span> gitcron
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed font-body">
              Cron for AI agents. Git-native scheduling, tasks, and reminders.
            </p>
          </div>

          <div>
            <span className="text-xs font-heading font-semibold text-foreground mb-3 block">Docs</span>
            <div className="space-y-2">
              {["Getting Started", "CLI Reference", "cron.yaml Schema", "Branch Strategies"].map((l) => (
                <a key={l} href="#" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">
                  {l}
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-heading font-semibold text-foreground mb-3 block">Ecosystem</span>
            <div className="space-y-2">
              <a href="https://github.com/open-gitagent/gitagent" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">gitagent</a>
              <a href="https://github.com/open-gitagent/gitclaw" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">gitclaw</a>
              <a href="https://github.com/open-gitagent/registry" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">Registry</a>
              <a href="https://github.com/open-gitagent/gitmachine" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">gitmachine</a>
            </div>
          </div>

          <div>
            <span className="text-xs font-heading font-semibold text-foreground mb-3 block">Community</span>
            <div className="space-y-2">
              <a href="https://github.com/open-gitagent/gitcron" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">GitHub</a>
              <a href="https://discord.gg/hVZV8Xyjdc" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">Discord</a>
              <a href="https://github.com/open-gitagent/gitcron/discussions" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">Discussions</a>
              <a href="https://github.com/open-gitagent/gitcron/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted-foreground hover:text-foreground transition-colors font-body">Contributing</a>
            </div>
          </div>
        </div>

        <div className="line-glow w-full mb-6" />

        <p className="text-xs text-muted-foreground text-center font-body">
          gitcron is open source. MIT License.
        </p>
        <p className="text-[10px] text-muted-foreground/50 text-center font-body mt-2">
          Part of the <a href="https://github.com/open-gitagent" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">open-gitagent</a> ecosystem
        </p>
      </div>
    </footer>
  );
}
