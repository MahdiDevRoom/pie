import { DYE, type UIMarkType } from '@/core';

export const mark: UIMarkType = (() => {
  const fn = ((text, color = 'brightYellow') => {
    let style = { fg: 'black', bg: color, bold: true };
    return DYE.createTag(style) + text + '<!>';
  }) as UIMarkType;

  fn.custom = (text, style = {}) => {
    let obj = { fg: 'black', bg: 'brightYellow', bold: true, ...style };
    return DYE.createTag(obj) + text + '<!>';
  };

  return fn;
})();