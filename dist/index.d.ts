/**
 * @name pie
 * @version 1.0.0
 * @author MahdiDevRoom
 * @license MIT
 * @see https://github.com/MahdiDevRoom/pie
 */

import "dye";
declare const ANSI: {
  up: (n?: number) => string;
  down: (n?: number) => string;
  right: (n?: number) => string;
  left: (n?: number) => string;
  to: (x?: number, y?: number) => string;
  home: string;
  savePos: string;
  restorePos: string;
  hide: string;
  show: string;
  bell: string;
  clear: string;
  clearScreen: string;
  clearLine: string;
  clearToCursor: string;
  clearFromCursor: string;
  clearLineLeft: string;
  clearLineRight: string;
  backspace: string;
  delete: string;
  lineHome: string;
  lineEnd: string;
  disableAltScroll: string;
  alternateScreen: string;
  mainScreen: string;
};
declare const EFFECT: Set<string>;
declare const COLORS: Set<string>;
declare const BG_COLORS: Set<string>;
declare const DEFAULT_CHECKBOX: {
  OFF: {
    text: string;
    style: {
      bold: boolean;
      fg: string;
    };
  };
  ON: {
    text: string;
    style: {
      bold: boolean;
      fg: string;
    };
  };
  VARIANTS: {
    radio: {
      on: string;
      off: string;
    };
    switch: {
      on: string;
      off: string;
    };
  };
};
declare const DEFAULT_TAG: {
  info: {
    icon: string;
    style: {
      fg: string;
      bold: boolean;
    };
  };
  error: {
    icon: string;
    style: {
      fg: string;
      bold: boolean;
    };
  };
  warning: {
    icon: string;
    style: {
      fg: string;
      bold: boolean;
    };
  };
  success: {
    icon: string;
    style: {
      fg: string;
      bold: boolean;
    };
  };
  debug: {
    icon: string;
    style: {
      fg: string;
      bold: boolean;
    };
  };
  tip: {
    icon: string;
    style: {
      fg: string;
      bold: boolean;
    };
  };
  text: {
    icon: string;
    style: {
      fg: string;
      bold: boolean;
    };
  };
};
declare const DEFAULT_BADGE: {
  check: string;
  uncheck: string;
  success: string;
  error: string;
  warning: string;
  info: string;
  question: string;
  dot: string;
  at: string;
  hash: string;
  dollar: string;
  percent: string;
  amp: string;
  star: string;
  plus: string;
  minus: string;
  greater: string;
  less: string;
  slash: string;
  pipe: string;
  tilde: string;
  caret: string;
  equals: string;
  backslash: string;
  circle: string;
  square: string;
  diamond: string;
  heart: string;
  triangle: string;
  circleFilled: string;
  squareFilled: string;
  diamondFilled: string;
  heartFilled: string;
  triangleFilled: string;
};
declare const DEFAULT_TABLE: {
  border: string;
  horizontal: string;
  vertical: string;
  corners: {
    topLeft: string;
    topRight: string;
    bottomLeft: string;
    bottomRight: string;
    cross: string;
    teeTop: string;
    teeBottom: string;
    teeLeft: string;
    teeRight: string;
  };
  padding: number;
  style: {
    areaStyle: {
      fg: string;
    };
    headerStyle: {
      bold: boolean;
      fg: string;
    };
    itemsStyle: {};
    startStyle: {};
    endStyle: {};
    footerStyle: {};
  };
};
declare const DEFAULT_PROGRESS: {
  width: number;
  filled: string;
  empty: string;
  filledStyle: {
    fg: string;
  };
  emptyStyle: {
    fg: string;
  };
  frame: [string, string];
  frameStyle: {
    fg: string;
  };
  showPercent: boolean;
  percentPosition: string;
  percentFrame: [string, string];
  percentStyle: {
    fg: string;
    bold: boolean;
  };
};
type Effect =
  | "bold"
  | "dim"
  | "italic"
  | "underline"
  | "blink"
  | "inverse"
  | "hidden"
  | "strikethrough";
type Colors =
  | "black"
  | "brightBlack"
  | "red"
  | "brightRed"
  | "green"
  | "brightGreen"
  | "yellow"
  | "brightYellow"
  | "blue"
  | "brightBlue"
  | "magenta"
  | "brightMagenta"
  | "cyan"
  | "brightCyan"
  | "white"
  | "brightWhite";
