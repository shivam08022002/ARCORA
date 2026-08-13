'use client';

import { useState, useEffect } from 'react';
import './chapter-nav.css';

interface Chapter {
  id: string;
  label: string;
}

interface ChapterNavProps {
  chapters: Chapter[];
}

export default function ChapterNav({ chapters }: ChapterNavProps) {
  const [activeId, setActiveId] = useState(chapters[0]?.id || '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;

      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveId(chapter.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapters]);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Vertical Right Chapter Nav (Hidden on <1024px, Flex on >=1024px) */}
      <nav className="pk-cnav-desktop" aria-label="Desktop chapter navigation">
        {chapters.map((ch, i) => (
          <button
            key={ch.id}
            onClick={() => scrollToChapter(ch.id)}
            className={`pk-cnav-item ${activeId === ch.id ? 'pk-cnav-item-active' : ''}`}
            data-magnetic
          >
            <span className="pk-cnav-num">0{i + 1}</span>
            <span>{ch.label}</span>
          </button>
        ))}
      </nav>

      {/* Mobile Horizontal Bottom Floating Chapter Nav */}
      <nav className="pk-cnav-mobile" aria-label="Mobile chapter navigation">
        {chapters.map((ch, i) => (
          <button
            key={ch.id}
            onClick={() => scrollToChapter(ch.id)}
            className={`pk-cnav-mobile-item ${activeId === ch.id ? 'pk-cnav-mobile-item-active' : ''}`}
          >
            0{i + 1} {ch.label}
          </button>
        ))}
      </nav>
    </>
  );
}
