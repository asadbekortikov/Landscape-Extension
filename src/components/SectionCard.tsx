import type { PropsWithChildren, ReactNode } from "react";

interface SectionCardProps extends PropsWithChildren {
  title: string;
  eyebrow?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionCard({ title, eyebrow, action, className = "", children }: SectionCardProps) {
  return (
    <section className={`surface-panel p-5 ${className}`.trim()}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="space-y-1">
          {eyebrow ? <p className="text-xs uppercase tracking-[0.22em] text-muted">{eyebrow}</p> : null}
          <h2 className="text-lg text-ink">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
