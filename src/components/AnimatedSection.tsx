import { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-left" | "fade-right" | "scale" | "blur";
  delay?: number;
  /** Legal / content pages: no hidden-until-scroll (avoids blank screen on mobile) */
  instant?: boolean;
}

export function AnimatedSection({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  instant = false,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation({
    threshold: instant ? 0 : 0.1,
    rootMargin: instant ? "0px 0px 40% 0px" : "0px",
  });
  const show = instant || isVisible;

  const animationClasses = {
    "fade-up": "translate-y-12 opacity-0",
    "fade-left": "translate-x-12 opacity-0",
    "fade-right": "-translate-x-12 opacity-0",
    scale: "scale-95 opacity-0",
    blur: "opacity-0 blur-sm",
  };

  const visibleClasses = "translate-y-0 translate-x-0 scale-100 opacity-100 blur-0";

  return (
    <div
      ref={ref}
      className={cn(
        instant ? "transition-none" : "transition-all duration-700 ease-out",
        show ? visibleClasses : animationClasses[animation],
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
