'use client';

import { useEffect, useRef } from 'react';

const promptText = '\\r\\n$ ';

export function TerminalPane() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    let disposed = false;
    let cleanup: (() => void) | null = null;

    const setup = async () => {
      const [{ Terminal }, { FitAddon }] = await Promise.all([
        import('xterm'),
        import('xterm-addon-fit')
      ]);

      if (disposed || !containerRef.current) {
        return;
      }

      const term = new Terminal({
        cursorBlink: true,
        fontSize: 12,
        theme: {
          background: '#000000',
          foreground: '#d4d4d4',
          cursor: '#d4d4d4'
        }
      });

      const fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(containerRef.current);
      fitAddon.fit();

      term.writeln('Autonomous AI IDE terminal ready.');
      term.writeln('Type `help` to see commands.');
      term.write(promptText);

      let commandBuffer = '';

      const runCommand = (command: string) => {
        if (!command.trim()) {
          term.write(promptText);
          return;
        }

        if (command === 'help') {
          term.writeln('Available commands: help, clear, status');
        } else if (command === 'clear') {
          term.clear();
        } else if (command === 'status') {
          term.writeln('Frontend: http://localhost:3000');
          term.writeln('Backend:  http://localhost:4000');
        } else {
          term.writeln(`Command not supported in browser terminal: ${command}`);
        }

        term.write(promptText);
      };

      const disposable = term.onData((data) => {
        const code = data.charCodeAt(0);

        if (code === 13) {
          term.write('\r\n');
          runCommand(commandBuffer);
          commandBuffer = '';
          return;
        }

        if (code === 127) {
          if (commandBuffer.length > 0) {
            commandBuffer = commandBuffer.slice(0, -1);
            term.write('\b \b');
          }
          return;
        }

        if (code < 32) {
          return;
        }

        commandBuffer += data;
        term.write(data);
      });

      const handleResize = () => fitAddon.fit();
      window.addEventListener('resize', handleResize);

      cleanup = () => {
        window.removeEventListener('resize', handleResize);
        disposable.dispose();
        term.dispose();
      };
    };

    void setup();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <section className="border-t border-vscode-border bg-black p-2">
      <div ref={containerRef} className="h-full w-full" />
    </section>
  );
}
