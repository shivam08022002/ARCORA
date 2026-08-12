'use client';

import { useState, useEffect } from 'react';

interface Chapter {
  id: string;
  label: string;
}

interface ChapterNavProps {
  chapters: Chapter[];
}

export default function ChapterNav({ chapters }: ChapterNavProps) {
  const [activeChapter, setActiveChapter] = useState<string>(chapters[0]?.id || '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;

      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveChapter(chapters[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapters]);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <nav className="chapter-nav" aria-label="Chapter navigation">
      {chapters.map((chapter, idx) => {
        const isActive = activeChapter === chapter.id;
        return (
          <button
            key={chapter.id}
            onClick={() => scrollToChapter(chapter.id)}
            className={`chapter-nav-item ${isActive ? 'active font-bold border-r-2 border-black pr-2' : ''}`}
          >
            <span className="opacity-40 mr-1.5 font-mono text-[9px]">0{idx + 1}</span>
            <span>{chapter.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
