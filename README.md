# pie

A tiny, typed CLI toolkit for Node.js — markup styling, components, and terminal helpers. No dependencies, no framework, no magic.

`pie` gives you the building blocks for beautiful terminal apps: colored text, lists, tables, progress bars, and cursor control — all in plain markup and plain functions.

## Installation

Install directly from GitHub:

```bash
npm i github:mahdidevroom/pie
```

### Troubleshooting

#### npm 12.x:
```bash
npm install github:mahdidevroom/pie --allow-git=all
```

Or

```bash
npm config set allow-git=all
npm i github:mahdidevroom/pie
```

#### npm 11.x:
```bash
npm install github:mahdidevroom/pie --userconfig=/dev/null
```

## Quick start

```ts
import $ from 'pie';

$.echoln($.ink.green('Hello, pie!'));
```

Output: `Hello, pie!` printed in green.

## Why pie?

Instead of juggling a dozen libraries for colors, tables, progress bars, and cursor movement:

```ts
// the hard way
import chalk from 'chalk';
import cliTable from 'cli-table';
import ora from 'ora';
// ...and 5 more
```

you write:

```ts
import $ from 'pie';

$.echoln($.ink.green('Done'));
$.echoln($.ui.table([['Name', 'Age'], ['Ali', '25']]));
```

One package, one API, zero dependencies.

## Screenshots

### Overview

![Overview](./assets/all.png)

### Tables

![Table](./assets/table.png)

![Table Custom](./assets/table-custom.png)

### Lists

![List](./assets/list.png)

### Progress

![Progress](./assets/progress.png)

### Tags & Badges

![Tags & Badges](./assets/tag-badge.png)

### Checkbox

![Checkbox](./assets/checkbox.png)

### Ink (Colors & Effects)

![Ink](./assets/ink.png)

### Align

![Align](./assets/align.png)

### Menu

![Menu](./assets/menu.png)

### Status

![Status](./assets/status.png)

## Overview

`pie` is split into small modules, all accessible from the default export:

| Namespace | Description |
|-----------|-------------|
| `$.ink` | Markup-based coloring (like `chalk`, but markup) |
| `$.ui` | Ready-made components (tables, lists, tags, …) |
| `$.io` | Print, echo, read, clear, cursor |
| `$.cursor` | Low-level cursor movement |
| `$.win` | Terminal & process info, events |
| `$.os` | Operating system info |

## Markup styling

