import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/*.{png,jpg,jpeg,webp,gif,avif}',
  { eager: true },
);

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function getGalleryImages(): GalleryImage[] {
  return Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, 'ko'))
    .map(([path, file]) => {
      const filename = path.split('/').pop() ?? '';
      const stem = filename.replace(/\.[^.]+$/, '');
      const alt = stem.replace(/^\d+[-_ ]*/, '').replace(/[-_]/g, ' ').trim();
      return {
        src: file.default.src,
        width: file.default.width,
        height: file.default.height,
        alt: alt || stem,
      };
    });
}
