import { pad } from '@/modules/ui/pad';
import { center } from '@/modules/ui/center';
import { end } from '@/modules/ui/end';
import { line } from '@/modules/ui/line';
import { checkbox } from '@/modules/ui/checkbox';
import { align } from '@/modules/ui/align';
import { wrap } from '@/modules/ui/wrap';
import { tag } from '@/modules/ui/tag';
import { mark } from '@/modules/ui/mark';
import { badge } from '@/modules/ui/badge';
import { list } from '@/modules/ui/list';
import { table } from '@/modules/ui/table';
import { progress } from '@/modules/ui/progress';

import type { UIType } from '@/core';

export const ui: UIType = {
  pad, center, end, line, 
  checkbox, align, wrap, tag, 
  mark, badge, list, table, progress,
};