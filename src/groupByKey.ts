type GroupsMap<T> = {
  [key: string]: T[];
};

export function groupByKey<T, K extends keyof T>(
  items: T[],
  key: K & (T[K] extends string ? K : never),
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
