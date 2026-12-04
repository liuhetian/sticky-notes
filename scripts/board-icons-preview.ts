// 白板图标的对照图：npx tsx scripts/board-icons-preview.ts，输出 build/board-icons.png。
// 每个图标按侧栏展开（28px）、收起（38px）和放大三种尺寸各画一遍，改图标时看着图调
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { NAMED, SYSTEM, noteArt, sticker } from '../src/web/features/sidebar/boardIconArt';

const icons = [...Object.values(NAMED), ...Object.values(SYSTEM), noteArt('A', '#d6ebff', '#8cc2f3'), noteArt('B', '#ffdbe4', '#f5a6bc')];
const BIG = 192, COL = BIG + 24, SIZES = [BIG, 38, 28];
// 小尺寸按 3 倍画再看：屏幕是高分屏，这样接近实际看到的清晰度
const ZOOM = 3;
const rowY = [16, 16 + BIG + 24, 16 + BIG + 24 + 38 * ZOOM + 24];
const width = icons.length * COL + 24, height = rowY[2] + 28 * ZOOM + 24;

const cell = (art: string, x: number, y: number, size: number) =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 64 64">${art}</svg>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#fbfaf6"/>
  ${icons.map((a, i) => {
    const art = sticker(a), x = 24 + i * COL;
    return SIZES.map((s, r) => {
      const shown = r ? s * ZOOM : s;
      return cell(art, x + (BIG - shown) / 2, rowY[r], shown);
    }).join('');
  }).join('\n')}
</svg>`;

mkdirSync('build', { recursive: true });
writeFileSync('build/board-icons.png', new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng());
console.log('build/board-icons.png');
