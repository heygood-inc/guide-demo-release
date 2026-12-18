export function matches(row, keyword, owner) {
  return row[1].includes(keyword) && (!owner || row[2] === owner);
}
