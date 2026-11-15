import { BG_COLORS, COLORS, DYE, EFFECT } from '@/core';
import type { Style, ColorValue } from '@/core';

export interface InkType {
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

export const ink: InkType = (() => {
  let current: Style = {};
  let isRender = false;

  const build = (text: string, reset: boolean): string => {
    const hasStyle = Object.keys(current).length > 0;
    const tag = hasStyle ? DYE.createTag(current) : '';
    const body = text;
    const close = reset ? '<!>' : '';

    current = {};
    return tag ? `${tag}${body}${close}` : `${body}${close}`;
  };

  const apply = (text?: string | null, reset = true): string => {
    const body = text ?? '';

    if (isRender) {
      isRender = false;
      const markup = build(body, true);
      return DYE.render(markup);
    }

    return build(body, reset);
  };

  const handler: ProxyHandler<InkType> = {
    get(_, prop) {
      if (typeof prop !== 'string') return undefined;

      if (prop === 'render') {
        isRender = true;
        return createProxy();
      }

      if (prop === 'reset') {
        current = { reset: true } as Style;
        return createProxy();
      }

      if (EFFECT.has(prop)) {
        current[prop as keyof Style] = true as never;
        return createProxy();
      }

      if (COLORS.has(prop)) {
        current.fg = prop as ColorValue;
        return createProxy();
      }

      if (BG_COLORS.has(prop)) {
        const name = prop.slice(2);
        current.bg = (name.charAt(0).toLowerCase() + name.slice(1)) as ColorValue;
        return createProxy();
      }

      if (prop === 'rgb') {
        return (r: number, g: number, b: number) => {
          current.fg = `rgb(${r} ${g} ${b})`;
          return createProxy();
        };
      }

      if (prop === 'bgRgb') {
        return (r: number, g: number, b: number) => {
          current.bg = `rgb(${r} ${g} ${b})`;
          return createProxy();
        };
      }

      if (prop === 'code') {
        return (c: number) => {
          current.fg = `code(${c})`;
          return createProxy();
        };
      }

      if (prop === 'bgCode') {
        return (c: number) => {
          current.bg = `code(${c})`;
          return createProxy();
        };
      }

      return;
    },
  };

  const createProxy = (): InkType => new Proxy(apply, handler) as unknown as InkType;
  return createProxy();
})();
