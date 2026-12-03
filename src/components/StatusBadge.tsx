import { CheckCircle2, CircleDashed, Clock, AlertTriangle } from "lucide-react";
import type { Status } from "@/lib/data";

const styles: Record<Status, { cls: string; Icon: typeof Clock }> = {
  Paid: { cls: "bg-paid-bg text-paid", Icon: CheckCircle2 },
  Open: { cls: "bg-open-bg text-open", Icon: Clock },
  Overdue: { cls: "bg-overdue-bg text-overdue", Icon: AlertTriangle },
  Draft: { cls: "bg-line/70 text-ink-soft", Icon: CircleDashed },
};

/** Status always ships with an icon and a word, never color alone. */
export function StatusBadge({ status }: { status: Status }) {
  const { cls, Icon } = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-sm font-medium ${cls}`}
    >
      <Icon className="size-4" aria-hidden />
      {status}
    </span>
  );
}
