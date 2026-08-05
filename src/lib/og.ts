import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFile } from 'node:fs/promises';
import { MOATS, type MoatKey } from '../data/moats';

const COLORS = {
  bg: '#07110d', bg2: '#0b1a14', line: '#1c3a2e', text: '#d9efe4',
  dim: '#7ba393', yellow: '#ffd200', pix: '#32bcad', red: '#ff5e6c'
};
const VERDICT = {
  sim: { label: 'DÁ', color: COLORS.pix },
  quase: { label: 'QUASE', color: COLORS.yellow },
  nao: { label: 'NÃO DÁ', color: COLORS.red }
} as const;

let fonts: any[] | null = null;
async function loadFonts() {
  if (fonts) return fonts;
  const archivo = await readFile('node_modules/@fontsource/archivo/files/archivo-latin-900-normal.woff');
  const mono = await readFile('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff');
  fonts = [
    { name: 'Archivo', data: archivo, weight: 900 as const, style: 'normal' as const },
    { name: 'JetBrains Mono', data: mono, weight: 400 as const, style: 'normal' as const }
  ];
  return fonts;
}

// markup satori sem JSX
const h = (type: string, style: Record<string, any>, children?: any) => ({
  type,
  props: { style, children }
});

export async function renderOg(opts: {
  name: string;
  verdict?: keyof typeof VERDICT;
  price?: string;
  moats?: MoatKey[];
  subtitle?: string;
}): Promise<Buffer> {
  const v = opts.verdict ? VERDICT[opts.verdict] : null;
  const tree = h(
    'div',
    {
      width: '1200px', height: '630px', display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', backgroundColor: COLORS.bg, padding: '64px',
      fontFamily: 'JetBrains Mono', color: COLORS.text,
      border: `16px solid ${COLORS.bg2}`
    },
    [
      h('div', { display: 'flex', fontSize: '28px', color: COLORS.dim }, [
        h('span', { color: COLORS.text }, '?dá'),
        h('span', { color: COLORS.pix }, 'pra'),
        h('span', { color: COLORS.text }, 'vibecode'),
        h('span', { color: COLORS.yellow }, '?')
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: '24px' }, [
        h('div', { display: 'flex', fontSize: '34px', color: COLORS.dim, fontFamily: 'Archivo' }, 'Dá pra vibecode o'),
        h('div', { display: 'flex', fontSize: '84px', fontFamily: 'Archivo', color: COLORS.text, letterSpacing: '-2px' }, `${opts.name}?`),
        v
          ? h('div', {
              display: 'flex', alignSelf: 'flex-start', fontSize: '56px', fontFamily: 'Archivo',
              color: v.color, border: `4px solid ${v.color}`, borderRadius: '18px', padding: '10px 36px'
            }, `VEREDITO: ${v.label}`)
          : h('div', { display: 'flex', fontSize: '32px', color: COLORS.dim }, opts.subtitle ?? '')
      ]),
      h('div', { display: 'flex', justifyContent: 'space-between', fontSize: '26px', color: COLORS.dim }, [
        h('div', { display: 'flex', color: COLORS.yellow }, opts.price ?? ''),
        h('div', { display: 'flex' }, (opts.moats ?? []).map((m) => MOATS[m].label).join(' · ') || 'dapravibecode.com.br')
      ])
    ]
  );

  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: await loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng() as unknown as Buffer;
}
