import { defineConfig } from 'vitepress'
import { readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// keifu-3d Pages, built with VitePress.
// Language scheme: filename pairs, no locale routing —
// README.md -> README.html (EN), README.ja.md -> README.ja.html (JA),
// ACCESSIBILITY.md / ACCESSIBILITY.ja.md likewise,
// so every URL stays exactly as it was before the migration.
// The viewer (proto3d2) moved inside the generator on 2026-12-25:
// it is a source page now (docs/proto3d2.md), at the same URL.

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// --- language pair map ---------------------------------------------------
// A page's language is derived from the actual set of source files,
// never from the filename alone: in this site's pairs the bare stem
// is English and its ".ja" sibling is Japanese. A bare file with no
// pair is English, except the pages listed in LANG_OVERRIDE, whose
// bare files are Japanese (the entrance and the viewer). Both have
// English versions since 2026-12-26. PairLink reads this map to
// offer only the languages a page exists in.
const EXCLUDED_DIRS = new Set(['public', '.vitepress', 'node_modules'])
const LANG_OVERRIDE: Record<string, 'en' | 'ja'> = {
  index: 'ja',
  proto3d2: 'ja'
}

function scanMarkdown(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (EXCLUDED_DIRS.has(name)) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) scanMarkdown(full, out)
    else if (name.endsWith('.md'))
      out.push(relative(srcDir, full).split('\\').join('/'))
  }
  return out
}

type LangMap = Record<string, { en?: string; ja?: string }>
const langMap: LangMap = {}
const bareFiles: string[] = []
for (const rel of scanMarkdown(srcDir)) {
  const suffixed = rel.match(/^(.*)\.(ja|en)\.md$/)
  if (suffixed) {
    ;(langMap[suffixed[1]] ??= {})[suffixed[2] as 'en' | 'ja'] = rel
  } else {
    bareFiles.push(rel)
  }
}
for (const rel of bareFiles) {
  const stem = rel.replace(/\.md$/, '')
  const entry = (langMap[stem] ??= {})
  // A bare file next to a ".ja" sibling is the English page; a bare
  // file with no pair takes LANG_OVERRIDE, else English.
  if (entry.ja && !entry.en) entry.en = rel
  else if (!entry.en && !entry.ja) {
    entry[LANG_OVERRIDE[stem] ?? 'en'] = rel
  } else if (!entry.ja) {
    entry.ja = rel
  }
}

// --- per-language sidebars -----------------------------------------------
// A page lists only pages of its own language. VitePress resolves
// the multi-sidebar object by '/'-segment count and, among keys of
// equal length, in config order (first prefix match wins), so keys
// are emitted longest-first within each segment group.
const sidebarEn = [
  {
    text: 'keifu-3d',
    items: [
      { text: 'Entrance', link: '/index.en' },
      { text: 'Viewer', link: '/proto3d2.en' },
      { text: 'README', link: '/README' },
      { text: 'Accessibility', link: '/ACCESSIBILITY' },
      { text: 'Security', link: '/SECURITY' },
      { text: 'Contributing', link: '/CONTRIBUTING' },
      { text: 'SKILL', link: '/skills/keifu-3d/SKILL' }
    ]
  }
]
const sidebarJa = [
  {
    text: 'keifu-3d',
    items: [
      { text: '入口', link: '/' },
      { text: 'ビューア', link: '/proto3d2' },
      { text: '日本語 README', link: '/README.ja' },
      { text: 'アクセシビリティ', link: '/ACCESSIBILITY.ja' },
      { text: 'セキュリティ', link: '/SECURITY.ja' },
      { text: '協力', link: '/CONTRIBUTING.ja' },
      { text: 'SKILL', link: '/skills/keifu-3d/SKILL.ja' }
    ]
  }
]

const sidebarByKey: Record<string, typeof sidebarEn> = {}
{
  const entries: [string, typeof sidebarEn][] = []
  for (const langs of Object.values(langMap)) {
    if (langs.en) entries.push(['/' + langs.en.replace(/\.md$/, ''), sidebarEn])
    if (langs.ja) entries.push(['/' + langs.ja.replace(/\.md$/, ''), sidebarJa])
  }
  // The entrance's route is '/', which no stem key prefix-matches;
  // the bare '/' key is its catch-all and sorts last (fewest
  // segments). The entrance is Japanese, so it takes sidebarJa.
  entries.push(['/', sidebarJa])
  entries.sort((a, b) => {
    const seg = b[0].split('/').length - a[0].split('/').length
    return seg !== 0 ? seg : b[0].length - a[0].length
  })
  for (const [key, sidebar] of entries) sidebarByKey[key] = sidebar
}

// --- per-page <html lang> -------------------------------------------------
// The generated <html lang> must match each page's real language.
// VitePress stamps the SSR shell with the site-wide lang and
// transformPageData cannot reach that attribute without locale
// routing, so transformHtml rewrites it per page at build time,
// resolving the language from the same pair map.
function pageLang(relativePath: string): 'en' | 'ja' | undefined {
  for (const langs of Object.values(langMap)) {
    if (langs.en === relativePath) return 'en'
    if (langs.ja === relativePath) return 'ja'
  }
  return undefined
}

export default defineConfig({

  // Replace the default theme's sidebar with a copy whose
  // visually-hidden aria label follows the page language
  // (see theme/VPSidebar.vue and theme/page-lang.ts).
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPSidebar\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/VPSidebar.vue', import.meta.url)
          )
        }
      ]
    }
  },
  base: '/keifu-3d/',
  title: 'keifu-3d',
  description:
    'A 3D viewer for keifu lineage data — BOM as photo tiles, lineage as layers along a time axis.',
  // Markdown under public/ is verbatim cargo (it preserves the .md
  // URLs), never a page source.
  srcExclude: ['public/**/*.md'],
  transformHtml(code, _id, ctx) {
    const lang = pageLang(ctx.pageData.relativePath)
    if (lang) return code.replace('<html lang="en-US"', `<html lang="${lang}"`)
  },
  head: [
    ['link', { rel: 'icon', href: '/keifu-3d/favicon.svg', type: 'image/svg+xml' }],
    // Cloudflare Web Analytics: the family shares one beacon
    // (same token as the portal entrance, taisukey.github.io).
    // Only the built pages carry it; the outside static pages
    // (the viewer) do not.
    [
      'script',
      {
        type: 'module',
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': '{"token": "19c172fd8ada47ccb23fe0aa09e2aa4d"}'
      }
    ]
  ],
  themeConfig: {
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg' },
    search: { provider: 'local' },
    // Custom fields: the language pair map, built above and read by
    // PairLink / LangNavLink / Footer. No rewrites on this site, so
    // the source -> served table is empty.
    langMap,
    sourceMap: {},
    nav: [
      { text: 'Home', link: 'https://taisukey.github.io/' },
      {
        text: 'Viewer',
        link: '/proto3d2'
      },
      { text: 'studiotico.com', link: 'https://studiotico.com' }
    ],
    sidebar: sidebarByKey
  }
})
