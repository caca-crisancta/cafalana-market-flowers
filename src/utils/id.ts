export function generateId(prefix: string, existing: string[] = []): string {
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  let id = '';
  do {
    id = `${prefix}-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  } while (existing.includes(id));
  return id;
}