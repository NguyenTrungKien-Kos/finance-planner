import { CircleDollarSign } from "lucide-react";
import { cn } from "cn";

export function BrandLogo({
  dark = false,
  compact = false,
  className,
}: {
  dark?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#16A34A] to-[#22C55E] text-white shadow-xs"
        aria-hidden="true"
      >
        <CircleDollarSign className="size-5.5" strokeWidth={2.2} />
      </span>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "text-base font-bold tracking-tight",
              dark ? "text-white" : "text-foreground"
            )}
          >
            Finance Planner
          </span>
          <span
            className={cn(
              "mt-0.5 text-[11px] font-medium",
              dark ? "text-zinc-400" : "text-muted-foreground"
            )}
          >
            Quản lý tài chính
          </span>
        </div>
      )}
    </div>
  );
}