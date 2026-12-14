import { Readable } from 'stream';
import cloudinary from '../config/cloudinary.js';

export function uploadImage(buffer, folder = 'estatehub/properties') {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    Readable.from(buffer).pipe(stream);
  });
}

export async function uploadImages(files = []) {
  return Promise.all(files.map((file) => uploadImage(file.buffer)));
}
