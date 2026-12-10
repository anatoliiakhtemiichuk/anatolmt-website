import { ImageResponse } from 'next/og';

export const size = { width: 48, height: 48 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#2563EB',
          borderRadius: 10,
          color: '#FFFFFF',
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: 0,
          WebkitTextStroke: '1px #FFFFFF',
        }}
      >
        M&amp;T
      </div>
    ),
    size
  );
}
