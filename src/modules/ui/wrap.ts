import { DYE, type UIWrapType } from '@/core';

export const wrap: UIWrapType = (text, width) => {
  const wrapLine = (line: string, width: number): string[] => {
    const words = line.split(' ');
    const lines: string[] = [];
    let current = '';

    for (const word of words) {
      if (DYE.textLength(word) > width) {
        if (current) {
          lines.push(current);
          current = '';
        }

        let chunk = '';
        for (const char of word) {
          if (DYE.textLength(chunk + char) > width) {
            lines.push(chunk);
            chunk = char;
          } else {
            chunk += char;
          }
        }
        if (chunk) current = chunk;
        continue;
      }

      const candidate = current ? current + ' ' + word : word;
      if (DYE.textLength(candidate) > width && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }

    if (current) lines.push(current);
    return lines.length ? lines : [''];
  };

  if (width <= 0) return text;
  return text
    .split('\n')
    .flatMap((line) => wrapLine(line, width))
    .join('\n');
};