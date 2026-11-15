import { PROCESS, STDOUT, EXIT, PATH } from '@/core';

export interface WinEventMap {
  resize: CustomEvent<[width: number, height: number]>;
  exit: CustomEvent<[code: number]>;
  sigint: Event;
}

export type WinEventName = keyof WinEventMap;
export type WinEvent<K extends WinEventName> = WinEventMap[K];
export type WinListener<K extends WinEventName> = (e: WinEvent<K>) => void;

export interface WinType {
  width(): number;
  height(): number;
  area(): [number, number];
  isTTY(): boolean;
  hasColors(): boolean;

  pwd(): string;
  pid(): number;
  args(): string[];
  nodeVersion(): string;
  env(key: string): string | undefined;
  env(): NodeJS.ProcessEnv;
  exit(message?: string, code?: number): never;

  filename(): string;
  dirname(): string;
  pathSep(): string;

  sleep(ms: number): Promise<void>;

  on<K extends WinEventName>(event: K, callback: WinListener<K>): void;
  once<K extends WinEventName>(event: K, callback: WinListener<K>): void;
  off<K extends WinEventName>(event: K, callback: WinListener<K>): void;
}

const target = new EventTarget();

STDOUT.on('resize', () => {
  target.dispatchEvent(new CustomEvent('resize', {
    detail: [STDOUT.columns ?? 0, STDOUT.rows ?? 0],
  }));
});

PROCESS.on('exit', (code) => {
  target.dispatchEvent(new CustomEvent('exit', { detail: [code ?? 0] }));
});

PROCESS.on('SIGINT', () => {
  target.dispatchEvent(new Event('sigint'));
  PROCESS.exit(0);
});

export const win: WinType = {
  width: () => STDOUT.columns ?? 0,
  height: () => STDOUT.rows ?? 0,
  area: () => [STDOUT.columns ?? 0, STDOUT.rows ?? 0],
  isTTY: () => STDOUT.isTTY ?? false,
  hasColors: () => STDOUT.hasColors?.() ?? false,
  pwd: () => PROCESS.cwd(),
  pid: () => PROCESS.pid,
  args: () => PROCESS.argv.slice(2),
  nodeVersion: () => PROCESS.version,
  env: ((key?: string) => key ? PROCESS.env[key] : PROCESS.env) as WinType['env'],
  exit: (message?: string, code = 0) => {
    if (message) STDOUT.write(message + '\n');
    EXIT(code);
  },
  filename: () => import.meta.filename,
  dirname: () => import.meta.dirname,
  pathSep: () => PATH.sep,
  sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  on: (event, callback) => {
    target.addEventListener(event, callback as EventListener);
  },
  once: (event, callback) => {
    target.addEventListener(event, callback as EventListener, { once: true });
  },
  off: (event, callback) => {
    target.removeEventListener(event, callback as EventListener);
  },
};