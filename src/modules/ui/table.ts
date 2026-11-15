import {
  DYE,
  DEFAULT_TABLE,
  type Style,
  type TableCell,
  type TableCorners,
  type TableOptions,
  type TableArea,
  type TableStyle,
  type UITableType,
} from '@/core';

export const table: UITableType = (() => {
  const applyStyle = (text: string, style?: Style): string => {
    if (!style || Object.keys(style).length === 0) return text;
    return DYE.createTag(style) + text + '<!>';
  };

  const getCorners = (c?: TableCorners): Required<TableCorners> => ({
    topLeft: c?.topLeft ?? DEFAULT_TABLE.corners.topLeft,
    topRight: c?.topRight ?? DEFAULT_TABLE.corners.topRight,
    bottomLeft: c?.bottomLeft ?? DEFAULT_TABLE.corners.bottomLeft,
    bottomRight: c?.bottomRight ?? DEFAULT_TABLE.corners.bottomRight,
    cross: c?.cross ?? DEFAULT_TABLE.corners.cross,
    teeTop: c?.teeTop ?? DEFAULT_TABLE.corners.teeTop,
    teeBottom: c?.teeBottom ?? DEFAULT_TABLE.corners.teeBottom,
    teeLeft: c?.teeLeft ?? DEFAULT_TABLE.corners.teeLeft,
    teeRight: c?.teeRight ?? DEFAULT_TABLE.corners.teeRight,
  });

  const getStyle = (s?: TableStyle): Required<TableStyle> => ({
    areaStyle: s?.areaStyle ?? (DEFAULT_TABLE.style.areaStyle as Style),
    headerStyle: s?.headerStyle ?? (DEFAULT_TABLE.style.headerStyle as Style),
    itemsStyle: s?.itemsStyle ?? (DEFAULT_TABLE.style.itemsStyle as Style),
    startStyle: s?.startStyle ?? (DEFAULT_TABLE.style.startStyle as Style),
    endStyle: s?.endStyle ?? (DEFAULT_TABLE.style.endStyle as Style),
    footerStyle: s?.footerStyle ?? (DEFAULT_TABLE.style.footerStyle as Style),
  });

  const build = (data: TableCell[][], opts: TableOptions = {}): string => {
    if (data.length === 0) return '';

    const a = {
      border: opts.area?.border ?? DEFAULT_TABLE.border,
      horizontal: opts.area?.horizontal ?? DEFAULT_TABLE.horizontal,
      vertical: opts.area?.vertical ?? DEFAULT_TABLE.vertical,
      padding: opts.area?.padding ?? DEFAULT_TABLE.padding,
    };
    const c = getCorners(opts.area?.corners);
    const s = getStyle(opts.style);
    const cols = Math.max(...data.map((r) => r.length));

    const widths: number[] = [];
    for (const row of data) {
      for (let i = 0; i < cols; i++) {
        const len = DYE.textLength(String(row[i] ?? ''));
        if (widths[i] === undefined || len > widths[i]) widths[i] = len;
      }
    }

    const topLine = applyStyle(
      c.topLeft + widths.map((w) => a.horizontal.repeat(w + a.padding * 2)).join(c.teeTop) + c.topRight,
      s.areaStyle
    );

    const midLine = applyStyle(
      c.teeLeft + widths.map((w) => a.horizontal.repeat(w + a.padding * 2)).join(c.cross) + c.teeRight,
      s.areaStyle
    );

    const botLine = applyStyle(
      c.bottomLeft + widths.map((w) => a.horizontal.repeat(w + a.padding * 2)).join(c.teeBottom) + c.bottomRight,
      s.areaStyle
    );

    const v = applyStyle(a.vertical, s.areaStyle);

    const cell = (text: string, w: number, style?: Style): string => {
      const content = String(text);
      const len = DYE.textLength(content);
      const pad = a.padding * 2 + (w - len);
      const left = Math.floor(pad / 2);
      const right = pad - left;
      return ' '.repeat(left) + applyStyle(content, style) + ' '.repeat(right);
    };

    const lines: string[] = [topLine];

    for (let r = 0; r < data.length; r++) {
      const row = data[r];
      const isHeader = r === 0;
      const isFooter = r === data.length - 1 && r !== 0;

      const cells: string[] = [];
      for (let col = 0; col < cols; col++) {
        let style: Style | undefined;
        if (isHeader) style = s.headerStyle;
        else if (isFooter && s.footerStyle) style = s.footerStyle;
        else style = s.itemsStyle;

        if (col === 0 && s.startStyle) style = { ...style, ...s.startStyle };
        if (col === cols - 1 && s.endStyle) style = { ...style, ...s.endStyle };

        cells.push(cell(String(row[col] ?? ''), widths[col], style));
      }

      lines.push(v + cells.join(v) + v);

      if (isHeader && data.length > 1) lines.push(midLine);
    }

    lines.push(botLine);
    return lines.join('\n');
  };

  const fn = ((data: TableCell[][]): string => build(data)) as UITableType;
  fn.custom = (data: TableCell[][], opts: TableOptions = {}): string => build(data, opts);
  return fn;
})();