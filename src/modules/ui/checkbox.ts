import { 
  DEFAULT_CHECKBOX, 
  DYE, 
  type CheckboxOptions, 
  type CheckboxVariant, 
  type UICheckboxType 
} from '@/core';

export const checkbox: UICheckboxType = (() => {
  const { ON, OFF, VARIANTS } = DEFAULT_CHECKBOX;

  const fn = ((status = false): string => {
    const item = status ? ON : OFF;
    return DYE.createTag(item.style) + item.text + '<!>';
  }) as UICheckboxType;

  fn.custom = (status: boolean, opts: CheckboxOptions = {}) => {
    const {
      on = ON.text,
      off = OFF.text,
      styleOn = ON.style,
      styleOff = OFF.style,
    } = opts;

    return status
      ? DYE.createTag(styleOn) + on + '<!>'
      : DYE.createTag(styleOff) + off + '<!>';
  };

  fn.variant = (variant: CheckboxVariant, status = false) => {
    return fn.custom(status, VARIANTS[variant]);
  };

  return fn;
})();