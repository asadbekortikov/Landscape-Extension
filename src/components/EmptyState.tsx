interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-line bg-background/70 p-5">
      <p className="mb-2 text-sm font-semibold text-ink">{title}</p>
      <p className="text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}
