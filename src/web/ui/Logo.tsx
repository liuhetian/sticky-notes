import clsx from 'clsx';

// 站点标志：一张长成牛的黄色便利贴——牛角、耳朵、花斑、粉鼻子，右下角卷起。画法和白板图标一套（features/sidebar/boardIconArt.ts）。
// 坐标系 64×64；scripts/icons.ts 也拿它生成 favicon 和 PWA 图标，改完跑 npm run icons。
// 不用渐变/滤镜：它们靠 id 引用，侧栏收起时那份 svg 被 display:none 会让别处的引用失效
export const LOGO_MARK = `
<g transform="rotate(-5 32 34)">
  <path d="M22.5 18C18 15.5 16.5 11.5 18 8c2.2 3.400 5.300 5.300 9 6z" fill="#f6ecd2" stroke="#4a3a2a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M41.5 18c4.500-2.500 6-6.500 4.500-10-2.200 3.400-5.300 5.300-9 6z" fill="#f6ecd2" stroke="#4a3a2a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <ellipse cx="8.5" cy="26" rx="7" ry="4.3" transform="rotate(-24 8.5 26)" fill="#5a4a3c" stroke="#4a3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  <ellipse cx="55.5" cy="26" rx="7" ry="4.3" transform="rotate(24 55.5 26)" fill="#5a4a3c" stroke="#4a3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  <ellipse cx="9" cy="26.3" rx="3.6" ry="1.9" transform="rotate(-24 9 26.3)" fill="#f7b9c4"/>
  <ellipse cx="55" cy="26.3" rx="3.6" ry="1.9" transform="rotate(24 55 26.3)" fill="#f7b9c4"/>
  <path d="M12 16h40v28L41 55H12z" fill="#5a4320" opacity=".16" transform="translate(1 2.2)"/>
  <path d="M12 16h40v28L41 55H12z" fill="#ffd54f"/>
  <path d="M39.5 16H52v11.500c-3.300 2.200-8 1.300-10.300-2.200-1.700-2.700-2.500-6.200-2.200-9.300z" fill="#5a4a3c"/>
  <path d="M12 29.500c3 .3 5.200 2.700 5 5.700-.2 2.600-2.300 4.500-5 4.600z" fill="#5a4a3c"/>
  <path d="M12 16h40v28L41 55H12z" fill="none" stroke="#4a3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M52 44c-5 .3-8.500.8-9.800 2.200-1.100 1.300-1.200 4.500-1.200 8.800z" fill="#e9ae2c" stroke="#4a3a2a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="25" cy="29.5" r="2.7" fill="#4a3a2a"/><circle cx="39" cy="29.5" r="2.7" fill="#4a3a2a"/>
  <circle cx="25.9" cy="28.6" r=".95" fill="#fff"/><circle cx="39.9" cy="28.6" r=".95" fill="#fff"/>
  <ellipse cx="30.5" cy="43.5" rx="10.5" ry="6.6" fill="#fbc3cf" stroke="#4a3a2a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  <ellipse cx="27" cy="43.8" rx="1.6" ry="2.2" fill="#8a4f5c"/><ellipse cx="34" cy="43.8" rx="1.6" ry="2.2" fill="#8a4f5c"/>
</g>`;

export function Logo({ className }: { className?: string }) {
  return <svg className={clsx('logo', className)} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: LOGO_MARK }} />;
}
