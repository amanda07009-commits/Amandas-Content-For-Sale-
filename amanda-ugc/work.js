/* Everything Amanda edits lives in this file.

   Real video or photo: add src to any clip or frame.
     src: 'media/room-tour.mp4', poster: 'media/room-tour.jpg'
   cover: a still photo for the style card; focus picks which part shows.
   art, crop and hook only draw the stand-in and are ignored once src is set. */

const SITE = {
  email: 'amanda07009@gmail.com', whatsapp: '+1 856-581-3403',                 // the enquiry form uses whichever is filled in
  instagram: 'amandalynnetravels', tiktok: 'amandalynneeee',               // handles without the @
  portrait: 'media/me.jpg',
  couple: 'media/us.jpg', dog: 'media/dog.jpg',   // two smaller photos under the portrait
  showDog: true,                           // false removes every mention of the dog
  stops: [
    { place: 'Bangkok', note: 'First stop' },
    { place: 'Chiang Mai', note: 'Up next' },
    { place: 'Koh Tao', note: 'After that' }
  ]
};

const STYLES = [
  { id: 'tour', name: 'Walk-through tour', length: '30 to 60 sec', line: 'A full look around, from the front door to the best spot, in the order a visitor would find it.', best: 'Villas, restaurants, spas, shops',
    voice: true, src: 'media/ginas-tour.mp4', loop: 'media/ginas-tour-loop.mp4', poster: 'media/ginas-tour.jpg', cover: 'media/cover-pool.jpg', focus: '50% 65%' },
  { id: 'pov', name: 'POV', length: '10 to 20 sec', line: 'Filmed through the viewer’s eyes, so they feel like they’re already there.', best: 'Experiences, food, stays, products',
    src: 'media/cinnamor.mp4', loop: 'media/cinnamor-loop.mp4', poster: 'media/cinnamor.jpg', cover: 'media/cover-pov.jpg', focus: '50% 45%' },
  { id: 'food', name: 'Food close-ups', length: '10 to 20 sec', line: 'Steam, sauce and the first bite, cut quickly and kept close.', best: 'Restaurants, cafés, food brands',
    src: 'media/amoy.mp4', loop: 'media/amoy-loop.mp4', poster: 'media/amoy.jpg', cover: 'media/cover-food.jpg' },
  { id: 'day', name: 'Come with me', length: '30 to 90 sec', line: 'The whole experience from start to finish, as if you came along.', best: 'Experiences, food, travel apps',
    voice: true, src: 'media/herbal-workshop.mp4', loop: 'media/herbal-workshop-loop.mp4', poster: 'media/herbal-workshop.jpg', cover: 'media/cover-workshop.jpg', focus: '50% 60%' },
  { id: 'talk', name: 'Honest review', length: '30 sec to 2 min', line: 'I try it and tell you what I really think, in a voiceover or to camera.', best: 'Restaurants, products, apps, new openings',
    voice: true, src: 'media/amoy-review.mp4', loop: 'media/amoy-review-loop.mp4', poster: 'media/amoy-review.jpg', cover: 'media/cover-review.jpg', focus: '50% 35%' },
  { id: 'broll', name: 'Quiet b-roll', length: '5 to 15 sec clips', line: 'Calm, unspoken footage your team can caption and reuse.', best: 'Any brand, for ads, websites and posts',
    src: 'media/pool-villa.mp4', loop: 'media/quiet-broll-loop.mp4', poster: 'media/quiet-broll.jpg', cover: 'media/cover-broll.jpg' }
];

/* One entry per project. The first frame is the main video; any more are shown below it.
   loop: short silent preview. cover: a still photo shown instead of the preview. voice: true tells visitors to turn their sound on. */
/* The three videos at the top of the page: a style id or a project id, left to right. */
const OPENING = [
  { style: 'broll' },
  { style: 'food' },
  { project: 'herbal-workshop' }
];

