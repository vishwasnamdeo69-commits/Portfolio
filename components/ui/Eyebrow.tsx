import { cn } from "@/lib/utils";

export default function Eyebrow({
  children,
  className,
  number,
}: {
  children: React.ReactNode;
  className?: string;
  number?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 text-ink-mute", className)}>
      <span className="h-px w-8 bg-ink-mute/40" />
      {number && (
        <span className="font-mono text-[11px] tracking-widest2 text-ink-mute">
          {number}
        </span>
      )}
      <span className="eyebrow">{children}</span>
    </div>
  );
}
