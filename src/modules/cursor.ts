import { ANSI } from '@/core';
import { io } from '@/modules';

export interface CursorType {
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

export const cursor: CursorType = {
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
}