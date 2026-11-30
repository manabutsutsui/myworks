type PlaceholderProps = {
  label: string;
  className?: string;
  dark?: boolean;
};

export function Placeholder({ label, className = "", dark = false }: PlaceholderProps) {
  const tone = dark ? "placeholder-stripes-dark bg-ink text-white/60" : "placeholder-stripes bg-[#d9d4ca] text-ink/50";

  return (
    <div role="img" aria-label={`${label}（ダミー画像）`} className={`flex items-center justify-center ${tone} ${className}`}>
      <span className="text-[10px] font-bold tracking-[0.3em] uppercase">{label}</span>
    </div>
  );
}
