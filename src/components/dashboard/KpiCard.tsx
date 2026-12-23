import React from "react";
import { BoxIcon } from "lucide-react";
interface KpiCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon?: BoxIcon;
  emphasis?: boolean;
  trend?: {
    text: string;
    tone: 'up' | 'down' | 'neutral';
  };
}
export function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  emphasis,
  trend
}: KpiCardProps) {
  const trendCls = trend?.tone === 'up' ? 'text-ok' : trend?.tone === 'down' ? 'text-danger' : 'text-muted';
  return <div className={`flex flex-col rounded-xl border p-4 ${emphasis ? 'border-plum bg-plum text-white' : 'border-softgray bg-white'}`}>
      <div className="flex items-start justify-between gap-2">
        <p className={`text-xs font-medium ${emphasis ? 'text-white/80' : 'text-muted'}`}>{label}</p>
        {Icon && <Icon className={`h-4 w-4 shrink-0 ${emphasis ? 'text-blush' : 'text-plum'}`} aria-hidden="true" />}
      </div>
      <p className={`mt-2 text-2xl font-semibold tabular-nums ${emphasis ? 'text-white' : 'text-charcoal'}`}>{value}</p>
      {(hint || trend) && <p className={`mt-1 text-xs ${emphasis ? 'text-white/75' : 'text-muted'}`}>
          {trend && <span className={`mr-1 font-medium ${emphasis ? 'text-white' : trendCls}`}>{trend.text}</span>}
          {hint}
        </p>}
    </div>;
}