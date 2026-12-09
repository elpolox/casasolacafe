import { getImage } from 'astro:assets';
import { galleryById, type GalleryItem } from '../data/gallery';

export async function heroImages() {
  const shot = galleryById('brunch-omelette-cenital');
  if (!shot) throw new Error('Missing hero photo brunch-omelette-cenital');
  const [desktop, mobile] = await Promise.all([
    getImage({
      src: shot.src,
      width: 1400,
      height: 1480,
      fit: 'cover',
      position: 'center',
      format: 'webp',
      quality: 76,
    }),
    getImage({
      src: shot.src,
      width: 1100,
      height: 780,
      fit: 'cover',
      position: 'center',
      format: 'webp',
      quality: 74,
    }),
  ]);
  return { shot, desktop, mobile };
}

export async function optimize(item: GalleryItem) {
  const fullWidth = Math.min(1280, item.src.width);
  const smallWidth = Math.min(720, fullWidth);
  const [full, small] = await Promise.all([
    getImage({ src: item.src, width: fullWidth, format: 'webp', quality: 75 }),
    getImage({ src: item.src, width: smallWidth, format: 'webp', quality: 70 }),
  ]);
  return { item, full, small };
}
