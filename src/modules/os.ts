import { OS } from '@/core';

export interface OSType {
  platform: () => string;
  arch: () => string;
  type: () => string;
  release: () => string;
  version: () => string;
  machine: () => string;
  endianness: () => string;
  homedir: () => string;
  username: () => string;
  user: () => {
    name: string;
    uid: number;
    gid: number;
    shell: string;
    homedir: string;
  };
  hostname: () => string;
  tmpdir: () => string;
  ip: () => string;
  cpus: () => {
    model: string;
    speed: number;
    times: {
      user: number;
      nice: number;
      sys: number;
      idle: number;
      irq: number;
    };
  }[];
  memory: () => {
    total: number;
    free: number;
    used: number;
  };
  uptime: () => number;
  loadavg: () => [number, number, number];
}

export const os: OSType = {
  platform: () => OS.platform(),
  arch: () => OS.arch(),
  type: () => OS.type(),
  release: () => OS.release(),
  version: () => OS.version(),
  machine: () => OS.machine(),
  endianness: () => OS.endianness(),
  homedir: () => OS.homedir(),
  username: () => OS.userInfo().username,
  user: () => {
    const u = OS.userInfo();
    return {
      name: u.username,
      uid: u.uid,
      gid: u.gid,
      shell: u.shell ?? '',
      homedir: u.homedir,
    };
  },
  hostname: () => OS.hostname(),
  tmpdir: () => OS.tmpdir(),
  ip: () => {
    const interfaces = OS.networkInterfaces();
    for (const name in interfaces) {
      for (const iface of interfaces[name] ?? []) {
        if (!iface.internal && iface.family === 'IPv4') {
          return iface.address;
        }
      }
    }
    return '127.0.0.1';
  },
  cpus: () =>
    OS.cpus().map((c) => ({
      model: c.model,
      speed: c.speed,
      times: c.times,
    })),
  memory: () => {
    const total = OS.totalmem();
    const free = OS.freemem();
    return { total, free, used: total - free };
  },
  uptime: () => OS.uptime(),
  loadavg: () => OS.loadavg() as [number, number, number],
};