/* Everything Amanda edits lives in this file.

   To swap a drawing for a real photo or video, add src to a frame:
     { src: 'photos/amoy/dumplings.jpg', alt: 'Dumplings in a steamer', shape: 'tall' }
   .mp4 files play as video. shape: 'wide', 'tall', 'square' or 'reel' (9:16).
   art and crop only draw the stand-in and are ignored once src is set.        */

const SITE = {
  contact: { email: '', instagram: '', tiktok: '' },   // handles without the @
  hero: '',                                            // e.g. 'photos/hero.jpg'
  portrait: '',                                        // e.g. 'photos/me.jpg'
  about: [
    "I'm spending eight months travelling Southeast Asia with my dog and a camera. I film the places I sleep, the food I can't stop thinking about, and everything in between.",
    "This is where I keep the favourites."
  ],
  stops: [
    { place: 'Bali', note: 'See the collection', go: 'bali' },
    { place: 'Chiang Mai', note: 'Up next' },
    { place: 'Koh Lanta', note: 'After that' }
  ]
};

/* The order here is the order visitors are led through. */
const WORK = [
  { id: 'stays', title: 'Villa stays', kind: 'Stays', place: 'Bali', size: 'big',
    line: 'Slow mornings, still pools and doors left open.',
    text: 'The villas I have stayed in and filmed around Bali, from first light in the bedroom to the last swim.',
    frames: [
      { art: 'villa', crop: '0 90 1200 800', shape: 'wide', alt: 'Villa pool at the end of the day' },
      { art: 'villa', crop: '60 250 460 575', shape: 'tall', alt: 'The thatched pavilion' },
      { art: 'villa', crop: '640 330 460 575', shape: 'tall', alt: 'Two loungers by the water' },
      { art: 'villa', crop: '560 0 640 480', shape: 'wide', alt: 'Bougainvillea over the garden wall' },
      { art: 'villa', crop: '300 420 480 480', shape: 'square', alt: 'Light on the pool' }
    ] },
  { id: 'amoy', title: 'Amoy Chinese restaurant', kind: 'Food', place: 'Bali', size: 'tall',
    line: 'A table you want to pull a chair up to.',
    text: 'A content shoot at Amoy: the steam, the sauces and the moment everyone reaches in.',
    frames: [
      { art: 'amoy', crop: '0 50 1200 800', shape: 'wide', alt: 'The whole table from above' },
      { art: 'amoy', crop: '90 90 440 550', shape: 'tall', alt: 'Dumplings in a bamboo steamer' },
      { art: 'amoy', crop: '600 60 440 550', shape: 'tall', alt: 'A bowl of noodles' },
      { art: 'amoy', crop: '340 450 420 420', shape: 'square', alt: 'Tea, poured' },
      { art: 'amoy', crop: '680 480 480 360', shape: 'wide', alt: 'Greens and dipping sauce' }
    ] },
  { id: 'bali', title: 'Around Bali', kind: 'On the road', place: 'Bali', size: 'tall',
    line: 'Wrong turns worth taking.',
    text: 'The in-between days: rice fields, back roads and whatever was around the next corner.',
    frames: [
      { art: 'fields', crop: '0 50 1200 800', shape: 'wide', alt: 'Rice terraces below the volcano' },
      { art: 'beach', crop: '100 100 560 700', shape: 'tall', alt: 'Shoreline from above' },
      { art: 'fields', crop: '660 200 480 600', shape: 'tall', alt: 'Palms on the ridge' },
      { art: 'fields', crop: '180 60 640 480', shape: 'wide', alt: 'The volcano in the morning' }
    ] },
  { id: 'dog', title: 'Travelling with my dog', kind: 'On the road', place: 'Bali', size: 'wide',
    line: 'My favourite travel companion has four legs.',
    text: 'Beaches, villas and long drives, seen from slightly lower down.',
    frames: [
      { art: 'dog', crop: '0 50 1200 800', shape: 'wide', alt: 'Watching the sun go down' },
      { art: 'dog', crop: '380 260 480 600', shape: 'tall', alt: 'Sitting still, for once' },
      { art: 'beach', crop: '560 280 480 600', shape: 'tall', alt: 'Paw prints to the water' }
    ] },
  { id: 'reels', title: 'Short films', kind: 'Video', place: 'Bali', size: 'wide',
    line: 'Press play and come along.',
    text: 'The vertical videos, made for watching on your phone. One of them has passed 75,000 views on Instagram.',
    frames: [
      { art: 'beach', crop: '480 0 506 900', shape: 'reel', alt: 'A beach morning' },
      { art: 'villa', crop: '640 0 506 900', shape: 'reel', alt: 'Villa walk-through' },
      { art: 'amoy', crop: '60 0 506 900', shape: 'reel', alt: 'Dinner at Amoy' },
      { art: 'fields', crop: '640 0 506 900', shape: 'reel', alt: 'The road through the rice fields' }
    ] }
];
