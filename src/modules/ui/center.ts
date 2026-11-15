import { type UICenterType } from '@/core';
import { ui } from '@/modules';

export const center: UICenterType = (text, width) => ui.align(text, 'center', width);