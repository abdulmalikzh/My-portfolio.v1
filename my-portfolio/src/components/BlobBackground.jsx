import React from 'react';

const BLOBS = [
  { color: '#1e40af', width: 600, height: 600, top: '-100px', right: '-100px', left: 'auto' }, // Deep Royal Blue - top-right
  { color: '#7e22ce', width: 600, height: 600, top: '40%', left: '-150px' }, // Electric Purple - middle-left
  { color: '#be185d', width: 600, height: 600, bottom: '-150px', right: '20%', top: 'auto', left: 'auto' }, // Soft Magenta - bottom-right
];

const BlobBackground = () => (
  <div
    aria-hidden="true"
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,
      overflow: 'hidden',
      pointerEvents: 'none',
      backgroundColor: '#06070E',
    }}
  >
    {BLOBS.map((b, i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          top: b.top,
          left: b.left,
          right: b.right,
          bottom: b.bottom,
          width: b.width,
          height: b.height,
          borderRadius: '50%',
          background: b.color,
          opacity: 0.18,
          filter: 'blur(110px)',
        }}
      />
    ))}
  </div>
);

export default React.memo(BlobBackground);

