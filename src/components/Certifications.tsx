import React, { useEffect, useMemo, useRef, useState } from 'react';
import SectionHeading from './ui/SectionHeading';
import CircularGallery, { type GalleryItem } from './CircularGallery';
import { certifications, type CertificationItem } from '../data/certifications';
import { useTheme } from '../context/useTheme';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

function makeCertificateCardDataUri(
  cert: CertificationItem,
  index: number,
  isDark: boolean
): string {
  const bg1 = isDark ? '#141122' : '#ffffff';
  const bg2 = isDark ? '#0a0912' : '#f4f2fb';
  const stroke = isDark ? '#a855f7' : '#7e22ce';
  const accent2 = isDark ? '#60a5fa' : '#2563eb';
  const titleColor = isDark ? '#f8fafc' : '#13131a';
  const subColor = isDark ? '#c084fc' : '#6b21a8';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';

  const lines = wrapLines(cert.title, 20);
  const titleTspans = lines
    .map(
      (line, idx) =>
        `<tspan x="56" dy="${idx === 0 ? 0 : 48}">${escapeXml(line)}</tspan>`
    )
    .join('');

  const orgText = escapeXml(cert.org || 'Verified Credential');
  const num = String(index + 1).padStart(2, '0');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="624" height="800" viewBox="0 0 624 800">
  <defs>
    <linearGradient id="cardBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${stroke}"/>
      <stop offset="100%" stop-color="${accent2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.2" cy="0.15" r="0.7">
      <stop offset="0%" stop-color="${stroke}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${stroke}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="624" height="800" rx="32" fill="url(#cardBg)"/>
  <rect width="624" height="800" rx="32" fill="url(#glow)"/>
  <rect x="3" y="3" width="618" height="794" rx="29" fill="none" stroke="url(#rim)" stroke-opacity="0.45" stroke-width="3"/>
  <rect x="28" y="28" width="568" height="744" rx="20" fill="none" stroke="${stroke}" stroke-opacity="0.16" stroke-width="1.5"/>
  <circle cx="96" cy="108" r="34" fill="${stroke}" fill-opacity="0.14" stroke="${stroke}" stroke-opacity="0.45" stroke-width="2"/>
  <path d="M96 86l6 12 13 2-9.5 9 2.2 13L96 116l-11.7 6 2.2-13L77 100l13-2z" fill="none" stroke="${subColor}" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="568" y="118" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="24" font-weight="700" fill="${mutedColor}">#${num}</text>
  <text x="56" y="220" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" letter-spacing="3" fill="${subColor}">CERTIFICATION</text>
  <text x="56" y="295" font-family="Inter, system-ui, sans-serif" font-size="38" font-weight="700" fill="${titleColor}">${titleTspans}</text>
  <line x1="56" y1="620" x2="568" y2="620" stroke="${stroke}" stroke-opacity="0.22" stroke-width="1.5"/>
  <text x="56" y="675" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="600" fill="${subColor}">${orgText}</text>
  <text x="56" y="720" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="17" fill="${mutedColor}">${escapeXml(cert.date || 'Verified Course / Workshop')}</text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const Certifications: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, -rect.top / maxScroll));
      setScrollProgress(next);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const galleryItems: GalleryItem[] = useMemo(
    () =>
      certifications.map((cert, idx) => ({
        image: makeCertificateCardDataUri(cert, idx, isDark),
        text: cert.title,
        description: cert.org
          ? `${cert.org}${cert.date ? ` • ${cert.date}` : ''}`
          : cert.date || 'Verified technical certification',
        alt: `${cert.title}${cert.org ? ` — ${cert.org}` : ''}`,
      })),
    [isDark]
  );

  return (
    <section id="certifications" className="bg-transparent overflow-x-clip">
      <div ref={trackRef} className="relative h-[340vh]">
        <div className="sticky top-0 min-h-screen flex flex-col justify-center py-16 container mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Certifications"
            subtitle="Scroll to rotate through credentials — click any card to view its title."
            align="center"
          />

          <div className="relative w-full h-[460px] sm:h-[540px]">
            <CircularGallery
              items={galleryItems}
              bend={3}
              textColor={isDark ? '#ffffff' : '#13131a'}
              borderRadius={0.05}
              scrollEase={0.05}
              bounded
              scrollProgress={scrollProgress}
              disableWheel
              openOnClick={false}
              titleOnClickOnly
              snap={false}
              onItemClick={(item, index) => {
                console.log(item.text, index);
                const cert = certifications[index];
                if (cert?.url) {
                  window.open(cert.url, '_blank', 'noopener,noreferrer');
                }
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
