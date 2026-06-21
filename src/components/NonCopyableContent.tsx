import type { ReactNode } from "react";

type NonCopyableContentProps = {
  children: ReactNode;
  className?: string;
};

/** Prevents text selection and copy on desktop and mobile long-press. */
export function NonCopyableContent({ children, className = "" }: NonCopyableContentProps) {
  return (
    <div
      className={`select-none ${className}`}
      style={{
        WebkitUserSelect: "none",
        userSelect: "none",
        WebkitTouchCallout: "none",
      }}
      onCopy={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}
