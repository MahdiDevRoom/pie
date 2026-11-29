import { ANSI, DYE, type Encoding, READLINE, STDIN, STDOUT } from '@/core';

export interface IOType {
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

export const io: IOType = {
  newline(repeat?: number) {
    if (Number.isInteger(repeat)) STDOUT.write('\n'.repeat(repeat!));
    else STDOUT.write('\n');
  },
  print(...args) {
    STDOUT.write(args.map(String).join(' '));
  },
  println(...args) {
    this.print(...args);
    this.newline();
  },
  echo(...args) {
    STDOUT.write(args.map((a) => DYE.render(String(a))).join(' '));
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
    if (question) this.echo(question);

    const RL = READLINE.createInterface({
      input: STDIN,
      output: STDOUT,
      terminal: false,
    });

    try { return await RL.question('') } finally { RL.close() }
  },
  readchar(question, encode = 'hex') {
    if (question) this.echo(question);

    return new Promise((resolve) => {
      const wasRaw = STDIN.isRaw;
      if (STDIN.isTTY) STDIN.setRawMode(true);
      STDIN.setEncoding(encode);
      STDIN.resume();
      STDIN.once('data', (key) => {
        if (STDIN.isTTY) STDIN.setRawMode(wasRaw ?? false);
        STDIN.pause();
        resolve(String(key));
      });
    });
  },
} 
