"use client";

import React, { useRef, useEffect, useMemo } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export interface StyleValueRange {
  from: number;
  to: number;
}

export interface TextCursorProximityProps {
  children: string;
  className?: string;
  containerRef: React.RefObject<HTMLElement | null>;
  radius?: number;
  falloff?: "linear" | "exponential" | "gaussian";
  styles?: {
    scale?: StyleValueRange;
    translateY?: StyleValueRange;
    opacity?: StyleValueRange;
    rotate?: StyleValueRange;
    [key: string]: StyleValueRange | undefined;
  };
  onClick?: () => void;
}

interface LetterProps {
  char: string;
  containerRef: React.RefObject<HTMLElement | null>;
  radius: number;
  falloff: "linear" | "exponential" | "gaussian";
  styles?: TextCursorProximityProps["styles"];
}

function ProximityLetter({
  char,
  containerRef,
  radius,
  falloff,
  styles,
}: LetterProps) {
  const letterRef = useRef<HTMLSpanElement>(null);

  // Motion values for smooth property manipulation
  const scaleValue = useMotionValue(styles?.scale?.from ?? 1);
  const translateYValue = useMotionValue(styles?.translateY?.from ?? 0);
  const opacityValue = useMotionValue(styles?.opacity?.from ?? 1);
  const rotateValue = useMotionValue(styles?.rotate?.from ?? 0);

  // Fluid spring physics config
  const springConfig = { damping: 20, stiffness: 220, mass: 0.4 };
  const scale = useSpring(scaleValue, springConfig);
  const translateY = useSpring(translateYValue, springConfig);
  const opacity = useSpring(opacityValue, springConfig);
  const rotate = useSpring(rotateValue, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!letterRef.current || !containerRef.current) return;

      const rect = letterRef.current.getBoundingClientRect();
      const charCenterX = rect.left + rect.width / 2;
      const charCenterY = rect.top + rect.height / 2;

      const dist = Math.hypot(e.clientX - charCenterX, e.clientY - charCenterY);

      let proximity = 0;
      if (dist < radius) {
        proximity = 1 - dist / radius;
        if (falloff === "exponential") {
          proximity = Math.pow(proximity, 2);
        } else if (falloff === "gaussian") {
          proximity = Math.exp(-Math.pow(dist / (radius / 2), 2));
        }
      }

      if (styles?.scale) {
        const val =
          styles.scale.from + (styles.scale.to - styles.scale.from) * proximity;
        scaleValue.set(val);
      }

      if (styles?.translateY) {
        const val =
          styles.translateY.from +
          (styles.translateY.to - styles.translateY.from) * proximity;
        translateYValue.set(val);
      }

      if (styles?.opacity) {
        const val =
          styles.opacity.from +
          (styles.opacity.to - styles.opacity.from) * proximity;
        opacityValue.set(val);
      }

      if (styles?.rotate) {
        const val =
          styles.rotate.from +
          (styles.rotate.to - styles.rotate.from) * proximity;
        rotateValue.set(val);
      }
    };

    const handleMouseLeave = () => {
      if (styles?.scale) scaleValue.set(styles.scale.from);
      if (styles?.translateY) translateYValue.set(styles.translateY.from);
      if (styles?.opacity) opacityValue.set(styles.opacity.from);
      if (styles?.rotate) rotateValue.set(styles.rotate.from);
    };

    window.addEventListener("mousemove", handleMouseMove);
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (container) {
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [containerRef, radius, falloff, styles, scaleValue, translateYValue, opacityValue, rotateValue]);

  return (
    <motion.span
      ref={letterRef}
      className="text-proximity-char"
      style={{
        scale,
        y: translateY,
        opacity,
        rotate,
        transformOrigin: "center center",
        willChange: "transform",
      }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

export function TextCursorProximity({
  children,
  className = "",
  containerRef,
  radius = 60,
  falloff = "linear",
  styles,
  onClick,
}: TextCursorProximityProps) {
  const words = useMemo(() => {
    if (typeof children !== "string") return [];
    return children.split(" ");
  }, [children]);

  return (
    <span
      className={`text-proximity-container ${className}`.trim()}
      onClick={onClick}
    >
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="text-proximity-word">
          {word.split("").map((char, charIdx) => (
            <ProximityLetter
              key={`${wordIdx}-${charIdx}`}
              char={char}
              containerRef={containerRef}
              radius={radius}
              falloff={falloff}
              styles={styles}
            />
          ))}
          {wordIdx < words.length - 1 && (
            <span className="text-proximity-space">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  );
}

export default TextCursorProximity;
