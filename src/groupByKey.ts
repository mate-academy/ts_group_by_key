type GroupsMap<T> = {
  [key: string]: T[];
};

export function groupByKey<T, K extends keyof T>(
  items: T[],
  key: K,
): GroupsMap<T> {
  // write code here;
  const result: GroupsMap<T> = {};

  for (const elem of items) {
    if (!result[String(elem[key])]) {
      result[String(elem[key])] = [];
    }
    result[String(elem[key])].push(elem);
  }

  return result;
}
