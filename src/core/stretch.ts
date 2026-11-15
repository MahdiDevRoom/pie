import { DYE } from '@/core';

export const Stretch = (unit: string, width: number): string[] => {
  if (width <= 0) return [];

  if (unit.length === 0 || DYE.textLength(unit) === 0) {
    return Array.from({ length: width }, () => ' ');
  }

  const unitLen = DYE.textLength(unit);
  const times = Math.ceil(width / unitLen);
  const repeated = unit.repeat(times);

  const blocks = DYE.parseAst(DYE.parseMarkup(repeated));
  const result: string[] = [];
  let remaining = width;

  for (const block of blocks) {
    if (remaining <= 0) break;

    const style = block.style ?? {};
    const hasStyle = Object.keys(style).length > 0;
    const tag = hasStyle ? DYE.createTag(style) : '';

    for (let i = 0; i < block.text.length && remaining > 0; i++) {
      const char = block.text[i];
      result.push(tag ? `${tag}${char}<!>` : char);
      remaining--;
    }
  }

  return result;
};