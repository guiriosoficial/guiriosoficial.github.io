import { useEffect, useRef } from "react";

/**
 * GlitchEffect Component
 * Cria um efeito de glitch cyberpunk em elementos
 */

interface GlitchEffectProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export default function GlitchEffect({
  children,
  className = "",
  intensity = 1,
}: GlitchEffectProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseEnter = () => {
      element.style.animation = `glitch ${0.3 / intensity}s infinite`;
    };

    const handleMouseLeave = () => {
      element.style.animation = "none";
    };

    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [intensity]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        position: "relative",
      }}
    >
      <style>{`
        @keyframes glitch {
          0% {
            text-shadow: 2px 0 #00d9ff, -2px 0 #b300ff;
            transform: translate(0);
          }
          20% {
            text-shadow: -2px 0 #00d9ff, 2px 0 #b300ff;
            transform: translate(-2px, 2px);
          }
          40% {
            text-shadow: -2px 0 #b300ff, 2px 0 #00d9ff;
            transform: translate(2px, -2px);
          }
          60% {
            text-shadow: 2px 0 #00d9ff, -2px 0 #b300ff;
            transform: translate(-2px, -2px);
          }
          80% {
            text-shadow: -2px 0 #b300ff, 2px 0 #00d9ff;
            transform: translate(2px, 2px);
          }
          100% {
            text-shadow: 2px 0 #00d9ff, -2px 0 #b300ff;
            transform: translate(0);
          }
        }
      `}</style>
      {children}
    </div>
  );
}
