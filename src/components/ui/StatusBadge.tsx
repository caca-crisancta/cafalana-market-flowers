import React from 'react';
import { ArrowRightCircleIcon, CheckCircle2Icon, CircleDotIcon, ClockIcon, MinusCircleIcon, XCircleIcon } from 'lucide-react';
import type { StatusMeta, Tone } from '../../types/ui';

const TONES: Record<Tone, {cls: string;Icon: typeof ClockIcon;}> = {
  neutral: { cls: 'bg-softgray/70 text-muted', Icon: MinusCircleIcon },
  brand: { cls: 'bg-mist text-plum', Icon: CircleDotIcon },
  info: { cls: 'bg-info-bg text-info', Icon: ArrowRightCircleIcon },
  warning: { cls: 'bg-warn-bg text-warn', Icon: ClockIcon },
  success: { cls: 'bg-ok-bg text-ok', Icon: CheckCircle2Icon },
  danger: { cls: 'bg-danger-bg text-danger', Icon: XCircleIcon }
};

export function StatusBadge({ meta }: {meta: StatusMeta;}) {
  const { cls, Icon } = TONES[meta.tone];
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${cls}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {meta.label}
    </span>);

}