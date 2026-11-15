import { win } from '@/modules/win';
import { Stretch, type UILineType } from '@/core';

export const line: UILineType = (char = '-', width) => {
  const w = width ?? win.width();
  return Stretch(char, w).join('');
};