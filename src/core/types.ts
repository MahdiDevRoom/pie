export type Effect =
  | 'bold'
  | 'dim'
  | 'italic'
  | 'underline'
  | 'blink'
  | 'inverse'
  | 'hidden'
  | 'strikethrough';

export type Colors = 
  | 'black'
  | 'brightBlack'
  | 'red'
  | 'brightRed'
  | 'green'
  | 'brightGreen'
  | 'yellow'
  | 'brightYellow'
  | 'blue'
  | 'brightBlue'
  | 'magenta'
  | 'brightMagenta'
  | 'cyan'
  | 'brightCyan'
  | 'white'
  | 'brightWhite';

export type BgColors = 

  | 'bgBlack'
  | 'bgBrightBlack'
  | 'bgRed'
  | 'bgBrightRed'
  | 'bgGreen'
  | 'bgBrightGreen'
  | 'bgYellow'
  | 'bgBrightYellow'
  | 'bgBlue'
  | 'bgBrightBlue'
  | 'bgMagenta'
  | 'bgBrightMagenta'
  | 'bgCyan'
  | 'bgBrightCyan'
  | 'bgWhite'
  | 'bgBrightWhite';

export type RgbColors = `rgb(${number} ${number} ${number})`;
export type CodeColors = `code(${number})`;
export type ColorValue = Colors | RgbColors | CodeColors;

export type Style = {
  fg?: ColorValue;
  bg?: ColorValue;
  bold?: boolean;
  dim?: boolean;
  italic?: boolean;
  underline?: boolean;
  blink?: boolean;
  inverse?: boolean;
  hidden?: boolean;
  strikethrough?: boolean;
}

export interface StyledBlock {
  text: string;
  style: Style;
}

export type Encoding = 
  | 'utf8'
  | 'utf-8'
  | 'ascii'
  | 'latin1'
  | 'binary'
  | 'base64'
  | 'base64url'
  | 'hex'
  | 'ucs2'
  | 'ucs-2'
  | 'utf16le'
  | 'utf-16le';

// UI Modules
export type AlignType = 'left' | 'center' | 'right';
export type UIAlignType = (text: string, align?: AlignType, width?: number) => string;
export type UICenterType = (text: string, width?: number) => string;
export interface CheckboxOptions {
  on?: string;
  off?: string;
  styleOn?: Style;
  styleOff?: Style;
}
export type CheckboxVariant = 'radio' | 'switch';
export interface UICheckboxType {
  (status?: boolean): string;
  custom(status: boolean, opts?: CheckboxOptions): string;
  variant(name: CheckboxVariant, status?: boolean): string;
}
export type UIEndType = (text: string, width?: number) => string;
export type UILineType = (char?: string, width?: number) => string;
export interface UIMarkType {
  (text: string, color?: Colors): string;
  custom(text: string, style?: Style): string;
}
export interface UIPadType {
  (text: string, pad: number): string;
  start(text: string, pad: number): string;
  end(text: string, pad: number): string;
}
export type UITagType = (text: string, variant?: 
  | 'info'
  | 'error'
  | 'warning'
  | 'success'
  | 'debug'
  | 'tip'
  | 'text'
) => string;
export type UIWrapType = (text: string, width: number) => string;
export type BadgeIcon = 
  | 'check'
  | 'uncheck'
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'question'
  | 'dot'
  | 'at'
  | 'hash'
  | 'dollar'
  | 'percent'
  | 'amp'
  | 'star'
  | 'plus'
  | 'minus'
  | 'greater'
  | 'less'
  | 'slash'
  | 'pipe'
  | 'tilde'
  | 'caret'
  | 'equals'
  | 'backslash'
  | 'circle'
  | 'square'
  | 'diamond'
  | 'heart'
  | 'triangle'
  | 'circleFilled'
  | 'squareFilled'
  | 'diamondFilled'
  | 'heartFilled'
  | 'triangleFilled';
export type UIBadgeType = (icon: BadgeIcon, color: Colors)=> string;
export type ListItem = string | number | boolean | ListItem[];
export type UIListType = (items: ListItem[], icon?: BadgeIcon | BadgeIcon[], color?: Colors)=> string;
export type TableCell = string | number | boolean;
export interface TableCorners {
  topLeft?: string;
  topRight?: string;
  bottomLeft?: string;
  bottomRight?: string;
  cross?: string;
  teeTop?: string;
  teeBottom?: string;
  teeLeft?: string;
  teeRight?: string;
}
export interface TableArea {
  border?: string;
  horizontal?: string;
  vertical?: string;
  corners?: TableCorners;
  padding?: number;
}
export interface TableStyle {
  areaStyle?: Style;
  headerStyle?: Style;
  itemsStyle?: Style;
  startStyle?: Style;
  endStyle?: Style;
  footerStyle?: Style;
}
export interface TableOptions {
  area?: TableArea;
  style?: TableStyle;
}
export interface UITableType {
  (data: TableCell[][]): string;
  custom(data: TableCell[][], opts?: TableOptions): string;
}
export type ProgressFrame = [string, string] | string;
export type PercentPosition = 'start' | 'end';
export interface ProgressOptions {
  width?: number;
  filled?: string;
  empty?: string;
  filledStyle?: Style;
  emptyStyle?: Style;
  frame?: ProgressFrame;
  frameStyle?: Style;
  showPercent?: boolean;
  percentPosition?: PercentPosition;
  percentFrame?: ProgressFrame;
  percentStyle?: Style;
}
export interface UIProgressType {
  (percent: number, width?: number): string;
  custom(percent: number, opts?: ProgressOptions): string;
}

// UI
export interface UIType {
  pad: UIPadType;
  center: UICenterType;
  end: UIEndType;
  line: UILineType;
  checkbox: UICheckboxType;
  align: UIAlignType;
  wrap: UIWrapType;
  tag: UITagType;
  mark: UIMarkType;
  badge: UIBadgeType;
  list: UIListType;
  table: UITableType;
  progress: UIProgressType;
}