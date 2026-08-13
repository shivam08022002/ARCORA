"use client";
import { useRef } from "react";
import { TextCursorProximity } from "@/components/ui/m-text-cursor-proximity-1-utils/text-cursor-proximity";
import "@/components/ui/m-text-cursor-proximity-1.css";

export default function TextCursorProximityScale() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="tcp-scale-container"
      ref={containerRef}
    >
      <p className="tcp-caption">Hover to scale letters</p>
      <TextCursorProximity
        className="tcp-heading"
        containerRef={containerRef}
        radius={60}
        styles={{ scale: { from: 1, to: 1.6 } }}
      >
        Move cursor here
      </TextCursorProximity>
    </div>
  );
}
