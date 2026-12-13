import { type ReactNode } from "react";

export function RevealMask({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div data-scroll-kind="reveal">
        {children}
      </div>
    </div>
  );
}

export function SceneSlide({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  className?: string;
}) {
  return (
    <div
      data-scroll-kind="slide"
      data-scroll-direction={direction === "up" ? undefined : direction}
      className={className}
    >
      {children}
    </div>
  );
}

export function ParallaxFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  strength = 48,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        data-scroll-kind="parallax"
        data-scroll-strength={strength}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function SceneExpand({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-scroll-kind="expand"
      className={`origin-center ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollTimelineLine({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative w-px bg-border ${className}`}>
      <div
        data-scroll-kind="line"
        className="h-full w-full origin-top bg-cobalt"
      />
    </div>
  );
}