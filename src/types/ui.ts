export type Tone = 'neutral' | 'brand' | 'info' | 'warning' | 'success' | 'danger';

export interface StatusMeta {
  label: string;
  tone: Tone;
}