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
          background: '#ffffff',
          color: '#0a0a0a',
          padding: '64px',
          border: '1px solid #e4e4e4',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              background: '#0a0a0a',
              color: '#ffffff',
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            PH
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 16,
              letterSpacing: 6,
              color: '#6b6b6b',
            }}
          >
            PARVEZHOSSAINME.COM
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: -5,
              lineHeight: 0.92,
            }}
          >
            MD PARVEZ
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: -5,
              lineHeight: 0.92,
              color: '#9a9a9a',
            }}
          >
            HOSSAIN
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              fontSize: 24,
              color: '#3d3d3d',
            }}
          >
            Computer Science · Data Science · AI/ML · Full-Stack
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #e4e4e4',
            paddingTop: 20,
            fontSize: 18,
            color: '#6b6b6b',
          }}
        >
          <span>Computer Science &amp; Engineering Graduate</span>
          <span>Portfolio / Resume</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
