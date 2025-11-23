export const COLORS = ["red", "blue", "green", "yellow", "purple", "orange"];

export function getRandomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}
