export function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-sm font-bold uppercase tracking-[0.24em] text-white">
        LS
      </div>
      <div>
        <p className="font-display text-xl leading-none text-ink">LandScope</p>
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Estimator shell</p>
      </div>
    </div>
  );
}