type BgColors =
  | "bgBlack"
  | "bgBrightBlack"
  | "bgRed"
  | "bgBrightRed"
  | "bgGreen"
  | "bgBrightGreen"
  | "bgYellow"
  | "bgBrightYellow"
  | "bgBlue"
  | "bgBrightBlue"
  | "bgMagenta"
  | "bgBrightMagenta"
  | "bgCyan"
  | "bgBrightCyan"
  | "bgWhite"
  | "bgBrightWhite";
type RgbColors = `rgb(${number} ${number} ${number})`;
type CodeColors = `code(${number})`;
type ColorValue = Colors | RgbColors | CodeColors;
type Style = {
  fg?: ColorValue;
  bg?: ColorValue;
  bold?: boolean;
  dim?: boolean;
  italic?: boolean;
  underline?: boolean;
  blink?: boolean;
  inverse?: boolean;
  hidden?: boolean;
  strikethrough?: boolean;
};
interface StyledBlock {
  text: string;
  style: Style;
}
type Encoding =
  | "utf8"
  | "utf-8"
  | "ascii"
  | "latin1"
  | "binary"
  | "base64"
  | "base64url"
  | "hex"
  | "ucs2"
  | "ucs-2"
  | "utf16le"
  | "utf-16le";
type AlignType = "left" | "center" | "right";
type UIAlignType = (text: string, align?: AlignType, width?: number) => string;
type UICenterType = (text: string, width?: number) => string;
interface CheckboxOptions {
  on?: string;
  off?: string;
  styleOn?: Style;
  styleOff?: Style;
}
type CheckboxVariant = "radio" | "switch";
interface UICheckboxType {
  (status?: boolean): string;
  custom(status: boolean, opts?: CheckboxOptions): string;
  variant(name: CheckboxVariant, status?: boolean): string;
}
type UIEndType = (text: string, width?: number) => string;
type UILineType = (char?: string, width?: number) => string;
interface UIMarkType {
  (text: string, color?: Colors): string;
  custom(text: string, style?: Style): string;
}
interface UIPadType {
  (text: string, pad: number): string;
  start(text: string, pad: number): string;
  end(text: string, pad: number): string;
}
type UITagType = (
  text: string,
  variant?: "info" | "error" | "warning" | "success" | "debug" | "tip" | "text",
) => string;
type UIWrapType = (text: string, width: number) => string;
type BadgeIcon =
  | "check"
  | "uncheck"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "question"
  | "dot"
  | "at"
  | "hash"
  | "dollar"
  | "percent"
  | "amp"
  | "star"
  | "plus"
  | "minus"
  | "greater"
  | "less"
  | "slash"
  | "pipe"
  | "tilde"
  | "caret"
  | "equals"
  | "backslash"
  | "circle"
  | "square"
  | "diamond"
  | "heart"
  | "triangle"
  | "circleFilled"
  | "squareFilled"
  | "diamondFilled"
  | "heartFilled"
  | "triangleFilled";
