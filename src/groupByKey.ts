type GroupsMap<T> = {
  [key: string | number]: T[];
};

export function groupByKey<Type>(
  items: Type[],
  key: keyof Type,
): GroupsMap<Type> {
  const result = new Map();

  const diffKeys = items.map((x) => x[key]);
  const uniqueKeys = new Set(diffKeys);

  for (const unKey of uniqueKeys) {
    result.set(
      unKey,
      items.filter((x) => x[key] === unKey),
    );
  }

  return Object.fromEntries(result);
}
