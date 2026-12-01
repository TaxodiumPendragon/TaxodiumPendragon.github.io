import { getContentIndex, byRecent } from '../lib/content';
const escape = (text: string) => text.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]!);
export async function GET() {
  const notes = (await getContentIndex()).filter((item) => item.type !== 'page').sort(byRecent);
  const site = 'https://taxodiumpendragon.github.io';
  const items = notes.map(({ href, data, updated }) => `<item><title>${escape(data.title)}</title><link>${site}${href}</link><guid>${site}${href}</guid><description>${escape(data.description ?? '')}</description>${updated ? `<pubDate>${new Date(updated).toUTCString()}</pubDate>` : ''}</item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>TaxodiumPendragon</title><link>${site}/</link><description>个人知识与研究空间：课程、论文、项目与独立思考</description><language>zh-CN</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
