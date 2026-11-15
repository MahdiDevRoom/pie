import { type UIPadType } from '@/core';

export const pad: UIPadType = (() => {
  const spaces = (n: number): string => (n > 0 ? ' '.repeat(n) : '');

  const fn = ((text: string, n: number): string => {
    const p = spaces(n);
    return p + text + p;
  }) as UIPadType;

  fn.start = (text: string, n: number): string => {
    return spaces(n) + text;
  };

  fn.end = (text: string, n: number): string => {
    return text + spaces(n);
  };

  return fn;
})();