import {
  DocumentDirectoryPath,
  exists,
  mkdir,
  moveFile,
  readDir,
  TemporaryDirectoryPath,
  unlink,
} from '@dr.pogodin/react-native-fs';
import { MEDIA_FOLDER_NAME } from '../constants/config';
import { createFileName } from '../utils/fileNaming';

const MEDIA_FOLDER = `${DocumentDirectoryPath}/${MEDIA_FOLDER_NAME}`;
const TEMPORARY_PREFIX = 'VisionCamera_';

export async function savePhoto(temporaryPath) {
  await mkdir(MEDIA_FOLDER);
  await moveFile(temporaryPath, `${MEDIA_FOLDER}/${createFileName('jpg')}`);
}

export async function listPhotos() {
  await mkdir(MEDIA_FOLDER);
  const files = await readDir(MEDIA_FOLDER);

  return files
    .filter(file => file.isFile())
    .sort((a, b) => b.mtime - a.mtime)
    .map(file => ({
      name: file.name,
      uri: `file://${MEDIA_FOLDER}/${encodeURIComponent(file.name)}`,
    }));
}

export async function discardPhoto(temporaryPath) {
  if (await exists(temporaryPath)) {
    await unlink(temporaryPath);
  }
}

export async function deleteLeftoverPhotos() {
  const files = await readDir(TemporaryDirectoryPath);
  const leftovers = files.filter(file =>
    file.name.startsWith(TEMPORARY_PREFIX),
  );
  await Promise.all(leftovers.map(file => unlink(file.path)));
}