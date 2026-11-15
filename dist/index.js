/**
 * @name pie
 * @version 1.0.0
 * @author MahdiDevRoom
 * @license MIT
 * @see https://github.com/MahdiDevRoom/pie
 */

import PROCESS, {
  exit as EXIT,
  stdin as STDIN,
  stdout as STDOUT,
} from "node:process";
import READLINE from "node:readline/promises";
import PATH from "node:path";
import OS from "node:os";
import { Dye as DYE } from "dye";
// src/core/constants.ts
const ANSI = {
  up: (n = 1) => `\x1b[${n}A`,
  down: (n = 1) => `\x1b[${n}B`,
  right: (n = 1) => `\x1b[${n}C`,
  left: (n = 1) => `\x1b[${n}D`,
  to: (x, y) => {
    if (x === void 0 && y === void 0) return "\x1B[H";
    if (y === void 0) return `\x1b[${x}G`;
    if (x === void 0) return `\x1b[${y}d`;
    return `\x1b[${y};${x}H`;
  },
  home: "\x1B[H",
  savePos: "\x1B[s",
  restorePos: "\x1B[u",
  hide: "\x1B[?25l",
  show: "\x1B[?25h",
  bell: "a",
  clear: "\x1Bc",
  clearScreen: "\x1B[2J",
  clearLine: "\x1B[2K",
  clearToCursor: "\x1B[1J",
  clearFromCursor: "\x1B[J",
  clearLineLeft: "\x1B[1K",
  clearLineRight: "\x1B[0K",
  backspace: "\x1B[D\x1B[P",
  delete: "\x1B[P",
  lineHome: "\r",
  lineEnd: "\x1B[999G",
  disableAltScroll: "\x1B[?1007l",
  alternateScreen: "\x1B[?1049h",
  mainScreen: "\x1B[?1049l",
};
const EFFECT = /* @__PURE__ */ new Set([
  "bold",
  "dim",
  "italic",
  "underline",
  "blink",
  "inverse",
  "hidden",
  "strikethrough",
]);
const COLORS = /* @__PURE__ */ new Set([
  "black",
  "brightBlack",
  "red",
  "brightRed",
  "green",
  "brightGreen",
  "yellow",
  "brightYellow",
  "blue",
  "brightBlue",
  "magenta",
  "brightMagenta",
  "cyan",
  "brightCyan",
  "white",
  "brightWhite",
]);
const BG_COLORS = /* @__PURE__ */ new Set([
  "bgBlack",
  "bgBrightBlack",
  "bgRed",
  "bgBrightRed",
  "bgGreen",
  "bgBrightGreen",
  "bgYellow",
  "bgBrightYellow",
  "bgBlue",
  "bgBrightBlue",
  "bgMagenta",
  "bgBrightMagenta",
  "bgCyan",
  "bgBrightCyan",
  "bgWhite",
  "bgBrightWhite",
]);
const DEFAULT_CHECKBOX = {
  OFF: {
    text: "[ ]",
    style: {
      bold: true,
      fg: "brightBlack",
    },
  },
  ON: {
    text: "[✓]",
    style: {
      bold: true,
      fg: "brightGreen",
    },
  },
  VARIANTS: {
    radio: {
      on: "(*)",
      off: "( )",
    },
    switch: {
      on: "[ =]",
      off: "[= ]",
    },
  },
};
const DEFAULT_TAG = {
  info: {
    icon: "(i)",
    style: {
      fg: "brightBlue",
      bold: true,
    },
  },
  error: {
    icon: "(x)",
    style: {
      fg: "brightRed",
      bold: true,
    },
  },
  warning: {
    icon: "(!)",
    style: {
      fg: "brightYellow",
      bold: true,
    },
  },
  success: {
    icon: "(✓)",
    style: {
      fg: "brightGreen",
      bold: true,
    },
  },
  debug: {
    icon: "(◆)",
    style: {
      fg: "brightMagenta",
      bold: true,
    },
  },
  tip: {
    icon: "(*)",
    style: {
      fg: "brightCyan",
      bold: true,
    },
  },
  text: {
    icon: "(/)",
    style: {
      fg: "brightBlack",
      bold: true,
    },
  },
};
const DEFAULT_BADGE = {
  check: "✓",
  uncheck: "x",
  success: "✓",
  error: "✗",
  warning: "!",
  info: "i",
  question: "?",
  dot: "●",
  at: "@",
  hash: "#",
  dollar: "$",
  percent: "%",
  amp: "&",
  star: "*",
  plus: "+",
  minus: "-",
  greater: ">",
  less: "<",
  slash: "/",
  pipe: "|",
  tilde: "~",
  caret: "^",
  equals: "=",
  backslash: "\\",
  circle: "○",
  square: "□",
  diamond: "◇",
  heart: "♡",
  triangle: "△",
  circleFilled: "●",
  squareFilled: "■",
  diamondFilled: "◆",
  heartFilled: "♥",
  triangleFilled: "▲",
};
const DEFAULT_TABLE = {
  border: "+",
  horizontal: "-",
  vertical: "|",
  corners: {
    topLeft: "+",
    topRight: "+",
    bottomLeft: "+",
    bottomRight: "+",
    cross: "+",
    teeTop: "+",
    teeBottom: "+",
    teeLeft: "+",
    teeRight: "+",
  },
  padding: 1,
  style: {
    areaStyle: { fg: "brightBlack" },
    headerStyle: {
      bold: true,
      fg: "green",
    },
    itemsStyle: {},
    startStyle: {},
    endStyle: {},
    footerStyle: {},
  },
};
const DEFAULT_PROGRESS = {
  width: 20,
  filled: ")",
  empty: "-",
  filledStyle: { fg: "brightGreen" },
  emptyStyle: { fg: "brightBlack" },
  frame: ["(", ")"],
  frameStyle: { fg: "brightBlack" },
  showPercent: false,
  percentPosition: "end",
  percentFrame: [" ", ""],
  percentStyle: {
    fg: "white",
    bold: true,
  },
};
// src/core/stretch.ts
const Stretch = (unit, width) => {
  if (width <= 0) return [];
  if (unit.length === 0 || DYE.textLength(unit) === 0)
    return Array.from({ length: width }, () => " ");
  const unitLen = DYE.textLength(unit);
  const times = Math.ceil(width / unitLen);
  const repeated = unit.repeat(times);
  const blocks = DYE.parseAst(DYE.parseMarkup(repeated));
  const result = [];
  let remaining = width;
  for (const block of blocks) {
    if (remaining <= 0) break;
    const style = block.style ?? {};
    const tag = Object.keys(style).length > 0 ? DYE.createTag(style) : "";
    for (let i = 0; i < block.text.length && remaining > 0; i++) {
      const char = block.text[i];
      result.push(tag ? `${tag}${char}<!>` : char);
      remaining--;
    }
  }
  return result;
};
// src/modules/io.ts
const io = {
  newline(repeat) {
    if (Number.isInteger(repeat)) STDOUT.write("\n".repeat(repeat));
    else STDOUT.write("\n");
  },
  print(...args) {
    STDOUT.write(args.map(String).join(" "));
  },
  println(...args) {
    this.print(...args);
    this.newline();
  },
  echo(...args) {
    STDOUT.write(args.map((a) => DYE.render(String(a))).join(" "));
  },
  echoln(...args) {
    this.echo(...args);
    this.newline();
  },
  clear() {
    this.print(ANSI.clear);
  },
  clearScreen() {
    this.print(ANSI.clearScreen);
  },
  clearLine() {
    this.print(ANSI.clearLine);
  },
  clearToCursor() {
    this.print(ANSI.clearToCursor);
  },
  clearFromCursor() {
    this.print(ANSI.clearFromCursor);
  },
  clearLineLeft() {
    this.print(ANSI.clearLineLeft);
  },
  clearLineRight() {
    this.print(ANSI.clearLineRight);
  },
  bell() {
    this.print(ANSI.bell);
  },
  hide() {
    this.print(ANSI.hide);
  },
  show() {
    this.print(ANSI.show);
  },
  backspace() {
    this.print(ANSI.backspace);
  },
  delete() {
    this.print(ANSI.delete);
  },
  alternateScreen() {
    this.print(ANSI.alternateScreen);
    this.print(ANSI.home);
  },
  mainScreen() {
    this.print(ANSI.mainScreen);
    this.show();
  },
  disableAltScroll() {
    this.print(ANSI.disableAltScroll);
  },
  async readline(question) {
    this.echo(question);
    const RL = READLINE.createInterface({
      input: STDIN,
      output: STDOUT,
      terminal: false,
    });
    try {
      return await RL.question("");
    } finally {
      RL.close();
    }
  },
  readchar(question, encode = "hex") {
    if (question) this.echo(question);
    return new Promise((resolve) => {
      const wasRaw = STDIN.isRaw;
      if (STDIN.isTTY) STDIN.setRawMode(true);
      STDIN.setEncoding(encode);
      STDIN.resume();
      STDIN.once("data", (key) => {
        if (STDIN.isTTY) STDIN.setRawMode(wasRaw ?? false);
        STDIN.pause();
        resolve(String(key));
      });
    });
  },
};
// src/modules/cursor.ts
const cursor = {
  home() {
    io.print(ANSI.home);
  },
  save() {
    io.print(ANSI.savePos);
  },
  restore() {
    io.print(ANSI.restorePos);
  },
  lineHome() {
    io.print(ANSI.lineHome);
  },
  lineEnd() {
    io.print(ANSI.lineEnd);
  },
  up(n) {
    io.print(ANSI.up(n));
  },
  down(n) {
    io.print(ANSI.down(n));
  },
  right(n) {
    io.print(ANSI.right(n));
  },
  left(n) {
    io.print(ANSI.left(n));
  },
  to(x, y) {
    io.print(ANSI.to(x, y));
  },
};
// src/modules/os.ts
const os = {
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
      shell: u.shell ?? "",
      homedir: u.homedir,
    };
  },
  hostname: () => OS.hostname(),
  tmpdir: () => OS.tmpdir(),
  ip: () => {
    const interfaces = OS.networkInterfaces();
    for (const name in interfaces)
      for (const iface of interfaces[name] ?? [])
        if (!iface.internal && iface.family === "IPv4") return iface.address;
    return "127.0.0.1";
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
    return {
      total,
      free,
      used: total - free,
    };
  },
  uptime: () => OS.uptime(),
  loadavg: () => OS.loadavg(),
};
// src/modules/win.ts
const target = new EventTarget();
STDOUT.on("resize", () => {
  target.dispatchEvent(
    new CustomEvent("resize", {
      detail: [STDOUT.columns ?? 0, STDOUT.rows ?? 0],
    }),
  );
});
PROCESS.on("exit", (code) => {
  target.dispatchEvent(new CustomEvent("exit", { detail: [code ?? 0] }));
});
PROCESS.on("SIGINT", () => {
  target.dispatchEvent(new Event("sigint"));
  PROCESS.exit(0);
});
const win = {
  width: () => STDOUT.columns ?? 0,
  height: () => STDOUT.rows ?? 0,
  area: () => [STDOUT.columns ?? 0, STDOUT.rows ?? 0],
  isTTY: () => STDOUT.isTTY ?? false,
  hasColors: () => STDOUT.hasColors?.() ?? false,
  pwd: () => PROCESS.cwd(),
  pid: () => PROCESS.pid,
  args: () => PROCESS.argv.slice(2),
  nodeVersion: () => PROCESS.version,
  env: (key) => (key ? PROCESS.env[key] : PROCESS.env),
  exit: (message, code = 0) => {
    if (message) STDOUT.write(message + "\n");
    EXIT(code);
  },
  filename: () => import.meta.filename,
  dirname: () => import.meta.dirname,
  pathSep: () => PATH.sep,
  sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  on: (event, callback) => {
    target.addEventListener(event, callback);
  },
  once: (event, callback) => {
    target.addEventListener(event, callback, { once: true });
  },
  off: (event, callback) => {
    target.removeEventListener(event, callback);
  },
};
// src/modules/ink.ts
const ink = (() => {
  let current = {};
  let isRender = false;
  const build = (text, reset) => {
    const tag = Object.keys(current).length > 0 ? DYE.createTag(current) : "";
    const body = text;
    const close = reset ? "<!>" : "";
    current = {};
    return tag ? `${tag}${body}${close}` : `${body}${close}`;
  };
  const apply = (text, reset = true) => {
    const body = text ?? "";
    if (isRender) {
      isRender = false;
      const markup = build(body, true);
      return DYE.render(markup);
    }
    return build(body, reset);
  };
  const handler = {
    get(_, prop) {
      if (typeof prop !== "string") return void 0;
      if (prop === "render") {
        isRender = true;
        return createProxy();
      }
      if (prop === "reset") {
        current = { reset: true };
        return createProxy();
      }
      if (EFFECT.has(prop)) {
        current[prop] = true;
        return createProxy();
      }
      if (COLORS.has(prop)) {
        current.fg = prop;
        return createProxy();
      }
      if (BG_COLORS.has(prop)) {
        const name = prop.slice(2);
        current.bg = name.charAt(0).toLowerCase() + name.slice(1);
        return createProxy();
      }
      if (prop === "rgb")
        return (r, g, b) => {
          current.fg = `rgb(${r} ${g} ${b})`;
          return createProxy();
        };
      if (prop === "bgRgb")
        return (r, g, b) => {
          current.bg = `rgb(${r} ${g} ${b})`;
          return createProxy();
        };
      if (prop === "code")
        return (c) => {
          current.fg = `code(${c})`;
          return createProxy();
        };
      if (prop === "bgCode")
        return (c) => {
          current.bg = `code(${c})`;
          return createProxy();
        };
    },
  };
  const createProxy = () => new Proxy(apply, handler);
  return createProxy();
})();
// src/modules/ui/pad.ts
const pad = (() => {
  const spaces = (n) => (n > 0 ? " ".repeat(n) : "");
  const fn = (text, n) => {
    const p = spaces(n);
    return p + text + p;
  };
  fn.start = (text, n) => {
    return spaces(n) + text;
  };
  fn.end = (text, n) => {
    return text + spaces(n);
  };
  return fn;
})();
// src/modules/ui/center.ts
const center = (text, width) => ui.align(text, "center", width);
// src/modules/ui/end.ts
const end = (text, width) => ui.align(text, "right", width);
// src/modules/ui/line.ts
const line = (char = "-", width) => {
  const w = width ?? win.width();
  return Stretch(char, w).join("");
};
// src/modules/ui/checkbox.ts
const checkbox = (() => {
  const { ON, OFF, VARIANTS } = DEFAULT_CHECKBOX;
  const fn = (status = false) => {
    const item = status ? ON : OFF;
    return DYE.createTag(item.style) + item.text + "<!>";
  };
  fn.custom = (status, opts = {}) => {
    const {
      on = ON.text,
      off = OFF.text,
      styleOn = ON.style,
      styleOff = OFF.style,
    } = opts;
    return status
      ? DYE.createTag(styleOn) + on + "<!>"
      : DYE.createTag(styleOff) + off + "<!>";
  };
  fn.variant = (variant, status = false) => {
    return fn.custom(status, VARIANTS[variant]);
  };
  return fn;
})();
// src/modules/ui/align.ts
const align = (text, align = "left", width) => {
  const w = width ?? win.width();
  return text
    .split("\n")
    .map((line) => {
      const len = DYE.textLength(line);
      if (len >= w) return line;
      const total = w - len;
      if (align === "left") return line + " ".repeat(total);
      if (align === "right") return " ".repeat(total) + line;
      const left = Math.floor(total / 2);
      return " ".repeat(left) + line + " ".repeat(total - left);
    })
    .join("\n");
};
// src/modules/ui/wrap.ts
const wrap = (text, width) => {
  const wrapLine = (line, width) => {
    const words = line.split(" ");
    const lines = [];
    let current = "";
    for (const word of words) {
      if (DYE.textLength(word) > width) {
        if (current) {
          lines.push(current);
          current = "";
        }
        let chunk = "";
        for (const char of word)
          if (DYE.textLength(chunk + char) > width) {
            lines.push(chunk);
            chunk = char;
          } else chunk += char;
        if (chunk) current = chunk;
        continue;
      }
      const candidate = current ? current + " " + word : word;
      if (DYE.textLength(candidate) > width && current) {
        lines.push(current);
        current = word;
      } else current = candidate;
    }
    if (current) lines.push(current);
    return lines.length ? lines : [""];
  };
  if (width <= 0) return text;
  return text
    .split("\n")
    .flatMap((line) => wrapLine(line, width))
    .join("\n");
};
// src/modules/ui/tag.ts
const tag = (text, variant = "info") => {
  const v = DEFAULT_TAG[variant] ?? DEFAULT_TAG.info;
  return DYE.createTag(v.style) + v.icon + " " + text + "<!>";
};
// src/modules/ui/mark.ts
const mark = (() => {
  const fn = (text, color = "brightYellow") => {
    let style = {
      fg: "black",
      bg: color,
      bold: true,
    };
    return DYE.createTag(style) + text + "<!>";
  };
  fn.custom = (text, style = {}) => {
    let obj = {
      fg: "black",
      bg: "brightYellow",
      bold: true,
      ...style,
    };
    return DYE.createTag(obj) + text + "<!>";
  };
  return fn;
})();
// src/modules/ui/badge.ts
const badge = (icon, color = "cyan") => {
  const char = DEFAULT_BADGE[icon] ?? icon;
  const style = {
    fg: color,
    bold: true,
  };
  return DYE.createTag(style) + char + "<!>";
};
// src/modules/ui/list.ts
const build$1 = (items, icons, color, depth) => {
  const lines = [];
  for (const item of items) {
    if (Array.isArray(item)) {
      lines.push(build$1(item, icons, color, depth + 1));
      continue;
    }
    const icon = icons[depth % icons.length] ?? "•";
    const pad = " ".repeat(depth * 2);
    lines.push(`${pad}${badge(icon, color)} ${String(item)}`);
  }
  return lines.join("\n");
};
const list = (items, icon = ["circleFilled", "circle"], color = "cyan") => {
  return build$1(items, Array.isArray(icon) ? icon : [icon], color, 0);
};
// src/modules/ui/table.ts
const table = (() => {
  const applyStyle = (text, style) => {
    if (!style || Object.keys(style).length === 0) return text;
    return DYE.createTag(style) + text + "<!>";
  };
  const getCorners = (c) => ({
    topLeft: c?.topLeft ?? DEFAULT_TABLE.corners.topLeft,
    topRight: c?.topRight ?? DEFAULT_TABLE.corners.topRight,
    bottomLeft: c?.bottomLeft ?? DEFAULT_TABLE.corners.bottomLeft,
    bottomRight: c?.bottomRight ?? DEFAULT_TABLE.corners.bottomRight,
    cross: c?.cross ?? DEFAULT_TABLE.corners.cross,
    teeTop: c?.teeTop ?? DEFAULT_TABLE.corners.teeTop,
    teeBottom: c?.teeBottom ?? DEFAULT_TABLE.corners.teeBottom,
    teeLeft: c?.teeLeft ?? DEFAULT_TABLE.corners.teeLeft,
    teeRight: c?.teeRight ?? DEFAULT_TABLE.corners.teeRight,
  });
  const getStyle = (s) => ({
    areaStyle: s?.areaStyle ?? DEFAULT_TABLE.style.areaStyle,
    headerStyle: s?.headerStyle ?? DEFAULT_TABLE.style.headerStyle,
    itemsStyle: s?.itemsStyle ?? DEFAULT_TABLE.style.itemsStyle,
    startStyle: s?.startStyle ?? DEFAULT_TABLE.style.startStyle,
    endStyle: s?.endStyle ?? DEFAULT_TABLE.style.endStyle,
    footerStyle: s?.footerStyle ?? DEFAULT_TABLE.style.footerStyle,
  });
  const build = (data, opts = {}) => {
    if (data.length === 0) return "";
    const a = {
      border: opts.area?.border ?? DEFAULT_TABLE.border,
      horizontal: opts.area?.horizontal ?? DEFAULT_TABLE.horizontal,
      vertical: opts.area?.vertical ?? DEFAULT_TABLE.vertical,
      padding: opts.area?.padding ?? DEFAULT_TABLE.padding,
    };
    const c = getCorners(opts.area?.corners);
    const s = getStyle(opts.style);
    const cols = Math.max(...data.map((r) => r.length));
    const widths = [];
    for (const row of data)
      for (let i = 0; i < cols; i++) {
        const len = DYE.textLength(String(row[i] ?? ""));
        if (widths[i] === void 0 || len > widths[i]) widths[i] = len;
      }
    const topLine = applyStyle(
      c.topLeft +
        widths
          .map((w) => a.horizontal.repeat(w + a.padding * 2))
          .join(c.teeTop) +
        c.topRight,
      s.areaStyle,
    );
    const midLine = applyStyle(
      c.teeLeft +
        widths
          .map((w) => a.horizontal.repeat(w + a.padding * 2))
          .join(c.cross) +
        c.teeRight,
      s.areaStyle,
    );
    const botLine = applyStyle(
      c.bottomLeft +
        widths
          .map((w) => a.horizontal.repeat(w + a.padding * 2))
          .join(c.teeBottom) +
        c.bottomRight,
      s.areaStyle,
    );
    const v = applyStyle(a.vertical, s.areaStyle);
    const cell = (text, w, style) => {
      const content = String(text);
      const len = DYE.textLength(content);
      const pad = a.padding * 2 + (w - len);
      const left = Math.floor(pad / 2);
      const right = pad - left;
      return " ".repeat(left) + applyStyle(content, style) + " ".repeat(right);
    };
    const lines = [topLine];
    for (let r = 0; r < data.length; r++) {
      const row = data[r];
      const isHeader = r === 0;
      const isFooter = r === data.length - 1 && r !== 0;
      const cells = [];
      for (let col = 0; col < cols; col++) {
        let style;
        if (isHeader) style = s.headerStyle;
        else if (isFooter && s.footerStyle) style = s.footerStyle;
        else style = s.itemsStyle;
        if (col === 0 && s.startStyle)
          style = {
            ...style,
            ...s.startStyle,
          };
        if (col === cols - 1 && s.endStyle)
          style = {
            ...style,
            ...s.endStyle,
          };
        cells.push(cell(String(row[col] ?? ""), widths[col], style));
      }
      lines.push(v + cells.join(v) + v);
      if (isHeader && data.length > 1) lines.push(midLine);
    }
    lines.push(botLine);
    return lines.join("\n");
  };
  const fn = (data) => build(data);
  fn.custom = (data, opts = {}) => build(data, opts);
  return fn;
})();
// src/modules/ui/progress.ts
const applyStyle = (text, style) => {
  if (!style || Object.keys(style).length === 0) return text;
  return DYE.createTag(style) + text + "<!>";
};
const toFrame = (f) => {
  if (!f) return ["", ""];
  return typeof f === "string" ? [f, f] : f;
};
const build = (percent, opts = {}) => {
  const width = opts.width ?? DEFAULT_PROGRESS.width;
  const filledChar = opts.filled ?? DEFAULT_PROGRESS.filled;
  const emptyChar = opts.empty ?? DEFAULT_PROGRESS.empty;
  const filledStyle = opts.filledStyle ?? DEFAULT_PROGRESS.filledStyle;
  const emptyStyle = opts.emptyStyle ?? DEFAULT_PROGRESS.emptyStyle;
  const frameStyle = opts.frameStyle ?? DEFAULT_PROGRESS.frameStyle;
  const showPercent = opts.showPercent ?? DEFAULT_PROGRESS.showPercent;
  const percentPosition =
    opts.percentPosition ?? DEFAULT_PROGRESS.percentPosition;
  const percentStyle = opts.percentStyle ?? DEFAULT_PROGRESS.percentStyle;
  const p = Math.max(0, Math.min(100, percent));
  const filledCount = Math.round((p / 100) * width);
  const emptyCount = width - filledCount;
  const filled = applyStyle(filledChar.repeat(filledCount), filledStyle);
  const empty = applyStyle(emptyChar.repeat(emptyCount), emptyStyle);
  const [fOpen, fClose] = toFrame(opts.frame ?? DEFAULT_PROGRESS.frame);
  const bar =
    applyStyle(fOpen, frameStyle) +
    filled +
    empty +
    applyStyle(fClose, frameStyle);
  if (!showPercent) return bar;
  const [pOpen, pClose] = toFrame(
    opts.percentFrame ?? DEFAULT_PROGRESS.percentFrame,
  );
  const percentText =
    applyStyle(pOpen, percentStyle) +
    applyStyle(`${Math.round(p)}%`, percentStyle) +
    applyStyle(pClose, percentStyle);
  return percentPosition === "start"
    ? percentText + " " + bar
    : bar + " " + percentText;
};
// src/modules/ui/index.ts
const ui = {
  pad,
  center,
  end,
  line,
  checkbox,
  align,
  wrap,
  tag,
  mark,
  badge,
  list,
  table,
  progress: (() => {
    const fn = (percent, width) => build(percent, { width });
    fn.custom = (percent, opts = {}) => build(percent, opts);
    return fn;
  })(),
};
// src/index.ts
const Pie = {
  version: "1.0.0",
  cursor,
  ink,
  ...io,
  os,
  ui,
  win,
};
export { Pie as default };
