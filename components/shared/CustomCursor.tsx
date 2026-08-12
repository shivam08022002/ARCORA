'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on desktop
    if (window.innerWidth < 1024) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;

      // Dot follows instantly
      gsap.to(dotRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.1,
        ease: 'power2.out',
      });

      // Ring trails smoothly
      gsap.to(ringRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.35,
        ease: 'power3.out',
      });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest('a, button, input, select, textarea, [data-cursor]');
      
      if (hoverable) {
        setIsHovered(true);
        const textAttr = hoverable.getAttribute('data-cursor-text');
        setCursorText(textAttr || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Central Cursor Dot */}
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{ opacity: isHovered ? 0 : 1 }}
      />

      {/* Trailing Ring */}
      <div
        ref={ringRef}
        className={`custom-cursor-ring flex items-center justify-center ${
          isHovered ? 'active' : ''
        }`}
      >
        {cursorText && (
          <span className="custom-cursor-text">{cursorText}</span>
        )}
      </div>
    </>
  );
}
