// Builds optimized portrait assets and social image from public/assets/portfolioPic.png
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const SOURCE = `${OUT}/portfolioPic.png`;

if (!existsSync(SOURCE)) {
  console.error(`Source image not found: ${SOURCE}`);
  process.exit(1);
}

const srcImg = sharp(SOURCE);
const meta = await srcImg.metadata();
console.log(`Source image loaded: ${meta.width}x${meta.height}, format: ${meta.format}`);

// Generate responsive WebP versions
for (const w of [1100, 720, 420]) {
  await sharp(SOURCE)
    .resize({ width: w, withoutEnlargement: true })
    .webp({ quality: 92, alphaQuality: 95 })
    .toFile(`${OUT}/portrait-${w}.webp`);
  console.log(`Generated ${OUT}/portrait-${w}.webp`);
}

// Generate Social Share Image (1200x630) with portrait cutout and branding
const portraitHeight = 580;
const portraitForOg = await sharp(SOURCE)
  .resize({ height: portraitHeight, withoutEnlargement: true })
  .png()
  .toBuffer();

await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 4,
    background: '#07070a',
  },
})
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="g" cx="75%" cy="45%" r="48%">
            <stop offset="0%" stop-color="#e5132b" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#e5132b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    {
      input: portraitForOg,
      gravity: 'southeast',
    },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="270" font-family="Impact, 'Arial Narrow', sans-serif" font-size="112" fill="#f4f1ec" letter-spacing="4">SAI CHARAN</text>
        <text x="78" y="324" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="380" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="4">FULL-STACK DEVELOPER • AI APPLICATIONS • VIDEO EDITOR</text>
        <text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="500" font-size="15" fill="#6d6c75" letter-spacing="2">AMRITA VISHWA VIDYAPEETHAM • FREELANCE &amp; CONTRACT</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 90 })
  .toFile(`${OUT}/og-image.jpg`);

console.log('og-image.jpg generated successfully');
console.log('All portrait assets built successfully from portfolioPic.png');
