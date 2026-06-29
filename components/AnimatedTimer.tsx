'use client';

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function AnimatedTimer() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setTime(`${hours}:${minutes}:${seconds}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) {
    // Initial empty state for SSR to avoid hydration mismatch
    return <div className="h-[1em] w-full" />;
  }

  return (
    <div className="flex text-[12vw] sm:text-[14vw] font-medium tracking-tighter leading-none tabular-nums text-white overflow-hidden py-2 px-4 select-none">
      {time.split('').map((char, index) => (
        <Digit key={`${index}`} char={char} />
      ))}
    </div>
  );
}

function Digit({ char }: { char: string }) {
  const [current, setCurrent] = useState(char);
  const [previous, setPrevious] = useState<string | null>(null);
  
  const currentRef = useRef<HTMLSpanElement>(null);
  const previousRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (char !== current) {
      setPrevious(current);
      setCurrent(char);
    }
  }, [char, current]);

  useEffect(() => {
    if (previous !== null && previousRef.current && currentRef.current) {
      const tl = gsap.timeline();
      
      // Animate old digit out (upwards)
      tl.fromTo(
        previousRef.current,
        { y: '0%', opacity: 1, scale: 1 },
        { y: '-100%', opacity: 0, scale: 0.9, duration: 0.8, ease: 'power4.out' },
        0
      );

      // Animate new digit in (from bottom)
      tl.fromTo(
        currentRef.current,
        { y: '100%', opacity: 0, scale: 0.9 },
        { y: '0%', opacity: 1, scale: 1, duration: 0.8, ease: 'power4.out' },
        0
      );
    }
  }, [current, previous]);

  if (char === ':') {
    return <span className="mx-1 sm:mx-2 text-zinc-600 font-light flex items-center justify-center -translate-y-[8%]">:</span>;
  }

  return (
    <div className="relative overflow-hidden h-[1.1em] w-[0.65em] flex justify-center">
      {/* Current Digit */}
      <span
        ref={currentRef}
        className="absolute inset-0 flex items-center justify-center"
      >
        {current}
      </span>
      
      {/* Previous Digit (only shown during transition) */}
      {previous !== null && (
        <span
          ref={previousRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          {previous}
        </span>
      )}
    </div>
  );
}
