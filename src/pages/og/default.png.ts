import type { APIRoute } from 'astro';
import { renderOg } from '../../lib/og';

export const GET: APIRoute = async () => {
  const png = await renderOg({
    name: '____',
    subtitle: 'O ranking de SaaS a um prompt de virar grátis — com os moats que só existem no Brasil.'
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
