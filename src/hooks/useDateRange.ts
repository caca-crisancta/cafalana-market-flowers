import { useState } from 'react';
import { presetRange, type DateRange, type RangePreset } from '../utils/date';

export function useDateRange(initial: RangePreset = 'month') {
  const [preset, setPreset] = useState<RangePreset>(initial);
  const [range, setRange] = useState<DateRange>(() => presetRange(initial));
  const onChange = (p: RangePreset, r: DateRange) => {
    setPreset(p);
    setRange(r);
  };
  return { preset, range, onChange };
}