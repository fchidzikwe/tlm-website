import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Topical Logo Mats - Custom Business Entrance Mats';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1a365d 0%, #2563eb 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <h1
            style={{
              fontSize: 60,
              fontWeight: 'bold',
              color: 'white',
              textAlign: 'center',
              marginBottom: 20,
            }}
          >
            Topical Logo Mats
          </h1>
          <p
            style={{
              fontSize: 30,
              color: '#d97706',
              textAlign: 'center',
              maxWidth: 800,
            }}
          >
            Custom Business Entrance Mats That Make a Lasting Impression
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
