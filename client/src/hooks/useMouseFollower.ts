import { useEffect, useRef } from "react";

/**
 * Hook para seguir o mouse com efeitos visuais
 * Implementa um cursor customizado que segue o mouse
 */

export function useMouseFollower() {
  const followerRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const follower = followerRef.current;
    if (!follower) return;

    // Create follower element if it doesn't exist
    if (!document.getElementById("mouse-follower")) {
      const div = document.createElement("div");
      div.id = "mouse-follower";
      div.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #00d9ff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 10px #00d9ff;
        display: none;
      `;
      document.body.appendChild(div);
    }

    const followerElement = document.getElementById("mouse-follower") as HTMLDivElement;

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      followerElement.style.display = "block";
    };

    const handleMouseLeave = () => {
      followerElement.style.display = "none";
    };

    const animate = () => {
      // Smooth follow effect
      positionRef.current.x += (targetRef.current.x - positionRef.current.x) * 0.2;
      positionRef.current.y += (targetRef.current.y - positionRef.current.y) * 0.2;

      const followerElement = document.getElementById("mouse-follower") as HTMLDivElement;
      if (followerElement) {
        followerElement.style.left = `${positionRef.current.x - 10}px`;
        followerElement.style.top = `${positionRef.current.y - 10}px`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return followerRef;
}
