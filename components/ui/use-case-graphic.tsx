export function UseCaseGraphic({ slug }: { slug: string }) {
  switch (slug) {
    case "living-together":
      return (
        <div className="flex w-55 flex-col gap-3">
          <div className="rounded-2xl border border-line bg-card p-4 shadow-card">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-leaf/15 text-lg">🏠</div>
              <div>
                <div className="text-sm font-bold text-ink">Our Home</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-faint">Shared space</div>
              </div>
            </div>
            <div className="flex -space-x-2">
              <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-ember text-[10px] font-bold text-white">Y</div>
              <div className="z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-rose text-[10px] font-bold text-white">S</div>
              <div className="z-30 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-raise text-[10px] font-bold text-faint">♥</div>
            </div>
          </div>
        </div>
      );
    case "newlyweds":
      return (
        <div className="flex w-60 flex-col gap-2">
          <div className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 shadow-card">
            <div className="h-5 w-5 shrink-0 rounded-md border-2 border-line-strong" />
            <span className="flex-1 text-xs font-bold text-ink">Book venue visit</span>
            <span className="text-[10px] font-bold text-faint">💍</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 opacity-70 shadow-card">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-rose text-[10px] text-white">✓</div>
            <span className="flex-1 text-xs font-bold text-faint line-through">Thank-you notes</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 opacity-50 shadow-card">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-rose text-[10px] text-white">✓</div>
            <span className="flex-1 text-xs font-bold text-faint line-through">Change address</span>
          </div>
        </div>
      );
    case "long-distance":
      return (
        <div className="flex items-center gap-4">
          <div className="w-27 rounded-2xl border border-line bg-card p-4 text-center shadow-card">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-sky">NYC</div>
            <div className="font-display text-xl font-semibold text-ink">
              8:00<span className="block pt-0.5 text-xs uppercase text-faint">PM</span>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="h-1.5 w-1.5 rounded-full bg-ember/30" />
            <div className="h-1.5 w-1.5 rounded-full bg-ember/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-ember" />
          </div>
          <div className="w-27 rounded-2xl border border-line bg-card p-4 text-center shadow-card">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-ember">LON</div>
            <div className="font-display text-xl font-semibold text-ink">
              1:00<span className="block pt-0.5 text-xs uppercase text-faint">AM</span>
            </div>
          </div>
        </div>
      );
    case "busy-couples":
      return (
        <div className="w-60 rounded-2xl border border-line bg-card p-4 shadow-card">
          <div className="mb-3 flex gap-2 border-b border-line pb-2">
            <div className="flex-1 text-center text-[10px] font-bold text-faint">MON</div>
            <div className="flex-1 text-center text-[10px] font-bold text-ink">TUE</div>
            <div className="flex-1 text-center text-[10px] font-bold text-faint">WED</div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col gap-1.5">
              <div className="h-6 rounded bg-raise" />
              <div className="h-12 rounded border border-ember/30 bg-ember/15" />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="h-10 rounded border border-sky/30 bg-sky/15" />
              <div className="flex h-8 items-center justify-center rounded border border-leaf/30 bg-leaf/15">
                <span className="text-[10px] font-bold text-leaf">Us</span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="h-8 rounded bg-raise" />
              <div className="h-10 rounded border border-honey/30 bg-honey/15" />
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}
