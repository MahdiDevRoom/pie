import { DYE, 
  DEFAULT_PROGRESS,
  type Style, 
  type ProgressOptions,
  type ProgressFrame, 
  type UIProgressType,
} from '@/core';

const applyStyle = (text: string, style?: Style): string => {
  if (!style || Object.keys(style).length === 0) return text;
  return DYE.createTag(style) + text + '<!>';
};

const toFrame = (f?: ProgressFrame): [string, string] => {
  if (!f) return ['', ''];
  return typeof f === 'string' ? [f, f] : f;
};

const build = (percent: number, opts: ProgressOptions = {}): string => {
  const width = opts.width ?? DEFAULT_PROGRESS.width;
  const filledChar = opts.filled ?? DEFAULT_PROGRESS.filled;
  const emptyChar = opts.empty ?? DEFAULT_PROGRESS.empty;
  const filledStyle = opts.filledStyle ?? (DEFAULT_PROGRESS.filledStyle as Style);
  const emptyStyle = opts.emptyStyle ?? (DEFAULT_PROGRESS.emptyStyle as Style);
  const frameStyle = opts.frameStyle ?? (DEFAULT_PROGRESS.frameStyle as Style);
  const showPercent = opts.showPercent ?? DEFAULT_PROGRESS.showPercent;
  const percentPosition = opts.percentPosition ?? DEFAULT_PROGRESS.percentPosition;
  const percentStyle = opts.percentStyle ?? (DEFAULT_PROGRESS.percentStyle as Style);

  const p = Math.max(0, Math.min(100, percent));
  const filledCount = Math.round((p / 100) * width);
  const emptyCount = width - filledCount;

  const filled = applyStyle(filledChar.repeat(filledCount), filledStyle);
  const empty = applyStyle(emptyChar.repeat(emptyCount), emptyStyle);

  const [fOpen, fClose] = toFrame(opts.frame ?? DEFAULT_PROGRESS.frame);
  const bar = applyStyle(fOpen, frameStyle) + filled + empty + applyStyle(fClose, frameStyle);

  if (!showPercent) return bar;

  const [pOpen, pClose] = toFrame(opts.percentFrame ?? DEFAULT_PROGRESS.percentFrame);
  const percentText =
    applyStyle(pOpen, percentStyle) +
    applyStyle(`${Math.round(p)}%`, percentStyle) +
    applyStyle(pClose, percentStyle);

  return percentPosition === 'start'
    ? percentText + ' ' + bar
    : bar + ' ' + percentText;
};

export const progress: UIProgressType = (() => {
  const fn = ((percent: number, width?: number): string =>
    build(percent, { width })
  ) as UIProgressType;

  fn.custom = (percent: number, opts: ProgressOptions = {}): string =>
    build(percent, opts);

  return fn;
})();