import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  as?: 'button' | 'a';
  href?: string;
}

export function MagneticButton({ children, className = '', as: Component = 'button', href, ...props }: MagneticButtonProps) {
  const magnetic = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  useEffect(() => {
    const el = magnetic.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(el, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = el.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * 0.2);
      yTo(y * 0.2);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (Component === 'a') {
    return (
      <a ref={magnetic as React.RefObject<HTMLAnchorElement>} href={href} className={className} {...(props as any)}>
        {children}
      </a>
    );
  }

  return (
    <button ref={magnetic as React.RefObject<HTMLButtonElement>} className={className} {...props}>
      {children}
    </button>
  );
}
