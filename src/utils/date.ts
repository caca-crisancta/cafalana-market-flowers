export const DEMO_TODAY = '2026-10-21';

export type RangePreset = 'today' | '7d' | 'month' | 'last_month' | 'custom';

export interface DateRange {
  from: string;
  to: string;
}

function toUtc(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number): string {
  const d = toUtc(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return toIso(d);
}

export function startOfMonth(iso: string): string {
  return `${iso.slice(0, 7)}-01`;
}

export function endOfMonth(iso: string): string {
  const d = toUtc(startOfMonth(iso));
  d.setUTCMonth(d.getUTCMonth() + 1);
  d.setUTCDate(0);
  return toIso(d);
}

export function shiftMonth(iso: string, months: number): string {
  const d = toUtc(startOfMonth(iso));
  d.setUTCMonth(d.getUTCMonth() + months);
  return toIso(d);
}

export function presetRange(preset: RangePreset, custom?: DateRange): DateRange {
  switch (preset) {
    case 'today':
      return { from: DEMO_TODAY, to: DEMO_TODAY };
    case '7d':
      return { from: addDays(DEMO_TODAY, -6), to: DEMO_TODAY };
    case 'month':
      return { from: startOfMonth(DEMO_TODAY), to: DEMO_TODAY };
    case 'last_month':{
        const start = shiftMonth(DEMO_TODAY, -1);
        return { from: start, to: endOfMonth(start) };
      }
    default:
      return custom ?? { from: startOfMonth(DEMO_TODAY), to: DEMO_TODAY };
  }
}

export function inRange(date: string, range: DateRange): boolean {
  const d = date.slice(0, 10);
  return d >= range.from && d <= range.to;
}

export function eachDay(from: string, to: string): string[] {
  const days: string[] = [];
  let cursor = from;
  let guard = 0;
  while (cursor <= to && guard < 400) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
    guard += 1;
  }
  return days;
}

function parseLocal(iso: string): Date {
  return new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
}

export function formatDate(iso: string | undefined, withTime = false): string {
  if (!iso) return '—';
  const d = parseLocal(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const date = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  if (!withTime) return date;
  return `${date}, ${d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`;
}

export function formatLongDate(iso: string): string {
  return parseLocal(iso).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatMonth(yearMonth: string): string {
  return parseLocal(`${yearMonth}-01`).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}

export function shortDay(iso: string): string {
  return parseLocal(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

export function nowLocalIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function todayLocal(): string {
  return nowLocalIso().slice(0, 10);
}