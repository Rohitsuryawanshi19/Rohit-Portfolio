import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

async function getSiteHost() {
  const siteConfigPath = path.join(rootDir, 'src', 'config', 'site.ts');
  const source = await readFile(siteConfigPath, 'utf8');
  const match = source.match(/SITE_URL\s*=\s*['"]([^'"]+)['"]/);
  if (!match) {
    return 'rohit-portfolio-sable.vercel.app';
  }
  return new URL(match[1]).host;
}

function buildOgSvg(siteHost) {
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#09090b" />
      <stop offset="55%" stop-color="#0d0b1a" />
      <stop offset="100%" stop-color="#090d16" />
    </linearGradient>
    <radialGradient id="purpleGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(220 130) rotate(45) scale(460)">
      <stop offset="0%" stop-color="#a855f7" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#a855f7" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="blueGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1000 520) rotate(45) scale(480)">
      <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.30" />
      <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="accentGrad" x1="88" y1="230" x2="960" y2="350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#c084fc" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#3b82f6" />
    </linearGradient>
    <linearGradient id="cardBorder" x1="48" y1="48" x2="1152" y2="582" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#a855f7" stop-opacity="0.45" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.45" />
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1" />
    </pattern>
  </defs>

  <!-- Base & Glows -->
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect width="1200" height="630" fill="url(#grid)" />
  <rect width="1200" height="630" fill="url(#purpleGlow)" />
  <rect width="1200" height="630" fill="url(#blueGlow)" />

  <!-- Glass Card -->
  <rect x="48" y="48" width="1104" height="534" rx="28" fill="#ffffff" fill-opacity="0.03" stroke="url(#cardBorder)" stroke-width="1.5" />

  <!-- Top Row: Monogram + Role Pill + Domain -->
  <g transform="translate(88, 96)">
    <rect x="0" y="0" width="54" height="54" rx="14" fill="#09090b" stroke="url(#accentGrad)" stroke-width="2" />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M 16 14 H 29 A 8 8 0 0 1 30.5 29.8 L 38.5 40 H 31.8 L 24.5 30 H 22 V 40 H 16 V 14 Z M 22 19.2 V 24.8 H 28.8 A 2.8 2.8 0 0 0 28.8 19.2 H 22 Z"
      fill="url(#accentGrad)"
    />

    <rect x="74" y="7" width="320" height="40" rx="20" fill="#a855f7" fill-opacity="0.12" stroke="#a855f7" stroke-opacity="0.35" stroke-width="1" />
    <text x="234" y="33" text-anchor="middle" fill="#d8b4fe" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="16" font-weight="600" letter-spacing="0.6">
      FULL-STACK &amp; AI/ML ENGINEER
    </text>

    <text x="1024" y="33" text-anchor="end" fill="#94a3b8" font-family="Consolas, Space Mono, monospace" font-size="18">
      ${siteHost}
    </text>
  </g>

  <!-- Main Heading -->
  <text x="88" y="268" fill="#fafafa" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="72" font-weight="800" letter-spacing="-1.5">
    Rohit <tspan fill="url(#accentGrad)">Suryawanshi</tspan>
  </text>

  <!-- Tagline -->
  <text x="88" y="332" fill="#cbd5e1" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="27" font-weight="400">
    Building real-time AI/ML systems and full-stack platforms · VIT (2027)
  </text>

  <!-- Gradient Divider -->
  <rect x="88" y="376" width="140" height="4" rx="2" fill="url(#accentGrad)" />

  <!-- Stat Chips -->
  <g transform="translate(88, 430)">
    <!-- Chip 1 -->
    <rect x="0" y="0" width="318" height="92" rx="18" fill="#ffffff" fill-opacity="0.045" stroke="#a855f7" stroke-opacity="0.35" stroke-width="1.2" />
    <circle cx="28" cy="34" r="6" fill="#a855f7" />
    <text x="46" y="42" fill="#ffffff" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="26" font-weight="700">99.11% accuracy</text>
    <text x="28" y="72" fill="#94a3b8" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="17">Sign language recognizer</text>

    <!-- Chip 2 -->
    <rect x="342" y="0" width="278" height="92" rx="18" fill="#ffffff" fill-opacity="0.045" stroke="#6366f1" stroke-opacity="0.35" stroke-width="1.2" />
    <circle cx="370" cy="34" r="6" fill="#6366f1" />
    <text x="388" y="42" fill="#ffffff" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="26" font-weight="700">5 portals</text>
    <text x="370" y="72" fill="#94a3b8" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="17">Healthcare platform</text>

    <!-- Chip 3 -->
    <rect x="644" y="0" width="380" height="92" rx="18" fill="#ffffff" fill-opacity="0.045" stroke="#3b82f6" stroke-opacity="0.35" stroke-width="1.2" />
    <circle cx="672" cy="34" r="6" fill="#3b82f6" />
    <text x="690" y="42" fill="#ffffff" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="26" font-weight="700">4-lane adaptive signals</text>
    <text x="672" y="72" fill="#94a3b8" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="17">Intelligent traffic system</text>
  </g>
</svg>
`.trim();
}

async function main() {
  const siteHost = await getSiteHost();

  const faviconPath = path.join(publicDir, 'favicon.svg');
  const appleTouchIconPath = path.join(publicDir, 'apple-touch-icon.png');
  const ogImagePath = path.join(publicDir, 'og-image.png');

  const faviconSvg = await readFile(faviconPath);
  await sharp(faviconSvg)
    .resize(180, 180)
    .png({ compressionLevel: 9 })
    .toFile(appleTouchIconPath);

  const ogSvg = Buffer.from(buildOgSvg(siteHost));
  const ogBuffer = await sharp(ogSvg)
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toBuffer();

  await writeFile(ogImagePath, ogBuffer);

  console.log(`Generated ${path.relative(rootDir, appleTouchIconPath)} (180x180)`);
  console.log(`Generated ${path.relative(rootDir, ogImagePath)} (1200x630)`);
}

main().catch((err) => {
  console.error('Failed to generate OG/icon assets:', err);
  process.exit(1);
});
