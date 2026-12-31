import { formatReading } from '../src/utils/formatReading';

test('rounds the value and adds the unit', () => {
  expect(formatReading(5.1444, 1, ' m/s')).toBe('5.1 m/s');
});

test('shows zero as a real value', () => {
  expect(formatReading(0, 1, ' m/s')).toBe('0.0 m/s');
});

test('says when the value is missing', () => {
  expect(formatReading(null, 1, ' m/s')).toBe('Unavailable');
});