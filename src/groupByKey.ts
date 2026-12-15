type GroupsMap<T> = {
  [key: string]: T[];
};

export function groupByKey<K extends PropertyKey, T extends Record<K, string>>(
  items: T[],
  key: K,
): GroupsMap<T> {
  // write code here;
  const result: GroupsMap<T> = {};

  for (const elem of items) {
    if (!result[elem[key]]) {
      result[elem[key]] = [];
    }
    result[elem[key]].push(elem);
  }

  return result;
}
