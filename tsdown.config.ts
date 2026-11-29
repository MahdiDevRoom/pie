import { defineConfig } from 'tsdown';
const BANNER = `/**
 * @name pie
 * @version 1.0.2
 * @author MahdiDevRoom
 * @license MIT
 * @see https://github.com/MahdiDevRoom/pie
 */
`

export default defineConfig({
  banner: BANNER,
  fixedExtension: false,
  treeshake: false,
})
