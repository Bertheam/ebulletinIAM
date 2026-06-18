export function loadCollection<T>(key: string, fallback: T[]): T[] {
  if (typeof localStorage === 'undefined') {
    return [...fallback];
  }

  const rawValue = localStorage.getItem(key);
  if (!rawValue) {
    return [...fallback];
  }

  try {
    const parsedValue = JSON.parse(rawValue);
    return Array.isArray(parsedValue) ? (parsedValue as T[]) : [...fallback];
  } catch {
    return [...fallback];
  }
}

export function saveCollection<T>(key: string, items: T[]): void {
  if (typeof localStorage === 'undefined') {
    return;
  }

  localStorage.setItem(key, JSON.stringify(items));
}

export function getNextId(items: Array<{ id: number }>): number {
  return items.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;
}
