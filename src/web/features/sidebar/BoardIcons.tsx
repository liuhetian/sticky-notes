// 白板图标：一张张小贴纸，画在 boardIconArt.ts。按名字认：共用（两个人）、牛牛（奶牛）、香蕉、大米（小熊脑袋）；
// 系统白板按 id 认：故障（警示牌）、废纸篓（塞着便利贴的纸篓）。其余白板是一张写着名字首字的小便利贴，和它们一样大，名字才对得齐
import { NAMED, SYSTEM, noteArt, sticker } from './boardIconArt';

// 便利贴的浅色和深色（styles/base.css 里那几种，白色除外）；按 id 挑，删了别的白板颜色也不变
const NOTE_COLORS = [
  ['#fff2a8', '#f6d955'], ['#ffdbe4', '#f5a6bc'], ['#d6ebff', '#8cc2f3'],
  ['#dbf4d3', '#9bd78b'], ['#e9e0fe', '#bea8f3'], ['#ffe2bf', '#f5b26a'],
] as const;
const colorOf = (id: string) => NOTE_COLORS[([...id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0) % NOTE_COLORS.length];
/** 首字要放进 SVG 字符串里 */
const escape = (s: string) => s.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);

export function BoardIcon({ id, name }: { id: string; name: string }) {
  const [bg, edge] = colorOf(id);
  const art = SYSTEM[id] ?? NAMED[name] ?? noteArt(escape([...name][0] ?? ''), bg, edge);
  return <span className="board-icon"><svg viewBox="0 0 64 64" aria-hidden dangerouslySetInnerHTML={{ __html: sticker(art) }} /></span>;
}
