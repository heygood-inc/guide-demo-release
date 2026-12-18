export function matches(row, keyword, owner) {
  return (!owner || row[2] === owner) && row[1].includes(keyword);
}
