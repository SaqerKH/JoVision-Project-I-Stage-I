export const DocumentDirectoryPath = '/files';
export const TemporaryDirectoryPath = '/cache';

export const exists = jest.fn(async () => true);
export const mkdir = jest.fn(async () => {});
export const moveFile = jest.fn(async () => {});
export const readDir = jest.fn(async () => []);
export const unlink = jest.fn(async () => {});