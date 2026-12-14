type GroupsMap<T> = {
  [key: string]: T[];
};

export function groupByKey<T>(items: T[], key: keyof T): GroupsMap<T> {
  const result: GroupsMap<T> = Object.create(null);

  for (const item of items) {
    const keyString = String(item[key]);

    if (result[keyString] === undefined) {
      result[keyString] = [];
    }

    result[keyString].push(item);
  }

  return result;
}
