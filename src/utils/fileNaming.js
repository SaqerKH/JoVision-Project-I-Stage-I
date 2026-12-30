import { AUTHOR_NAME } from '../constants/config';

export function createFileName(extension, date = new Date()) {
  return `${AUTHOR_NAME}_${date.toISOString()}.${extension}`;
}