`pie` uses the [`dye`](https://github.com/mahdidevroom/dye) markup syntax:

```ts
$.echoln('<!fg:green>Hello<!> World');
$.echoln('<!bg:blue fg:white>white on blue<!>');
$.echoln('<!bold underline>bold + underline<!>');
```

Or use the `ink` helpers:

```ts
$.echoln($.ink.red('red'));
$.echoln($.ink.bgBlue.white('white on blue'));
$.echoln($.ink.bold.underline('bold + underline'));
$.echoln($.ink.rgb(255, 128, 0)('orange'));
```

## Components

### Tables

```ts
$.echoln($.ui.table([
  ['Name', 'Age', 'City'],
  ['Ali',  '25',  'Shiraz'],
  ['Sara', '30',  'Tehran'],
]));
```

```
+------+-----+--------+
| Name | Age |  City  |
+------+-----+--------+
| Ali  | 25  | Shiraz |
| Sara | 30  | Tehran |
+------+-----+--------+
```

Custom styling per area:

```ts
$.ui.table.custom(data, {
  style: {
    headerStyle: { fg: 'cyan', bold: true },
    itemsStyle: { fg: 'white' },
    startStyle: { bold: true },
    endStyle: { fg: 'brightBlack' },
  },
});
```

### Lists

```ts
$.echoln($.ui.list(['a', 'b', 'c']));
$.echoln($.ui.list(['a', 'b'], 'check'));
$.echoln($.ui.list(['food', ['red', 'blue'], 'car']));
```

```
● a
● b
● c
---
✓ a
✓ b
---
● food
  ○ red
  ○ blue
● car
```

### Progress

```ts
$.echoln($.ui.progress(75));
$.echoln($.ui.progress.custom(75, { showPercent: true }));
$.echoln($.ui.progress.custom(75, { frame: ['[', ']'], showPercent: true }));
```

```
()))))))))))))))))---)
()))))))))))))))-----) 75%
[))))))))))))))-----)] 75%
```

### Tags & Badges

```ts
$.echoln($.ui.tag('Info'));
$.echoln($.ui.tag('Error', 'error'));
$.echoln($.ui.badge('check'));
$.echoln($.ui.badge('star', 'yellow'));
```

```
(i) Info
(x) Error
✓
*
```

### Checkbox & Radio

```ts
$.echoln($.ui.checkbox(true));
$.echoln($.ui.checkbox.variant('radio', true));
$.echoln($.ui.checkbox.variant('switch', true));
```

```
[✓]
(*)
[ =]
```

## IO

```ts
$.println('plain text');
$.echoln('<!fg:green>markup text<!>');

$.newline();
$.clearScreen();
$.clear();

const name = await $.readline('Name: ');
const key  = await $.readchar('Press a key: '); // hex
```

### Scroll in alternate screen

When running inside `alternateScreen()`, some terminals convert mouse scroll into arrow-key escape sequences. This means `readchar()` may receive scroll events as if you pressed `↑`/`↓`.

To prevent this, call `disableAltScroll()` after entering the alternate screen:

```ts
$.alternateScreen();
$.disableAltScroll();

// ... your app ...

await $.readchar();
$.mainScreen();
```

This sends `\x1b[?1007l`, which disables *alternate scroll*. Your users can still scroll the terminal history by holding **Shift** while scrolling.

## Cursor

```ts
$.cursor.home();
$.cursor.to(10, 5);
$.cursor.save();
$.cursor.restore();
$.cursor.up(2);
```

## Window

```ts
$.win.width();       // columns
$.win.height();      // rows
$.win.isTTY();
$.win.pid();
$.win.pwd();
$.win.args();
$.win.env('HOME');

await $.win.sleep(500);
```

Events:

```ts
$.win.on('resize', (e) => {
  const [w, h] = e.detail;
  console.log(`Resized to ${w}x${h}`);
});

$.win.on('exit', (e) => {
  const [code] = e.detail;
  console.log(`Exit: ${code}`);
});
```

## OS

```ts
$.os.platform();   // 'linux'
$.os.arch();       // 'x64'
$.os.homedir();    // '/home/user'
$.os.hostname();
$.os.cpus();
$.os.memory();
```

## API overview

### `$.ink`

```ts
$.ink.red('text');
$.ink.bgBlue.white('text');
$.ink.bold.underline('text');
$.ink.rgb(255, 128, 0)('text');
$.ink.code(200)('text');
$.ink.reset();

// markup vs rendered
$.ink.red('text');           // markup
$.ink.red.render('text');    // ANSI
```

### `$.ui`

| Method | Description |
|--------|-------------|
| `pad(text, n)` | Pad left/right |
| `pad.start(text, n)` | Pad left |
| `pad.end(text, n)` | Pad right |
| `center(text, width?)` | Center (multi-line) |
| `end(text, width?)` | Align right (multi-line) |
| `align(text, align, width?)` | Align (`left`/`center`/`right`) |
| `line(char?, width?)` | Horizontal line |
| `wrap(text, width)` | Wrap by word/char |
| `checkbox(status)` | Checkbox |
| `checkbox.variant(name, status)` | `radio` / `switch` |
| `tag(text, variant?)` | `info` / `error` / `warning` / `success` / `debug` / `tip` / `text` |
| `mark(text, color?)` | Background highlight |
| `mark.custom(text, style?)` | Custom highlight |
| `badge(icon, color?)` | Single icon |
| `list(items, icon?, color?)` | List (nested, cyclic icons) |
| `table(data)` | Table |
| `table.custom(data, opts)` | Table with styles |
| `progress(percent, width?)` | Progress bar |
| `progress.custom(percent, opts)` | Custom progress |

### `$.io`

| Method | Description |
|--------|-------------|
| `print(...)` | Raw text (no markup) |
| `println(...)` | Raw text + newline |
| `echo(...)` | Rendered markup |
| `echoln(...)` | Rendered markup + newline |
| `newline(n?)` | Newlines |
| `clear()` | Reset terminal |
| `clearScreen()` | Clear screen |
| `clearLine()` | Clear line |
| `hide()` / `show()` | Cursor visibility |
| `alternateScreen()` / `mainScreen()` | Alternate buffer |
| `disableAltScroll()` | Disable mouse-scroll-to-arrow (alt screen) |
| `readline(q?)` | Read line |
| `readchar(q?, enc?)` | Read key (hex by default) |

## Examples

### A simple menu

```ts
import $ from 'pie';

$.alternateScreen();
$.disableAltScroll();
$.clearScreen();
$.echoln($.ink.bold.cyan('Main menu'));
$.newline();
$.echoln($.ui.list(['Home', 'Settings', 'About']));
$.newline();
$.echoln($.ink.brightBlack.bold('Press any key to exit'));

await $.readchar();
$.mainScreen();
```

### A status table

```ts
$.echoln($.ui.table([
  ['Service', 'Status'],
  ['API',     $.ui.tag('Online', 'success')],
  ['DB',      $.ui.tag('Degraded', 'warning')],
]));
```

## TypeScript

The package ships its own types. No `@types/*` needed.

```ts
import $, { type UIType, type InkProxy } from 'pie';

const ui: UIType = $.ui;
const ink: InkProxy = $.ink;
```

## License

[MIT](./LICENSE) © MahdiDevRoom
