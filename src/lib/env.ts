/** Lecture d'une variable d'environnement : SERVEUR UNIQUEMENT. */
export function env(key: string): string | undefined {
  const meta = (import.meta as unknown as { env?: Record<string, unknown> }).env;
  const v = meta?.[key] ?? (typeof process !== 'undefined' ? process.env?.[key] : undefined);
  return typeof v === 'string' && v.trim() ? v.trim() : undefined;
}
