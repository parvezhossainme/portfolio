import { ImageResponse } from 'next/og';

import { siteConfig } from '@/config/site.config';

export const alt = `${siteConfig.siteName} — ${siteConfig.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0a0a0f',
          color: '#e0e0e0',
          padding: '72px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            backgroundImage:
              'linear-gradient(to right, rgba(0,255,136,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,136,0.08) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 60,
              height: 60,
              background: 'rgba(0,255,136,0.12)',
              border: '2px solid #00ff88',
              color: '#00ff88',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            PH
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              letterSpacing: 8,
              color: '#00ff88',
            }}
          >
            PARVEZDEV.COM
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: 2,
              lineHeight: 1.05,
            }}
          >
            PARVEZ HOSSAIN
          </div>
          <div style={{ display: 'flex', marginTop: 18, fontSize: 30, color: '#8b8b96' }}>
            Full Stack Developer — useful &amp; delightful web experiences
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22 }}>
          <span style={{ color: '#00ff88' }}>&gt;</span>
          <span style={{ color: '#8b8b96' }}>TypeScript · React · Next.js · PostgreSQL</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
