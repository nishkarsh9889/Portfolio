export default function TechChip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-line bg-bg-elev px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-text hover:bg-accent/[0.06] hover:text-text">
      {label}
    </span>
  );
}
