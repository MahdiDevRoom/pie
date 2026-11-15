import { DYE, type UIAlignType } from '@/core';
import { win } from '@/modules';

export const align: UIAlignType = (text, align = 'left', width) => {
  const w = width ?? win.width();
  return text.split('\n').map((line) => {
    const len = DYE.textLength(line);
    if (len >= w) return line;
    const total = w - len;

    if (align === 'left') return line + ' '.repeat(total);
    if (align === 'right') return ' '.repeat(total) + line;

    const left = Math.floor(total / 2);
    return ' '.repeat(left) + line + ' '.repeat(total - left);
  }).join('\n');
};