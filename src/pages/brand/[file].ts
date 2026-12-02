import type { APIRoute, GetStaticPaths } from 'astro';
import { assets, render, type Asset } from '../../lib/assets';

export const getStaticPaths = (() =>
  assets.map((asset) => ({ params: { file: asset.file }, props: { asset } }))) satisfies GetStaticPaths;

/** One downloadable logo or mark file, generated from the mark's geometry. */
export const GET: APIRoute<{ asset: Asset }> = async ({ props }) => {
  const { body, type } = await render(props.asset);
  return new Response(body, { headers: { 'Content-Type': type } });
};
