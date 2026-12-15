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
          background: '#0a0a0a',
          color: '#f0f0f0',
          padding: '64px',
          border: '1px solid #2a2a2a',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              fontWeight: 700,
              color: '#ff3d00',
            }}
          >
            &gt;
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 18,
              letterSpacing: 2,
              color: '#bbbbbb',
            }}
          >
            parvezhossainme
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 16,
              color: '#ff3d00',
            }}
          >
            _
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 0.92,
            }}
          >
            MD PARVEZ
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 0.92,
            }}
          >
            HOSSAIN
            <span
              style={{
                display: 'flex',
                marginLeft: 6,
                color: '#ff3d00',
              }}
            >
              _
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 30,
              fontSize: 23,
              color: '#bbbbbb',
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
            borderTop: '1px solid #2a2a2a',
            paddingTop: 20,
            fontSize: 17,
            color: '#8c8c8c',
          }}
        >
          <span>
            <span style={{ color: '#ff3d00' }}>{'//'}</span> Computer Science &amp;
            Engineering Graduate
          </span>
          <span>parvezhossainme.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
