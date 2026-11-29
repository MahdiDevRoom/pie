export const ANSI = {
  up: (n: number = 1) => `\x1b[${n}A`,
  down: (n: number = 1) => `\x1b[${n}B`,
  right: (n: number = 1) => `\x1b[${n}C`,
  left: (n: number = 1) => `\x1b[${n}D`,
  to: (x?: number, y?: number) => {
    if (x === undefined && y === undefined) return '\x1b[H';
    if (y === undefined) return `\x1b[${x}G`;
    if (x === undefined) return `\x1b[${y}d`;
    return `\x1b[${y};${x}H`;
  },
  home: '\x1b[H',
  savePos: '\x1b[s',
  restorePos: '\x1b[u',
  hide: '\x1b[?25l',
  show: '\x1b[?25h',
  bell: '\x07',
  clear: '\x1Bc',
  clearScreen: '\x1b[2J',
  clearLine: '\x1b[2K',
  clearToCursor: '\x1b[1J',
  clearFromCursor: '\x1b[J',
  clearLineLeft: '\x1b[1K',
  clearLineRight: '\x1b[0K',
  backspace: '\x1b[D\x1b[P',
  delete: '\x1b[P',
  lineHome: '\r',
  lineEnd: '\x1b[999G',
  disableAltScroll: '\x1b[?1007l',
  alternateScreen: '\x1b[?1049h',
  mainScreen: '\x1b[?1049l',
}


export const EFFECT = new Set<string>([
  'bold', 'dim', 'italic', 'underline',
  'blink', 'inverse', 'hidden', 'strikethrough',
]);

export const COLORS = new Set<string>([
  'black', 'brightBlack',
  'red', 'brightRed',
  'green', 'brightGreen',
  'yellow', 'brightYellow',
  'blue', 'brightBlue',
  'magenta', 'brightMagenta',
  'cyan', 'brightCyan',
  'white', 'brightWhite',
]);

export const BG_COLORS = new Set<string>([
  'bgBlack', 'bgBrightBlack',
  'bgRed', 'bgBrightRed',
  'bgGreen', 'bgBrightGreen',
  'bgYellow', 'bgBrightYellow',
  'bgBlue', 'bgBrightBlue',
  'bgMagenta', 'bgBrightMagenta',
  'bgCyan', 'bgBrightCyan',
  'bgWhite', 'bgBrightWhite',
]);

export const DEFAULT_CHECKBOX = {
  OFF: { text: '[ ]', style: { bold: true, fg: 'brightBlack' } },
  ON: { text: '[✓]', style: { bold: true, fg: 'brightGreen' } },
  VARIANTS: {
    radio: {
      on: '(*)',
      off: '( )',
    },
    switch: {
      on: '[ =]',
      off: '[= ]',
    },
  }
};

export const DEFAULT_TAG = {
  info: { icon: '(i)', style: { fg: 'brightBlue', bold: true } },
  error: { icon: '(x)', style: { fg: 'brightRed', bold: true } },
  warning: { icon: '(!)', style: { fg: 'brightYellow', bold: true } },
  success: { icon: '(✓)', style: { fg: 'brightGreen', bold: true } },
  debug: { icon: '(◆)', style: { fg: 'brightMagenta', bold: true } },
  tip: { icon: '(*)', style: { fg: 'brightCyan', bold: true } },
  text: { icon: '(/)', style: { fg: 'brightBlack', bold: true } },
};

export const DEFAULT_BADGE = {
  check: '✓',
  uncheck: 'x',
  success: '✓',
  error: '✗',
  warning: '!',
  info: 'i',
  question: '?',
  dot: '●',
  at: '@',
  hash: '#',
  dollar: '$',
  percent: '%',
  amp: '&',
  star: '*',
  plus: '+',
  minus: '-',
  greater: '>',
  less: '<',
  slash: '/',
  pipe: '|',
  tilde: '~',
  caret: '^',
  equals: '=',
  backslash: '\\',
  circle: '○',
  square: '□',
  diamond: '◇',
  heart: '♡',
  triangle: '△',
  circleFilled: '●',
  squareFilled: '■',
  diamondFilled: '◆',
  heartFilled: '♥',
  triangleFilled: '▲',
};

export const DEFAULT_TABLE = {
  border: '+',
  horizontal: '-',
  vertical: '|',
  corners: {
    topLeft: '+', topRight: '+', bottomLeft: '+', bottomRight: '+',
    cross: '+', teeTop: '+', teeBottom: '+', teeLeft: '+', teeRight: '+',
  },
  padding: 1,
  style: {
    areaStyle: { fg: 'brightBlack' },
    headerStyle: { bold: true, fg: 'green' },
    itemsStyle: {},
    startStyle: {},
    endStyle: {},
    footerStyle: {},
  },
};

export const DEFAULT_PROGRESS = {
  width: 20,
  filled: ')',
  empty: '-',
  filledStyle: { fg: 'brightGreen' },
  emptyStyle: { fg: 'brightBlack' },
  frame: ['(', ')'] as [string, string],
  frameStyle: {fg: 'brightBlack'},
  showPercent: false,
  percentPosition: 'end',
  percentFrame: [' ', ''] as [string, string],
  percentStyle: { fg: 'white', bold: true },
};
