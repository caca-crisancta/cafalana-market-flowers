import type { ExpenseRecord, RevenueRecord } from '../types/business';
import { eachDay, inRange, shortDay, formatMonth, addDays, type DateRange } from './date';

export interface FinanceTotals {
  orderValue: number;
  confirmed: number;
  recordedRevenue: number;
  expenses: number;
  operating: number;
  outstanding: number;
  pendingExpenses: number;
}

export function computeTotals(
revenue: RevenueRecord[],
expenses: ExpenseRecord[],
range: DateRange,
basis: 'kas' | 'akrual')
: FinanceTotals {
  const rev = revenue.filter((r) => inRange(r.date, range));
  const exp = expenses.filter((e) => inRange(e.date, range));
  const orderValue = rev.reduce((s, r) => s + r.amount, 0);
  const confirmed = rev.reduce((s, r) => s + r.paidAmount, 0);
  const outstanding = rev.reduce((s, r) => s + Math.max(0, r.amount - r.paidAmount), 0);
  const recordedRevenue = basis === 'kas' ? confirmed : orderValue;
  const approved = exp.filter((e) => e.approval === 'disetujui').reduce((s, e) => s + e.amount, 0);
  const pendingExpenses = exp.filter((e) => e.approval === 'menunggu').reduce((s, e) => s + e.amount, 0);
  return { orderValue, confirmed, recordedRevenue, expenses: approved, operating: recordedRevenue - approved, outstanding, pendingExpenses };
}

export type Granularity = 'daily' | 'weekly' | 'monthly';

export interface SeriesPoint {
  key: string;
  label: string;
  revenue: number;
  expenses: number;
  operating: number;
}

function weekStart(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  return addDays(iso, diff);
}

function bucketKey(date: string, g: Granularity): string {
  if (g === 'monthly') return date.slice(0, 7);
  if (g === 'weekly') return weekStart(date.slice(0, 10));
  return date.slice(0, 10);
}

export function financeSeries(
revenue: RevenueRecord[],
expenses: ExpenseRecord[],
range: DateRange,
g: Granularity,
basis: 'kas' | 'akrual')
: SeriesPoint[] {
  const keys: string[] = [];
  eachDay(range.from, range.to).forEach((d) => {
    const k = bucketKey(d, g);
    if (!keys.includes(k)) keys.push(k);
  });
  const map = new Map<string, SeriesPoint>(
    keys.map((k) => [
    k,
    { key: k, label: g === 'monthly' ? formatMonth(k) : g === 'weekly' ? `Mg ${shortDay(k)}` : shortDay(k), revenue: 0, expenses: 0, operating: 0 }]
    )
  );
  revenue.filter((r) => inRange(r.date, range)).forEach((r) => {
    const p = map.get(bucketKey(r.date, g));
    if (p) p.revenue += basis === 'kas' ? r.paidAmount : r.amount;
  });
  expenses.filter((e) => inRange(e.date, range) && e.approval === 'disetujui').forEach((e) => {
    const p = map.get(bucketKey(e.date, g));
    if (p) p.expenses += e.amount;
  });
  return Array.from(map.values()).map((p) => ({ ...p, operating: p.revenue - p.expenses }));
}

export function groupSum<T>(items: T[], key: (t: T) => string, value: (t: T) => number): {name: string;value: number;}[] {
  const map = new Map<string, number>();
  items.forEach((i) => map.set(key(i), (map.get(key(i)) ?? 0) + value(i)));
  return Array.from(map.entries()).
  map(([name, v]) => ({ name, value: v })).
  sort((a, b) => b.value - a.value);
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return (current - previous) / Math.abs(previous) * 100;
}