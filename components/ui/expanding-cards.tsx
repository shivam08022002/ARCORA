'use client';

import * as React from "react";
import { cn } from "@/lib/utils";
import './expanding-cards.css';

export interface CardItem {
  id: string | number;
  title: string;
  description: string;
  imgSrc: string;
  icon: React.ReactNode;
  linkHref: string;
  category?: string;
  year?: number | string;
}

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CardItem[];
  defaultActiveIndex?: number;
}

export const ExpandingCards = React.forwardRef<HTMLDivElement, ExpandingCardsProps>(
  ({ className, items, defaultActiveIndex = 0, ...props }, ref) => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(defaultActiveIndex);

    return (
      <div
        ref={ref}
        className={cn("pk-card-wrapper", className)}
        {...props}
      >
        {/* Desktop: horizontal row */}
        <div className="pk-card-desktop-row">
          {items.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className="pk-card-item"
              style={{
                flex: activeIndex === index ? '5 1 0' : '1 1 0',
                minWidth: activeIndex === index ? 0 : '52px',
              }}
              aria-label={item.title}
            >
              {/* Image */}
              <img
                src={item.imgSrc}
                alt={item.title}
                className={cn(
                  "pk-card-img",
                  activeIndex === index ? "pk-card-img-active" : "pk-card-img-inactive"
                )}
              />
              <div className="pk-card-overlay" />

              {/* Collapsed label — rotated */}
              <div
                className="pk-card-collapsed-label"
                style={{
                  opacity: activeIndex === index ? 0 : 1,
                  pointerEvents: activeIndex === index ? 'none' : 'auto',
                }}
              >
                <span className="pk-card-collapsed-text">
                  {item.title}
                </span>
              </div>

              {/* Expanded content */}
              <div
                className="pk-card-expanded-content"
                style={{
                  opacity: activeIndex === index ? 1 : 0,
                  transform: activeIndex === index ? 'translateY(0)' : 'translateY(16px)',
                  pointerEvents: activeIndex === index ? 'auto' : 'none',
                }}
              >
                {/* Icon + category */}
                <div className="pk-card-icon-row">
                  <span className="pk-card-icon-box">
                    {item.icon}
                  </span>
                  {item.category && (
                    <span className="eyebrow" style={{ color: '#D4B07B', fontSize: 10 }}>
                      {item.category}{item.year ? ` · ${item.year}` : ''}
                    </span>
                  )}
                </div>
                <h3 className="pk-card-title">
                  {item.title}
                </h3>
                <p className="pk-card-desc">
                  {item.description}
                </p>
                <a
                  href={item.linkHref}
                  className="pill-cta"
                  style={{
                    padding: '10px 24px',
                    fontSize: 11,
                    backgroundColor: '#D4B07B',
                    color: '#0D110C',
                    borderColor: '#D4B07B',
                    alignSelf: 'flex-start'
                  }}
                  onClick={e => e.stopPropagation()}
                >
                  Explore →
                </a>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile: vertical stack */}
        <div className="pk-card-mobile-stack">
          {items.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              className="pk-card-mobile-item"
              style={{
                height: activeIndex === index ? '340px' : '64px',
              }}
              aria-label={item.title}
            >
              <img
                src={item.imgSrc}
                alt={item.title}
                className={cn(
                  "pk-card-img",
                  activeIndex === index ? "pk-card-img-active" : "pk-card-img-inactive"
                )}
              />
              <div className="pk-card-overlay" />

              {/* Collapsed row */}
              <div
                className="pk-card-mobile-collapsed-row"
                style={{
                  opacity: activeIndex === index ? 0 : 1,
                  pointerEvents: activeIndex === index ? 'none' : 'auto',
                }}
              >
                <span style={{ color: '#D4B07B' }}>{item.icon}</span>
                <span className="pk-card-mobile-title">
                  {item.title}
                </span>
                <span className="pk-card-mobile-plus">+</span>
              </div>

              {/* Expanded content */}
              <div
                className="pk-card-expanded-content"
                style={{
                  opacity: activeIndex === index ? 1 : 0,
                  transform: activeIndex === index ? 'translateY(0)' : 'translateY(16px)',
                  pointerEvents: activeIndex === index ? 'auto' : 'none',
                  padding: 20
                }}
              >
                <div className="pk-card-icon-row">
                  <span className="pk-card-icon-box" style={{ padding: 4 }}>
                    {item.icon}
                  </span>
                  {item.category && (
                    <span className="eyebrow" style={{ color: '#D4B07B', fontSize: 9 }}>
                      {item.category}{item.year ? ` · ${item.year}` : ''}
                    </span>
                  )}
                </div>
                <h3 className="pk-card-title" style={{ fontSize: 20 }}>
                  {item.title}
                </h3>
                <p className="pk-card-desc">
                  {item.description}
                </p>
                <a
                  href={item.linkHref}
                  className="pill-cta"
                  style={{
                    padding: '8px 20px',
                    fontSize: 10,
                    backgroundColor: '#D4B07B',
                    color: '#0D110C',
                    borderColor: '#D4B07B',
                    alignSelf: 'flex-start'
                  }}
                  onClick={e => e.stopPropagation()}
                >
                  Explore →
                </a>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }
);

ExpandingCards.displayName = "ExpandingCards";