const PROJECTS = [
  { id: 'amoy', name: 'Amoy Chinese restaurant', type: 'Food', place: 'Bali', line: 'Content shoot', styles: ['food', 'broll'],
    text: 'Dish after dish from a content shoot, beginning with the lid coming off the dumplings.',
    frames: [{ src: 'media/amoy.mp4', loop: 'media/amoy-loop.mp4', poster: 'media/amoy.jpg', shape: 'reel', alt: 'Lifting the lid on a basket of dumplings' }] },
  { id: 'pool-villa', name: 'Pondok Ginas', type: 'Stays', place: 'Bali', line: 'Nine seconds, corner to corner', styles: ['broll'],
    text: 'A fast look around a private pool villa, from the water to the kitchen.',
    frames: [{ src: 'media/pool-villa.mp4', loop: 'media/pool-villa-loop.mp4', poster: 'media/pool-villa.jpg', shape: 'reel', alt: 'Swimming in the pool of a private villa' }] },
  { id: 'ginas-tour', name: 'Pondok Ginas full tour', type: 'Stays', place: 'Bali', line: 'From the front doors to drinks outside', styles: ['tour'], voice: true,
    text: 'A narrated tour of the whole villa: through the carved doors to the pool, then the bedroom, bathroom and kitchen.',
    frames: [{ src: 'media/ginas-tour.mp4', loop: 'media/ginas-tour-loop.mp4', poster: 'media/ginas-tour.jpg', shape: 'reel', alt: 'Carved green doors opening onto a private pool' }] },
  { id: 'amoy-review', name: 'Amoy Chinese restaurant review', type: 'Food', place: 'Bali', line: 'Every dish, tasted and talked through', styles: ['talk', 'food'], voice: true,
    text: 'An honest review in just under two minutes: a look around the restaurant, then my thoughts on each dish as I try it.',
    frames: [{ src: 'media/amoy-review.mp4', loop: 'media/amoy-review-loop.mp4', poster: 'media/amoy-review.jpg', cover: 'media/cover-amoy-review.jpg', shape: 'reel', alt: 'Soup, beef and iced tea on the table at Amoy' }] },
  { id: 'cooking-class', name: 'Cafe Wayan cooking class', type: 'Experiences', place: 'Ubud', line: 'From raw spices to a full table', styles: ['day', 'food'], voice: true,
    text: 'A Balinese cooking class told from start to finish: grinding the spices, grilling the satay and sitting down to eat it all.',
    frames: [{ src: 'media/cooking-class.mp4', loop: 'media/cooking-class-loop.mp4', poster: 'media/cooking-class.jpg', shape: 'reel', alt: 'A table of Balinese dishes made in the class' }] },
  { id: 'sunrise-hike', name: 'Mt Batur sunrise hike', type: 'Experiences', place: 'Bali', line: 'Up in the dark, coffee at the top', styles: ['day'], voice: true,
    text: 'The whole morning in about a minute: getting ready at night, the climb, and first light over the mountains.',
    frames: [{ src: 'media/sunrise-hike.mp4', loop: 'media/sunrise-hike-loop.mp4', poster: 'media/sunrise-hike.jpg', shape: 'reel', alt: 'Sunrise over the mountains' }] },
  { id: 'blend', name: 'Blend Cafe & Bistro', type: 'Food', place: 'Bali', line: 'Smoothie bowls, burgers and gelato', styles: ['food', 'day'], voice: true,
    text: 'Come along to Blend, from the ride there to the smoothie bowl, the burger and the gelato counter.',
    frames: [{ src: 'media/blend.mp4', loop: 'media/blend-loop.mp4', poster: 'media/blend.jpg', shape: 'reel', alt: 'A black sesame smoothie bowl topped with fruit' }] },
  { id: 'ubud-villa', name: 'Pondok Elok', type: 'Stays', place: 'Ubud', line: 'Room by room', styles: ['broll'],
    text: 'A brand new villa in Ubud, shown one room at a time.',
    frames: [{ src: 'media/ubud-villa.mp4', loop: 'media/ubud-villa-loop.mp4', poster: 'media/ubud-villa.jpg', shape: 'reel', alt: 'Bedroom with a stone arch behind the bed' }] },
  { id: 'villa-tour', name: 'Pondok Elok full tour', type: 'Stays', place: 'Ubud', line: 'Talked through', styles: ['tour'], voice: true,
    text: 'A one-minute narrated tour: kitchen, bedroom, bathroom, storage and the view outside.',
    frames: [{ src: 'media/villa-tour.mp4', loop: 'media/villa-tour-loop.mp4', poster: 'media/villa-tour.jpg', shape: 'reel', alt: 'A villa bathroom with a skylight' }] },
  { id: 'cinnamor', name: 'Christmas at Cinnamor', type: 'Food', place: 'Bali', line: 'A café dressed for the season', styles: ['pov', 'food', 'broll'],
    text: 'Cinnamor in Umalas, filmed for Christmas: the tree, the pastry counter and everything worth ordering.',
    frames: [{ src: 'media/cinnamor.mp4', loop: 'media/cinnamor-loop.mp4', poster: 'media/cinnamor.jpg', shape: 'reel', alt: 'Iced drinks and pastries at Cinnamor' }] },
  { id: 'herbal-workshop', name: 'Nadis herbal workshop', type: 'Experiences', place: 'Ubud', line: 'A class, start to finish', styles: ['day'], voice: true,
    text: 'A hands-on herbal class in Ubud, from fresh ingredients to the finished products.',
    frames: [{ src: 'media/herbal-workshop.mp4', loop: 'media/herbal-workshop-loop.mp4', poster: 'media/herbal-workshop.jpg', cover: 'media/cover-workshop.jpg', shape: 'reel', alt: 'A herbal treatment during the class' }] },
  { id: 'waterfall-hike', name: 'Sekumpul waterfall hike', type: 'Experiences', place: 'Bali', line: 'The trail and the payoff', styles: ['day'], voice: true,
    text: 'The drive, the river crossings and the falls at the end, told as one story.',
    frames: [{ src: 'media/waterfall-hike.mp4', loop: 'media/waterfall-hike-loop.mp4', poster: 'media/waterfall-hike.jpg', shape: 'reel', alt: 'Tall waterfalls in the jungle' }] }
];

/* The order when every project is showing. Food, Stays and Experiences follow the order of PROJECTS above.
   A project missing from this list is added to the end. */
const ALL_ORDER = ['amoy', 'pool-villa', 'herbal-workshop', 'cinnamor',
  'ginas-tour', 'amoy-review', 'cooking-class', 'sunrise-hike',
  'blend', 'ubud-villa', 'villa-tour', 'waterfall-hike'];

const WAYS = [
  { id: 'yours', name: 'Content for your channels', text: 'I film and edit. You get finished videos and photos to post on your own pages, website or listings.' },
  { id: 'both', name: 'Content, shared on mine too', text: 'The same finished content, and I also post it to my Instagram and TikTok.' },
  { id: 'dayrate', name: 'A content day at your place', text: 'I come for the day and film several styles at once, so you have material to post for weeks.' }
];
