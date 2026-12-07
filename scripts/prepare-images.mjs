// Regenerates optimized portrait images from src/assets/source/sachin-photo.*
// Usage: npm run images
import sharp from 'sharp';
import { readdirSync } from 'node:fs';

const srcDir = 'src/assets/source';
const file = readdirSync(srcDir).find((f) => f.startsWith('sachin-photo'));
if (!file) throw new Error('Put your photo at src/assets/source/sachin-photo.(jpg|png|webp)');
const input = `${srcDir}/${file}`;
const meta = await sharp(input).metadata();
console.log('source', meta.width, 'x', meta.height);

// Crop box tuned for the supplied photo (head & shoulders, 4:5). Adjust if you swap the photo.
const crop = { left: 40, top: 300, width: 840, height: 1050 };
const base = () => sharp(input).extract(crop).modulate({ saturation: 0.92 });

await base().resize(800, 1000).webp({ quality: 82 }).toFile('public/images/portrait-800.webp');
await base().resize(480, 600).webp({ quality: 80 }).toFile('public/images/portrait-480.webp');
await base().resize(800, 1000).jpeg({ quality: 82, mozjpeg: true }).toFile('public/images/portrait-800.jpg');

// Open Graph card: portrait on the right of a dark canvas
const og = await base().resize(504, 630).jpeg().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0e0d0b' } })
  .composite([
    { input: og, left: 696, top: 0 },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <rect x="64" y="64" width="40" height="4" fill="#e9b13b"/>
        <text x="64" y="250" font-family="Georgia, serif" font-size="84" fill="#efe9dd">Sachin Panchal</text>
        <text x="64" y="320" font-family="Arial, sans-serif" font-size="30" fill="#a8a196">Web Developer · Shopify · React · AI workflows</text>
        <text x="64" y="560" font-family="monospace" font-size="22" fill="#e9b13b">Gandhinagar, Gujarat — India</text>
      </svg>`),
      left: 0,
      top: 0,
    },
  ])
  .jpeg({ quality: 85 })
  .toFile('public/images/og-card.jpg');
console.log('done');
