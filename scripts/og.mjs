// Membuat public/og-v2.png (1200x630) untuk pratinjau tautan di WhatsApp/sosmed.
import sharp from 'sharp';
let stars = '';
let s = 3;
const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
for (let i = 0; i < 260; i++) stars += `<circle cx="${r() * 1200}" cy="${r() * 630}" r="${r() * 1.6 + 0.3}" fill="#fff" opacity="${r() * 0.7 + 0.2}"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><radialGradient id="g" cx="0.82" cy="0.5" r="0.6"><stop offset="0" stop-color="#fff4d6"/><stop offset=".08" stop-color="#f5d27a" stop-opacity=".7"/><stop offset=".3" stop-color="#ff8a7a" stop-opacity=".2"/><stop offset=".6" stop-color="#6f5aff" stop-opacity=".06"/><stop offset="1" stop-color="#05060d" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#05060d"/>${stars}<rect width="1200" height="630" fill="url(#g)"/>
<text x="80" y="150" font-family="DejaVu Sans, sans-serif" font-size="26" letter-spacing="6" fill="#f5d27a">SEJARAH BESAR</text>
<text font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="68" fill="#eef0fa"><tspan x="80" y="270">Dari Big Bang</tspan><tspan x="80" y="355">sampai kamu.</tspan></text>
<text x="80" y="450" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#b6bbd4">Kisah 13,8 miliar tahun dalam Bahasa Indonesia</text>
<text x="80" y="560" font-family="DejaVu Sans, sans-serif" font-size="22" fill="#7c82a3">sejarahbesar.com</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og-v2.png', import.meta.url).pathname);
console.log('og-v2.png ok');
