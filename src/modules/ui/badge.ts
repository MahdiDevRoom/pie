import { DEFAULT_BADGE, DYE, type UIBadgeType } from '@/core';

export const badge: UIBadgeType = (icon, color = 'cyan') => {
  const char = DEFAULT_BADGE[icon] ?? icon;
  const style = { fg: color, bold: true };
  return DYE.createTag(style) + char + '<!>';
};