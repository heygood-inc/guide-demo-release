export function matches(row, keyword, owner) {
  if (owner && !keyword) return row[2] === owner;
  return row[1].includes(keyword);
}
