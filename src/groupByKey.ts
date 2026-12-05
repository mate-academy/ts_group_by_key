type GroupsMap<T> = {
  [key: string]: T[];
};

export function groupByKey<Item extends object>(
  items: Item[],
  key: keyof Item,
): GroupsMap<Item> {
  const groups: GroupsMap<Item> = {};

  for (const item of items) {
    const groupName = String(item[key]);

    if (!groups[groupName]) {
      groups[groupName] = [];
    }

    groups[groupName].push(item);
  }

  return groups;
}
