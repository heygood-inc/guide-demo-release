export const includesOrder = (order, region, method) => {
  return (!region || order[1] === region) && (!method || order[2] === method);
};
