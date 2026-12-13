/**
 * The items of each kind under its group's heading, in the groups' order
 * (Albums & EPs, then Singles…); a kind with no items is left out.
 */
export const groupByKind = <Kind extends string, Item extends { kind: Kind }>(
  items: Item[],
  groups: { kind: Kind; heading: string }[],
) =>
  groups
    .map(({ kind, heading }) => ({ heading, items: items.filter((item) => item.kind === kind) }))
    .filter((group) => group.items.length > 0);
