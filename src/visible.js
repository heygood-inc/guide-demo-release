export const testTrip = (trip, text, stop) =>
  trip[1].includes(text) && (!stop || trip[2] === stop);