export function TerminalPane() {
  return (
    <section className="border-t border-vscode-border bg-black p-3 text-xs">
      <p className="text-vscode-muted">Terminal (xterm.js integration placeholder)</p>
      <p className="mt-2 text-green-400">$ npm run dev</p>
      <p className="text-vscode-text">Starting web and server workspaces...</p>
    </section>
  );
}
