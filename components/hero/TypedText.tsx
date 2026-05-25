"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";

interface TypedTextProps {
  strings: string[];
  className?: string;
}

export default function TypedText({ strings, className }: TypedTextProps) {
  const elRef = useRef<HTMLSpanElement>(null);
  const typedRef = useRef<Typed | null>(null);

  useEffect(() => {
    if (!elRef.current) return;
    typedRef.current = new Typed(elRef.current, {
      strings,
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1800,
      loop: true,
      cursorChar: "_",
    });
    return () => typedRef.current?.destroy();
  }, [strings]);

  return <span ref={elRef} className={className} />;
}
