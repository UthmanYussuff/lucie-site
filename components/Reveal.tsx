"use client";

import { CSSProperties, ElementType, ReactNode, useRef } from "react";
import { cx } from "@/lib/motion";
import { useInView } from "@/lib/useInView";

/** Fades and lifts its content in the first time it scrolls into view. */
export default function Reveal({
  as: Tag = "div",
  className,
  delay,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, 0.2, true);
  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}s` } : undefined;
  return (
    <Tag ref={ref} className={cx(className, "rev", seen && "in")} style={style} {...rest}>
      {children}
    </Tag>
  );
}
