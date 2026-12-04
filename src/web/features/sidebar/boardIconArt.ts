// 白板图标的画：一张张小贴纸。坐标系 64×64，画在 8~56 之间，四周留给贴纸的白边。
// 写成字符串（不是 JSX）：页面里内联显示，scripts/board-icons-preview.ts 也拿它渲染成图片，改完看着图调。
// 统一的画法：深棕描边、圆润的造型、底色加一块暗部、一处高光；外面一圈白边、底下一点影子，像刚贴上去的贴纸。
// 不用渐变、滤镜、clipPath：它们靠 id 引用，侧栏收起时另一份 svg 被 display:none 会让引用失效（ui/Logo.tsx 踩过）
import { FAULTS, TRASH } from '../../../shared/constants';

const INK = '#4a3a2a';
/** 描边的统一写法 */
const line = (w = 2.6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export type IconArt = {
  /** 外轮廓（不带颜色的图形）：白边和影子照它画 */
  outline: string;
  art: string;
  /** 贴歪多少度 */
  tilt: number;
};

const cow: IconArt = {
  tilt: -5,
  outline: `
    <path d="M22.5 18C18 15.500 16.500 11.500 18 8c2.200 3.400 5.300 5.300 9 6z"/>
    <path d="M41.500 18c4.500-2.500 6-6.500 4.500-10-2.200 3.400-5.300 5.300-9 6z"/>
    <ellipse cx="12.500" cy="26" rx="7" ry="4.300" transform="rotate(-24 12.500 26)"/>
    <ellipse cx="51.500" cy="26" rx="7" ry="4.300" transform="rotate(24 51.500 26)"/>
    <path d="M16 29c0-11 7-16 16-16s16 5 16 16c0 8-2.500 13.500-6 17H22c-3.500-3.500-6-9-6-17z"/>
    <ellipse cx="32" cy="44" rx="14" ry="9"/>`,
  art: `
    <path d="M22.500 18C18 15.500 16.500 11.500 18 8c2.200 3.400 5.300 5.300 9 6z" fill="#f6ecd2" ${line(2.2)}/>
    <path d="M41.500 18c4.500-2.500 6-6.500 4.500-10-2.200 3.400-5.300 5.300-9 6z" fill="#f6ecd2" ${line(2.2)}/>
    <ellipse cx="12.500" cy="26" rx="7" ry="4.300" transform="rotate(-24 12.500 26)" fill="#5a4a3c" ${line()}/>
    <ellipse cx="51.500" cy="26" rx="7" ry="4.300" transform="rotate(24 51.500 26)" fill="#5a4a3c" ${line()}/>
    <ellipse cx="13" cy="26.300" rx="3.600" ry="1.900" transform="rotate(-24 13 26.300)" fill="#f7b9c4"/>
    <ellipse cx="51" cy="26.300" rx="3.600" ry="1.900" transform="rotate(24 51 26.300)" fill="#f7b9c4"/>
    <path d="M16 29c0-11 7-16 16-16s16 5 16 16c0 8-2.500 13.500-6 17H22c-3.500-3.500-6-9-6-17z" fill="#fffdf7"/>
    <path d="M35.500 13.200c6.500 1 11.200 5.300 12.200 12.300-3.200 2.300-7.700 1.700-10-1.500-2-2.900-2.900-7.300-2.200-10.800z" fill="#5a4a3c"/>
    <path d="M16.300 26.500c2.500 1.800 5.400 1 6.200-1.500.7-2.300-.4-4.600-2.300-5.800-2.200 1.800-3.500 4.200-3.900 7.300z" fill="#5a4a3c"/>
    <path d="M16 29c0-11 7-16 16-16s16 5 16 16c0 8-2.500 13.500-6 17H22c-3.500-3.500-6-9-6-17z" fill="none" ${line()}/>
    <circle cx="25" cy="30.500" r="2.700" fill="${INK}"/>
    <circle cx="39" cy="30.500" r="2.700" fill="${INK}"/>
    <circle cx="25.900" cy="29.600" r=".95" fill="#fff"/>
    <circle cx="39.900" cy="29.600" r=".95" fill="#fff"/>
    <ellipse cx="32" cy="44" rx="14" ry="9" fill="#fbc3cf" ${line()}/>
    <path d="M21.500 41c2-3 5.500-4.600 9.500-4.800" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="27" cy="44.500" rx="1.900" ry="2.700" fill="#8a4f5c"/>
    <ellipse cx="37" cy="44.500" rx="1.900" ry="2.700" fill="#8a4f5c"/>`,
};

const banana: IconArt = {
  tilt: 4,
  outline: `
    <path d="M17 14.500 18 8.500c.300-1.900 4.400-1.900 4.700 0l.8 5.500c.5 14 10 26 28 27.500 2.600.2 3.300 3.700 1 5-4.500 2.600-9.500 3.700-14.500 3.300C20 48.500 9.500 33.500 12.500 17c.3-1.800 2.300-2.800 4.500-2.500z"/>`,
  art: `
    <path d="M17 14.500c-2.200-.3-4.200.7-4.500 2.500C9.500 33.500 20 48.500 38 49.800c5 .4 10-.7 14.500-3.300 2.300-1.300 1.600-4.800-1-5-18-1.500-27.500-13.500-28-27.500z" fill="#ffd84a" ${line()}/>
    <path d="M13.200 24c1.800 13 11 23.300 24.800 24.300 4.500.3 9-.6 13.200-2.700-5 1-10.200.9-15.200-.9-10.500-3.700-18-11.700-22.800-20.700z" fill="#f2b72c"/>
    <path d="M17 14.500c-2.200-.3-4.200.7-4.500 2.500C9.500 33.500 20 48.500 38 49.800c5 .4 10-.7 14.500-3.300 2.300-1.300 1.600-4.800-1-5-18-1.500-27.500-13.500-28-27.500z" fill="none" ${line()}/>
    <path d="M17 14.500 18 8.500c.300-1.900 4.400-1.900 4.700 0l.8 5.500z" fill="#8f6b2a" ${line(2.2)}/>
    <path d="M50.300 43c1.600.1 2.600.9 2.700 2.100" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>
    <path d="M18.500 21c1.200 6 4.300 11 9 14.800" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".75"/>`,
};

const bear: IconArt = {
  tilt: -4,
  outline: `
    <circle cx="16.500" cy="18.500" r="8"/>
    <circle cx="47.500" cy="18.500" r="8"/>
    <ellipse cx="32" cy="34.500" rx="21" ry="18.500"/>`,
  art: `
    <circle cx="16.500" cy="18.500" r="8" fill="#c88a56" ${line()}/>
    <circle cx="47.500" cy="18.500" r="8" fill="#c88a56" ${line()}/>
    <circle cx="16.800" cy="19" r="3.800" fill="#f6cfae"/>
    <circle cx="47.200" cy="19" r="3.800" fill="#f6cfae"/>
    <ellipse cx="32" cy="34.500" rx="21" ry="18.500" fill="#d9a06a"/>
    <path d="M12.500 41c3 7.500 10.500 12 19.500 12s16.500-4.500 19.500-12c-4.500 5-11.500 7.500-19.500 7.500S17 46 12.500 41z" fill="#c88a56"/>
    <ellipse cx="32" cy="34.500" rx="21" ry="18.500" fill="none" ${line()}/>
    <path d="M17 26.500c2.500-4.500 7-7.300 12.500-7.800" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" opacity=".5"/>
    <ellipse cx="32" cy="41" rx="9.500" ry="7.500" fill="#fbead2"/>
    <path d="M28.200 37.300c0-1.900 7.600-1.900 7.600 0 0 2-2.500 3.900-3.800 3.900s-3.800-1.900-3.800-3.900z" fill="${INK}"/>
    <path d="M32 41.200v2.300m0 0c-.9 1.600-3 1.800-4.200.6m4.200-.6c.9 1.600 3 1.800 4.200.6" fill="none" stroke="${INK}" stroke-width="1.800" stroke-linecap="round"/>
    <circle cx="23" cy="32" r="2.700" fill="${INK}"/>
    <circle cx="41" cy="32" r="2.700" fill="${INK}"/>
    <circle cx="23.900" cy="31.100" r=".95" fill="#fff"/>
    <circle cx="41.900" cy="31.100" r=".95" fill="#fff"/>
    <ellipse cx="17.500" cy="39" rx="3.200" ry="2" fill="#f58d8d" opacity=".6"/>
    <ellipse cx="46.500" cy="39" rx="3.200" ry="2" fill="#f58d8d" opacity=".6"/>`,
};

/** 共用：两个挨着的小人 */
const shared: IconArt = {
  tilt: 3,
  outline: `
    <circle cx="41.500" cy="20.500" r="8.500"/>
    <path d="M27 51c0-10.500 6-16.500 14.500-16.500S56 40.500 56 51z"/>
    <circle cx="23" cy="24.500" r="9.500"/>
    <path d="M8 53c0-11 6.500-17 15-17s15 6 15 17z"/>`,
  art: `
    <path d="M27 51c0-10.500 6-16.500 14.500-16.500S56 40.500 56 51z" fill="#8cc4f2" ${line()}/>
    <circle cx="41.500" cy="20.500" r="8.500" fill="#ffe2c4" ${line()}/>
    <path d="M33.200 19.500c.4-4.700 3.900-7.500 8.300-7.500s7.900 2.800 8.300 7.500c-2.300-1.700-4-3.200-5.300-5-2.800 3-6.800 4.600-11.300 5z" fill="#6b4a32"/>
    <circle cx="41.500" cy="20.500" r="8.500" fill="none" ${line()}/>
    <path d="M8 53c0-11 6.500-17 15-17s15 6 15 17z" fill="#ffb55a" ${line()}/>
    <path d="M12.500 46c.8-3.300 2.600-5.500 5.300-6.600" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <circle cx="23" cy="24.500" r="9.500" fill="#ffe2c4"/>
    <path d="M13.600 24c.2-6 4.200-9.500 9.400-9.500s9.200 3.500 9.400 9.500c-1.600-3.200-4.400-5.200-8.400-5.800-2.200 3.200-5.800 5.200-10.400 5.800z" fill="#3f3128"/>
    <circle cx="23" cy="24.500" r="9.500" fill="none" ${line()}/>
    <circle cx="19.800" cy="26.300" r="1.350" fill="${INK}"/>
    <circle cx="26.200" cy="26.300" r="1.350" fill="${INK}"/>
    <path d="M20.300 29.600c1.600 1.500 3.800 1.500 5.400 0" fill="none" stroke="${INK}" stroke-width="1.600" stroke-linecap="round"/>
    <circle cx="39" cy="22" r="1.200" fill="${INK}"/>
    <circle cx="44.500" cy="22" r="1.200" fill="${INK}"/>
    <path d="M39.600 25.200c1.300 1.200 3 1.200 4.300 0" fill="none" stroke="${INK}" stroke-width="1.500" stroke-linecap="round"/>`,
};

/** 故障：警示牌 */
const fault: IconArt = {
  tilt: -3,
  outline: `<path d="M27.700 12.500c1.900-3.300 6.700-3.300 8.600 0l18.200 31.500c1.900 3.300-.5 7.500-4.300 7.500H13.800c-3.800 0-6.200-4.200-4.300-7.500z"/>`,
  art: `
    <path d="M27.700 12.500c1.900-3.300 6.700-3.300 8.600 0l18.200 31.500c1.900 3.300-.5 7.500-4.300 7.500H13.800c-3.800 0-6.200-4.200-4.300-7.500z" fill="#ffc94a"/>
    <path d="M11 47.500c.5 2.300 2.400 4 5 4h32c2.600 0 4.500-1.700 5-4-1.200.9-2.700 1.300-4.300 1.300H15.300c-1.600 0-3.100-.4-4.300-1.300z" fill="#f0a52a"/>
    <path d="M27.700 12.500c1.900-3.300 6.700-3.300 8.600 0l18.200 31.500c1.900 3.300-.5 7.500-4.300 7.500H13.800c-3.800 0-6.200-4.200-4.300-7.500z" fill="none" ${line()}/>
    <path d="M27 20.500 17.500 37" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".7"/>
    <path d="M32 23.500v12.500" fill="none" stroke="${INK}" stroke-width="5.200" stroke-linecap="round"/>
    <circle cx="32" cy="43.800" r="3" fill="${INK}"/>`,
};

/** 废纸篓：塞着一团揉皱的便利贴 */
const trash: IconArt = {
  tilt: 4,
  outline: `
    <path d="M20.500 24 19 14.500l6.500-5.500 6 3.500 7-4.500 6.500 6-1.500 10z"/>
    <rect x="11" y="22" width="42" height="8" rx="4"/>
    <path d="M15.500 28h33l-3.300 23.300c-.3 2.400-2.400 4.200-4.800 4.200H23.600c-2.400 0-4.500-1.800-4.800-4.200z"/>`,
  art: `
    <path d="M20.500 24 19 14.500l6.500-5.500 6 3.500 7-4.500 6.500 6-1.500 10z" fill="#fff2a8" ${line(2.200)}/>
    <path d="m25.500 9 2.500 7.500 7.500-2.500 2 9M19 14.500l9 1.500" fill="none" stroke="#e0b93a" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M15.500 28h33l-3.300 23.300c-.3 2.400-2.400 4.200-4.800 4.200H23.600c-2.400 0-4.500-1.800-4.800-4.200z" fill="#d5e0ea"/>
    <path d="M39.500 28h9l-3.300 23.300c-.3 2.400-2.400 4.200-4.800 4.200h-4c2-7.500 3-17 3.100-27.500z" fill="#b6c6d4"/>
    <path d="M15.500 28h33l-3.300 23.300c-.3 2.400-2.400 4.200-4.800 4.200H23.600c-2.400 0-4.500-1.800-4.800-4.200z" fill="none" ${line()}/>
    <path d="M24.500 34.500l1.300 14.500M32 34.500v14.500M39.500 34.500 38.200 49" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".45"/>
    <rect x="11" y="22" width="42" height="8" rx="4" fill="#eef3f7" ${line()}/>
    <path d="M15.500 25h9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
};

/** 按名字认的 */
export const NAMED: Record<string, IconArt> = { 共用: shared, 牛牛: cow, 香蕉: banana, 大米: bear };
/** 系统白板按 id 认（不能改名） */
export const SYSTEM: Record<string, IconArt> = { [FAULTS]: fault, [TRASH]: trash };

/** 其余白板：一张写着名字首字的小便利贴。bg、edge 是便利贴的浅色和深色 */
export const noteArt = (ch: string, bg: string, edge: string): IconArt => ({
  tilt: -5,
  outline: `<path d="M10 10h44v32L42 54H10z"/>`,
  art: `
    <path d="M10 10h44v32L42 54H10z" fill="${bg}" ${line()}/>
    <path d="M10 10h44v6H10z" fill="${edge}" opacity=".55"/>
    <path d="M54 42c-5 .3-9 .8-10.500 2.300-1.300 1.400-1.400 5-1.500 9.700z" fill="${edge}" ${line(2.200)}/>
    <path d="M10 10h44v32L42 54H10z" fill="none" ${line()}/>
    <text x="30.500" y="33" text-anchor="middle" dominant-baseline="central" font-size="24" font-weight="700" fill="${INK}">${ch}</text>`,
});

/** 贴纸：影子、白边、画，整体歪一点 */
export const sticker = (a: IconArt) => `<g transform="rotate(${a.tilt} 32 32)">
  <g fill="#5a4320" stroke="#5a4320" stroke-width="7" stroke-linejoin="round" opacity=".16" transform="translate(0 1.600)">${a.outline}</g>
  <g fill="#fff" stroke="#fff" stroke-width="6.500" stroke-linejoin="round">${a.outline}</g>
  ${a.art}
</g>`;
