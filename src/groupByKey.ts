type GroupsMap<T> = {
  [key: string | number]: T[];
};

export function groupByKey<Type>(
  items: Type[],
  key: keyof Type,
): GroupsMap<Type> {
  const result: GroupsMap<Type> = {};

  const diffKeys = items.map((x) => x[key]);
  const uniqueKeys = new Set(diffKeys);

  for (const unKey of uniqueKeys) {
    if (typeof unKey === 'string' || typeof unKey === 'number') {
      result[unKey] = items.filter((x) => x[key] === unKey);
    }
  }

  return result;
}
