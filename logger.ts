// Error logger – shows a floating panel in the app with recent errors.
// Useful on Android/mobile where you cannot open DevTools easily.

type LogEntry = {
  timestamp: number;
  level: 'error' | 'warn' | 'info';
  message: string;
  detail?: string;
};

class AppLogger {
  private logs: LogEntry[] = [];
  private maxLogs = 50;
  private panel: HTMLElement | null = null;
  private visible = false;

  constructor() {
    this.interceptConsole();
    this.interceptGlobalErrors();
    this.createToggleButton();
  }

  private interceptConsole() {
    const origError = console.error;
    const origWarn = console.warn;

    console.error = (...args: unknown[]) => {
      this.add('error', args.map(String).join(' '));
      origError.apply(console, args);
    };

    console.warn = (...args: unknown[]) => {
      this.add('warn', args.map(String).join(' '));
      origWarn.apply(console, args);
    };
  }

  private interceptGlobalErrors() {
    window.addEventListener('error', (e) => {
      this.add('error', `${e.message} at ${e.filename}:${e.lineno}:${e.colno}`);
    });

    window.addEventListener('unhandledrejection', (e) => {
      this.add('error', `Unhandled Promise: ${e.reason}`);
    });
  }

  add(level: LogEntry['level'], message: string, detail?: string) {
    this.logs.unshift({ timestamp: Date.now(), level, message, detail });
    if (this.logs.length > this.maxLogs) this.logs.pop();
    if (this.visible) this.renderPanel();
  }

  private createToggleButton() {
    const btn = document.createElement('button');
    btn.textContent = '🪵';
    btn.title = 'App Logs';
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '12px',
      right: '12px',
      zIndex: '99999',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      border: 'none',
      background: '#1e293b',
      color: '#fff',
      fontSize: '18px',
      cursor: 'pointer',
      boxShadow: '0 2px 8px rgba(0,0,0,.35)',
      display: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: '0.7',
    });
    btn.addEventListener('click', () => this.toggle());
    document.addEventListener('DOMContentLoaded', () => document.body.appendChild(btn));
  }

  private toggle() {
    this.visible = !this.visible;
    if (this.visible) {
      this.renderPanel();
    } else if (this.panel) {
      this.panel.remove();
      this.panel = null;
    }
  }

  private renderPanel() {
    if (!this.panel) {
      this.panel = document.createElement('div');
      Object.assign(this.panel.style, {
        position: 'fixed',
        bottom: '60px',
        right: '12px',
        left: '12px',
        maxHeight: '55vh',
        overflowY: 'auto',
        zIndex: '99998',
        background: '#0f172a',
        color: '#e2e8f0',
        borderRadius: '16px',
        padding: '12px',
        fontSize: '11px',
        fontFamily: 'monospace',
        boxShadow: '0 4px 24px rgba(0,0,0,.5)',
      });
      document.body.appendChild(this.panel);
    }

    const colors = { error: '#ef4444', warn: '#eab308', info: '#3b82f6' };

    if (this.logs.length === 0) {
      this.panel.innerHTML = '<div style="text-align:center;color:#64748b;padding:24px;">Sin errores registrados</div>';
      return;
    }

    this.panel.innerHTML = this.logs
      .map((l) => {
        const time = new Date(l.timestamp).toLocaleTimeString();
        return `<div style="margin-bottom:6px;padding:6px 8px;background:#1e293b;border-radius:8px;border-left:3px solid ${colors[l.level]}">
          <span style="color:#64748b">${time}</span>
          <span style="color:${colors[l.level]};font-weight:700;margin-left:6px">[${l.level.toUpperCase()}]</span>
          <div style="margin-top:2px;word-break:break-all">${l.message}</div>
          ${l.detail ? `<div style="color:#94a3b8;margin-top:2px">${l.detail}</div>` : ''}
        </div>`;
      })
      .join('');
  }
}

export const logger = new AppLogger();
