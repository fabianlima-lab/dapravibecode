import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderOg } from '../../lib/og';

export async function getStaticPaths() {
  const entries = await getCollection('apps');
  return entries.map((e) => ({ params: { slug: e.data.slug }, props: { app: e.data } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { app } = props as any;
  const fmt = (n: number) => n.toLocaleString('pt-BR');
  const png = await renderOg({
    name: app.name,
    verdict: app.verdict,
    price: app.priceModel === 'monthly' && app.priceBRL > 0 ? `R$ ${fmt(app.priceBRL)}/mês` : '% taxa por venda',
    moats: app.moats
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