type UIBadgeType = (icon: BadgeIcon, color: Colors) => string;
type ListItem = string | number | boolean | ListItem[];
type UIListType = (
  items: ListItem[],
  icon?: BadgeIcon | BadgeIcon[],
  color?: Colors,
) => string;
type TableCell = string | number | boolean;
interface TableCorners {
  topLeft?: string;
  topRight?: string;
  bottomLeft?: string;
  bottomRight?: string;
  cross?: string;
  teeTop?: string;
  teeBottom?: string;
  teeLeft?: string;
  teeRight?: string;
}
interface TableArea {
  border?: string;
  horizontal?: string;
  vertical?: string;
  corners?: TableCorners;
  padding?: number;
}
interface TableStyle {
  areaStyle?: Style;
  headerStyle?: Style;
  itemsStyle?: Style;
  startStyle?: Style;
  endStyle?: Style;
  footerStyle?: Style;
}
interface TableOptions {
  area?: TableArea;
  style?: TableStyle;
}
interface UITableType {
  (data: TableCell[][]): string;
  custom(data: TableCell[][], opts?: TableOptions): string;
}
type ProgressFrame = [string, string] | string;
type PercentPosition = "start" | "end";
interface ProgressOptions {
  width?: number;
  filled?: string;
  empty?: string;
  filledStyle?: Style;
  emptyStyle?: Style;
  frame?: ProgressFrame;
  frameStyle?: Style;
  showPercent?: boolean;
  percentPosition?: PercentPosition;
  percentFrame?: ProgressFrame;
  percentStyle?: Style;
}
interface UIProgressType {
  (percent: number, width?: number): string;
  custom(percent: number, opts?: ProgressOptions): string;
}
interface UIType {
  pad: UIPadType;
  center: UICenterType;
  end: UIEndType;
  line: UILineType;
  checkbox: UICheckboxType;
  align: UIAlignType;
  wrap: UIWrapType;
  tag: UITagType;
  mark: UIMarkType;
  badge: UIBadgeType;
  list: UIListType;
  table: UITableType;
  progress: UIProgressType;
}
declare const Stretch: (unit: string, width: number) => string[];
interface IOType {
  newline(repead?: number): void;
  print(...args: unknown[]): void;
  println(...args: unknown[]): void;
  echo(...args: unknown[]): void;
  echoln(...args: unknown[]): void;
  clear(): void;
  clearScreen(): void;
  clearLine(): void;
  clearToCursor(): void;
  clearFromCursor(): void;
  clearLineLeft(): void;
  clearLineRight(): void;
  bell(): void;
  hide(): void;
  show(): void;
  backspace(): void;
  delete(): void;
  alternateScreen(): void;
  mainScreen(): void;
  disableAltScroll(): void;
  readline(question?: string): Promise<string>;
  readchar(question?: string, encode?: Encoding): Promise<string>;
}
declare const io: IOType;
interface CursorType {
  home: () => void;
  save: () => void;
  restore: () => void;
  lineHome: () => void;
  lineEnd: () => void;
  up: (n?: number) => void;
  down: (n?: number) => void;
  right: (n?: number) => void;
  left: (n?: number) => void;
  to: (x?: number, y?: number) => void;
}
declare const cursor: CursorType;
interface OSType {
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
declare const os: OSType;
interface WinEventMap {
  resize: CustomEvent<[width: number, height: number]>;
  exit: CustomEvent<[code: number]>;
  sigint: Event;
}
type WinEventName = keyof WinEventMap;
type WinEvent<K extends WinEventName> = WinEventMap[K];
type WinListener<K extends WinEventName> = (e: WinEvent<K>) => void;
interface WinType {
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
declare const win: WinType;
interface InkType {
  bold: InkType;
  dim: InkType;
  italic: InkType;
  underline: InkType;
  blink: InkType;
  inverse: InkType;
  hidden: InkType;
  strikethrough: InkType;
  black: InkType;
  brightBlack: InkType;
  red: InkType;
  brightRed: InkType;
  green: InkType;
  brightGreen: InkType;
  yellow: InkType;
  brightYellow: InkType;
  blue: InkType;
  brightBlue: InkType;
  magenta: InkType;
  brightMagenta: InkType;
  cyan: InkType;
  brightCyan: InkType;
  white: InkType;
  brightWhite: InkType;
  bgBlack: InkType;
  bgBrightBlack: InkType;
  bgRed: InkType;
  bgBrightRed: InkType;
  bgGreen: InkType;
  bgBrightGreen: InkType;
  bgYellow: InkType;
  bgBrightYellow: InkType;
  bgBlue: InkType;
  bgBrightBlue: InkType;
  bgMagenta: InkType;
  bgBrightMagenta: InkType;
  bgCyan: InkType;
  bgBrightCyan: InkType;
  bgWhite: InkType;
  bgBrightWhite: InkType;
  rgb(r: number, g: number, b: number): InkType;
  bgRgb(r: number, g: number, b: number): InkType;
  code(c: number): InkType;
  bgCode(c: number): InkType;
  reset: InkType;
  render: InkType;
  (text?: string | null, reset?: boolean): string;
}
declare const ink: InkType;
declare const ui: UIType;
declare const Pie: {
  newline(repead?: number): void;
  print(...args: unknown[]): void;
  println(...args: unknown[]): void;
  echo(...args: unknown[]): void;
  echoln(...args: unknown[]): void;
  clear(): void;
  clearScreen(): void;
  clearLine(): void;
  clearToCursor(): void;
  clearFromCursor(): void;
  clearLineLeft(): void;
  clearLineRight(): void;
  bell(): void;
  hide(): void;
  show(): void;
  backspace(): void;
  delete(): void;
  alternateScreen(): void;
  mainScreen(): void;
  disableAltScroll(): void;
  readline(question?: string): Promise<string>;
  readchar(question?: string, encode?: Encoding): Promise<string>;
  version: string;
  cursor: CursorType;
  ink: InkType;
  os: OSType;
  ui: UIType;
  win: WinType;
};
export { Pie as default };
