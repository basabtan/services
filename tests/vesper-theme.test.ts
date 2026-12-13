import { readFileSync, existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (name: string) => readFileSync('themes/vesper/' + name, 'utf8').replace(/\r\n/g, '\n')
const html = read('Vesper.html')
const css = read('vesper.css')
const script = read('vesper.js')
const tokens = JSON.parse(read('vesper.tokens.json'))
const kit = JSON.parse(html.split('<script id="kit" type="application/json">')[1].split('</script>')[0])

describe('Facet Vesper', () => {
  it('is a standalone preview linked from the theme shelf', () => {
    expect(readFileSync('themes/index.html', 'utf8')).toContain('href="vesper/Vesper.html"')
    expect(html).not.toMatch(/(?:src|href)=["']https?:/i)
    expect(html).toContain(css)
    expect(html).toContain(script)
  })
  it('downloads the same tokens, styles and behavior as the portable files', () => {
    expect(kit.json).toEqual(tokens)
    expect(kit.css).toBe(css)
    expect(kit.js).toBe(script)
  })
  it('keeps all five stone colors and the original art aligned', () => {
    expect(tokens.stones).toHaveLength(5)
    expect(new Set(tokens.stones.map((s: {color:string}) => s.color)).size).toBe(5)
    for (const stone of tokens.stones) {
      expect(css.toLowerCase()).toContain('--fv-' + stone.id + ':' + stone.color.toLowerCase())
      expect(existsSync('themes/vesper/stones/' + stone.image + '.webp')).toBe(true)
      expect(html).toContain('data-stone="' + stone.id + '"')
    }
  })
  it('supports a quiet view and restores native dialog focus', () => {
    expect(css).toContain('prefers-reduced-motion:reduce')
    expect(script).toContain('prefers-reduced-motion: reduce')
    expect(script).toContain('source.focus(')
  })
})
