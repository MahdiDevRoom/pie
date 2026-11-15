import { DEFAULT_TAG, DYE, type UITagType } from '@/core';

export const tag: UITagType = (text, variant = 'info') => {
  const v = DEFAULT_TAG[variant] ?? DEFAULT_TAG.info;
  return DYE.createTag(v.style) + v.icon + ' ' + text + '<!>';
};