import { ImageResponse } from 'next/og';

export const alt =
  'DataDarpan — Outsourced MIS & Business Intelligence Partner for Indian SMBs';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#10233F',
          color: '#FFFFFF',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                backgroundColor: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              D
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
                DataDarpan
              </span>
              <span style={{ fontSize: '15px', color: '#14B8A6' }}>
                A Suraj Automation Brand
              </span>
            </div>
          </div>
          <div style={{ fontSize: '16px', color: '#CBD5E1' }}>
            India · Outsourced MIS &amp; BI
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '54px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#FFFFFF',
            }}
          >
            Your Business Needs an MIS Department. We Can Be Yours.
          </div>
          <div style={{ fontSize: '24px', color: '#CBD5E1', lineHeight: 1.45 }}>
            MIS Reporting · Data Analytics · Excel &amp; Google Sheets Automation · Power BI Dashboards
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.16)',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#94A3B8',
          }}
        >
          <span style={{ color: '#14B8A6', fontWeight: 600 }}>
            Monthly Plans Starting at ₹4,999/month
          </span>
          <span>External MIS &amp; Business Intelligence Department</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
