'use client';

import { useEffect, useState } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  // Step 1: Count progress from 0 to 100
  useEffect(() => {
    // Run every 25ms → 100 steps × 25ms = 2500ms total (2.5 seconds)
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer); // stop counting
          return 100;
        }
        return prev + 1;
      });
    }, 25);

    return () => clearInterval(timer); // cleanup on unmount
  }, []);

  // Step 2: When progress hits 100, start exit animation then call onComplete
  useEffect(() => {
    if (progress === 100) {
      setIsExiting(true);               // triggers CSS slide-up animation
      setTimeout(onComplete, 1000);     // wait for animation to finish
    }
  }, [progress, onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        backgroundColor: 'black',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        /* Slide up when exiting */
        transform: isExiting ? 'translateY(-100%)' : 'translateY(0)',
        transition: isExiting ? 'transform 1s ease-in-out' : 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '48px',
          width: '200px',
        }}
      >
        {/* Progress number */}
        <div
          style={{
            fontSize: '64px',
            fontWeight: 300,
            letterSpacing: '-2px',
            opacity: isExiting ? 0 : 1,
            transform: isExiting ? 'translateY(-20px)' : 'translateY(0)',
            transition: 'opacity 0.5s ease, transform 0.5s ease',
          }}
        >
          {progress}
          <span style={{ color: '#52525b', fontSize: '48px' }}>%</span>
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: '1px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              backgroundColor: 'white',
              width: `${progress}%`,
              transition: 'width 0.05s linear',
              opacity: isExiting ? 0 : 1,
            }}
          />
        </div>
      </div>
    </div>
  );
}