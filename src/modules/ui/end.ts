import { type UIEndType } from '@/core';
import { ui } from '@/modules';

export const end: UIEndType = (text, width) => ui.align(text, 'right', width);