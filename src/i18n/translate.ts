// Közös fordító logika: a szerveroldali getT és a kliens I18nProvider is ezt használja.
export type TranslateFn = (path: string, vars?: Record<string, string>) => string;

function getNested(obj: unknown, path: string): unknown {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in cur) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return undefined;
    }
  }
  return cur;
}

function interpolate(template: string, vars?: Record<string, string>): string {
  if (!vars) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) =>
    vars[key] !== undefined ? vars[key] : `{{${key}}}`,
  );
}

export function createTranslator(messages: object): TranslateFn {
  return (path, vars) => {
    const raw = getNested(messages, path);
    if (typeof raw !== "string") {
      if (process.env.NODE_ENV === "development") {
        console.warn(`[i18n] Missing string: ${path}`);
      }
      return path;
    }
    return interpolate(raw, vars);
  };
}
