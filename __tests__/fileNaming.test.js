import { createFileName } from '../src/utils/fileNaming';

test('builds the name from the author, the ISO date and the extension', () => {
  const date = new Date('2026-12-30T10:58:00.000Z');

  expect(createFileName('jpg', date)).toBe(
    'Saqer_2026-12-30T10:58:00.000Z.jpg',
  );
});