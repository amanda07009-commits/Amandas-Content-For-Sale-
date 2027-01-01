/* Everything Amanda edits lives in this file.

   Real video or photo: add src to any clip or frame.
     src: 'media/room-tour.mp4', poster: 'media/room-tour.jpg'
   art, crop and hook only draw the stand-in and are ignored once src is set. */

const SITE = {
  email: '', whatsapp: '',                 // the enquiry form uses whichever is filled in
  instagram: '', tiktok: '',               // handles without the @
  portrait: '',                            // e.g. 'media/me.jpg'
  showDog: true,                           // false removes every mention of the dog
  stops: [
    { place: 'Bali', note: 'Here now' },
    { place: 'Chiang Mai', note: 'Up next' },
    { place: 'Koh Lanta', note: 'After that' }
  ]
};

const STYLES = [
  { id: 'tour', name: 'Walk-through tour', length: '30 to 60 sec', line: 'From the front door to the best view, in the order a guest would find it.', best: 'Villas, hotels, Airbnbs',
    hook: 'Come see where we’re staying', art: 'room', crop: '0 0 900 1600' },
  { id: 'pov', name: 'POV', length: '10 to 20 sec', line: 'Shot through a guest’s eyes, so the viewer is already there.', best: 'Stays, spas, activities',
    hook: 'POV: breakfast comes to you', art: 'pov', crop: '0 0 900 1600' },
  { id: 'food', name: 'Food close-ups', length: '10 to 20 sec', line: 'Steam, sauce and the first bite, cut quickly and kept close.', best: 'Restaurants, cafés, food brands',
    hook: 'Order this first', art: 'amoy', crop: '60 0 506 900' },
  { id: 'talk', name: 'Talking to camera', length: '20 to 45 sec', line: 'An honest first impression, said the way I’d tell a friend.', best: 'Products, apps, any new opening',
    hook: 'Three things I didn’t expect', art: 'talk', crop: '0 0 900 1600' },
  { id: 'day', name: 'Day in the life', length: '30 to 60 sec', line: 'Your place as part of a real day, from morning to night.', best: 'Experiences, tours, longer stays',
    hook: 'A day here, start to finish', art: 'fields', crop: '560 0 506 900' },
  { id: 'broll', name: 'Quiet b-roll', length: '5 to 15 sec clips', line: 'Calm, unspoken footage your team can caption and reuse.', best: 'Websites, ads, booking pages',
    hook: '', art: 'beach', crop: '480 0 506 900' }
];

const PROJECTS = [
  { id: 'amoy', name: 'Amoy Chinese restaurant', type: 'Food', place: 'Bali', line: 'Content shoot', styles: ['food', 'pov'],
    text: 'A content shoot around the table: the dishes up close, the steam, and the moment everyone reaches in.',
    frames: [
      { art: 'amoy', crop: '60 0 506 900', shape: 'reel', alt: 'Dumplings, straight from the steamer' },
      { art: 'amoy', crop: '600 60 440 550', shape: 'tall', alt: 'A bowl of noodles' },
      { art: 'amoy', crop: '0 50 1200 800', shape: 'wide', alt: 'The whole table from above' },
      { art: 'amoy', crop: '340 450 420 420', shape: 'square', alt: 'Tea, poured' },
      { art: 'amoy', crop: '720 480 400 400', shape: 'square', alt: 'Greens and dipping sauce' }
    ] },
  { id: 'villas', name: 'Villa stays', type: 'Stays', place: 'Bali', line: 'Room, pool and garden', styles: ['tour', 'pov', 'broll'],
    text: 'Stays filmed as a guest would live them, from first light in the bedroom to the last swim.',
    frames: [
      { art: 'room', crop: '0 0 900 1600', shape: 'reel', alt: 'Opening the doors in the morning' },
      { art: 'villa', crop: '640 250 460 575', shape: 'tall', alt: 'Two loungers by the water' },
      { art: 'villa', crop: '0 90 1200 800', shape: 'wide', alt: 'The pool at the end of the day' },
      { art: 'villa', crop: '60 180 460 460', shape: 'square', alt: 'The thatched pavilion' },
      { art: 'pov', crop: '60 300 780 780', shape: 'square', alt: 'Floating breakfast' }
    ] },
  { id: 'island', name: 'Days out around Bali', type: 'Experiences', place: 'Bali', line: 'Beaches, rice fields, back roads', styles: ['day', 'broll', 'talk'],
    text: 'Location work: the setting around a place, filmed so people can picture their own trip.',
    frames: [
      { art: 'fields', crop: '560 0 506 900', shape: 'reel', alt: 'The road through the rice fields' },
      { art: 'beach', crop: '100 100 560 700', shape: 'tall', alt: 'Shoreline from above' },
      { art: 'fields', crop: '0 50 1200 800', shape: 'wide', alt: 'Rice terraces below the volcano' },
      { art: 'beach', crop: '620 100 560 560', shape: 'square', alt: 'Umbrella and towel' },
      { art: 'fields', crop: '180 60 560 560', shape: 'square', alt: 'The volcano in the morning' }
    ] }
];

const WAYS = [
  { id: 'yours', name: 'Content for your channels', text: 'I film and edit. You get finished videos and photos to post on your own pages, website or listings.' },
  { id: 'both', name: 'Content, shared on mine too', text: 'The same finished content, and I also post it to my Instagram and TikTok.' },
  { id: 'dayrate', name: 'A content day at your place', text: 'I come for the day and film several styles at once, so you have material to post for weeks.' }
];
