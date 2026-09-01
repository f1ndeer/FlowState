import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GsapReveal({ children, direction = "up", delay = 0, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const yOffset = direction === "up" ? 50 : direction === "down" ? -50 : 0;
    const xOffset = direction === "left" ? 50 : direction === "right" ? -50 : 0;

    gsap.fromTo(element, 
      { opacity: 0, y: yOffset, x: xOffset, scale: 0.95 },
      {
        opacity: 1, y: 0, x: 0, scale: 1,
        duration: 0.8, delay: delay, ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%", 
          end: "bottom 15%",
          toggleActions: "play reverse play reverse",
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [direction, delay]);

  return <div ref={ref} style={{ ...style }}>{children}</div>;
}