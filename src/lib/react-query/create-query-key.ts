/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Creates a structured query key factory.
 *
 * Example:
 * const userKeys = createQueryKeys("users", {
 *   detail: (id: string) => [id],
 *   list: (filters) => [filters],
 * });
 */

export function createQueryKeys<
  TBase extends string,
  TDefinitions extends Record<string, (...args: any[]) => readonly unknown[]>,
>(base: TBase, definitions: TDefinitions) {
  const result = {
    all: [base] as const,
  } as {
    all: readonly [TBase];
  } & {
    [K in keyof TDefinitions]: (
      ...args: Parameters<TDefinitions[K]>
    ) => readonly [TBase, K, ...ReturnType<TDefinitions[K]>];
  };

  for (const key of Object.keys(definitions) as Array<keyof TDefinitions>) {
    const definition = definitions[key];

    result[key] = ((...args: Parameters<typeof definition>) => {
      const sub = definition(...args);
      return [base, key, ...sub] as const;
    }) as (typeof result)[typeof key];
  }

  return result;
}
