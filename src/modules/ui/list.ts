import { badge } from '@/modules/ui/badge';
import type { BadgeIcon, Colors, ListItem, UIListType } from '@/core';

const build = (
  items: ListItem[],
  icons: BadgeIcon[],
  color: Colors,
  depth: number
): string => {
  const lines: string[] = [];

  for (const item of items) {
    if (Array.isArray(item)) {
      lines.push(build(item, icons, color, depth + 1));
      continue;
    }

    const icon = icons[depth % icons.length] ?? '•';
    const pad = ' '.repeat(depth * 2);
    lines.push(`${pad}${badge(icon, color)} ${String(item)}`);
  }

  return lines.join('\n');
};

export const list: UIListType = (items, icon = ['circleFilled', 'circle'], color = 'cyan') => {
  const icons = Array.isArray(icon) ? icon : [icon];
  return build(items, icons, color, 0);
};