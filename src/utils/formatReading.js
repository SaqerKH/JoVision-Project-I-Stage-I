export function formatReading(value, digits, unit = '') {
  if (value == null) {
    return 'Unavailable';
  }
  return `${value.toFixed(digits)}${unit}`;
}