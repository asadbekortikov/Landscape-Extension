interface ConfigPillsProps {
  mapboxReady: boolean;
  supabaseReady: boolean;
}

export function ConfigPills({ mapboxReady, supabaseReady }: ConfigPillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <span className={`surface-chip ${mapboxReady ? "border-accent/30 bg-accentSoft text-ink" : "border-warning/30 bg-warning/10 text-ink"}`}>
        {mapboxReady ? "Mapbox ready" : "Mapbox missing"}
      </span>
      <span className={`surface-chip ${supabaseReady ? "border-accent/30 bg-accentSoft text-ink" : "border-warning/30 bg-warning/10 text-ink"}`}>
        {supabaseReady ? "Supabase ready" : "Supabase missing"}
      </span>
    </div>
  );
}
