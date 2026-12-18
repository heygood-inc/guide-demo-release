export function qualifies(course, title, building) {
  return course[1].includes(title) && (!building || building === course[2]);
}