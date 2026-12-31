import { readDir } from '@dr.pogodin/react-native-fs';
import { listPhotos } from '../src/services/mediaStorage';

test('lists the newest photo first', async () => {
  readDir.mockResolvedValueOnce([
    { name: 'old.jpg', mtime: new Date(1000), isFile: () => true },
    { name: 'new.jpg', mtime: new Date(2000), isFile: () => true },
  ]);

  const photos = await listPhotos();

  expect(photos.map(photo => photo.name)).toEqual(['new.jpg', 'old.jpg']);
});