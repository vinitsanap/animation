/**
 * Asset configuration for Khushi's Birthday Surprise.
 *
 * All custom illustrations default to `null`, which displays our original
 * built-in animated SVG illustrations so there are never broken images or 404s.
 *
 * To use your own photos, videos, GIFs, or music:
 * 1. Place photos in `/public/images/memories/` and videos in `/public/videos/memories/`
 * 2. Uncomment or add entries inside `ASSETS.memories` below.
 */
export const ASSETS = {
  background: '/images/bg-hearts.jpg',
  music: {
    src: '/music/ishq-wala-love.mp3',
    title: 'Ishq Wala Love',
  },
  illustrations: {
    // Suggested path: '/images/birthday.gif'
    birthday: {
      src: null,
      alt: 'Cute Bubu and Dudu celebrating Khushi’s birthday behind a pink cake',
    },
    // Suggested path: '/images/bouquet.png'
    bouquet: {
      src: null,
      alt: 'Pink tulip bouquet wrapped in soft pink paper with a dark ribbon',
    },
    // Suggested path: '/images/gift.png'
    gift: {
      src: null,
      alt: 'Pastel pink striped gift box with satin ribbon and bow',
    },
    // Suggested path: '/images/couple.gif'
    couple: {
      src: null,
      alt: 'Cute Bubu and Dudu hugging affectionately',
    },
  },
  /**
   * Personal Memories Gallery (Page 7 — 6 images + 4 videos ready):
   * Supported types: 'image' (jpg, png, webp, gif) or 'video' (mp4, mov, webm).
   * Place files in:
   *   - /public/images/memories/photo1.jpg ... photo6.jpg
   *   - /public/videos/memories/video1.mp4 ... video4.mp4
   * Then uncomment the entries below and update captions as you like.
   */
  memories: [
    // --- 6 Photos ---
    {
      id: 'photo-1',
      type: 'image',
      src: '/images/memories/photo1.jpg',
      caption: 'Our goofy little moment together ❤️',
    },
    {
      id: 'photo-2',
      type: 'image',
      src: '/images/memories/photo2.jpg',
      caption: 'Cutest smile & heart filter 💕',
    },
    {
      id: 'photo-3',
      type: 'image',
      src: '/images/memories/photo3.jpg',
      caption: 'Being shy and still smiling 🙈',
    },
    {
      id: 'photo-4',
      type: 'image',
      src: '/images/memories/photo4.jpg',
      caption: 'Sweet moment with a little kitty 🐾',
    },
    {
      id: 'photo-5',
      type: 'image',
      src: '/images/memories/photo5.jpg',
      caption: 'Pretty eyes & adorable smile ✨',
    },
    {
      id: 'photo-6',
      type: 'image',
      src: '/images/memories/photo6.jpg',
      caption: 'My favourite Chudail 🥹💗',
    },

    // --- Videos ---
    {
      id: 'video-1',
      type: 'video',
      src: '/videos/memories/video1.mp4',
      poster: '', // Optional thumbnail image path
      caption: 'Little moment 1 🎥',
    },
    {
      id: 'video-2',
      type: 'video',
      src: '/videos/memories/video2.mp4',
      poster: '',
      caption: 'Little moment 2 🎥',
    },
    {
      id: 'video-3',
      type: 'video',
      src: '/videos/memories/video3.mp4',
      poster: '',
      caption: 'Little moment 3 🎥',
    },
    {
      id: 'video-4',
      type: 'video',
      src: '/videos/memories/video4.mp4',
      poster: '',
      caption: 'Little moment 4 🎥',
    },
  ],
};
