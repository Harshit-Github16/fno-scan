'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function FadeIn({ children, delay = 0, duration = 0.5, direction = 'up' }) {
  const elementRef = useRef(null);

  useEffect(() => {
    if (!elementRef.current) return;

    let yVal = 0;
    let xVal = 0;

    if (direction === 'up') yVal = 20;
    if (direction === 'down') yVal = -20;
    if (direction === 'left') xVal = 20;
    if (direction === 'right') xVal = -20;

    gsap.fromTo(
      elementRef.current,
      { 
        opacity: 0, 
        y: yVal,
        x: xVal
      },
      { 
        opacity: 1, 
        y: 0,
        x: 0,
        duration: duration,
        delay: delay,
        ease: 'power3.out'
      }
    );
  }, [delay, duration, direction]);

  return (
    <div ref={elementRef} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
