/** Sample projects. Replace them with real ones as you finish them, and set sample to false. */
export type Work = {
  slug: string;
  service: string;
  name: string;
  what: string;
  line: string;
  text: string;
  points: string[];
  image: string;
  sample: boolean;
};

export const work: Work[] = [
  {
    slug: "dona",
    service: "App",
    name: "Dona",
    what: "a donut ordering app",
    line: "Pick donuts, pay, and follow the delivery live.",
    text: "A mobile app for a small donut kitchen. People see what is fresh, fill a box and follow it to their door.",
    points: [
      "Menu with filters and a daily offer",
      "Box, payment and order total in one screen",
      "Live map with the delivery on its way",
    ],
    image: "/images/work-dona.webp",
    sample: true,
  },
  {
    slug: "kalam",
    service: "Website",
    name: "Kalam",
    what: "a website for a pottery studio",
    line: "Shop the new batch or book a pottery class.",
    text: "A website and online store for a pottery studio. The pots do the talking, and booking a class is always one tap away.",
    points: ["Shop page with prices and stock", "Class booking for beginners", "Calm design that lets the photos lead"],
    image: "/images/work-kalam.webp",
    sample: true,
  },
  {
    slug: "kadai",
    service: "Software",
    name: "Kadai",
    what: "billing software for a shop",
    line: "Bills, stock and daily sales in one screen.",
    text: "Billing software for a grocery shop. The owner opens one page in the morning and knows how the day is going.",
    points: [
      "New bill in a few taps, UPI or cash",
      "Warning when an item runs low",
      "Weekly sales without a calculator",
    ],
    image: "/images/work-kadai.webp",
    sample: true,
  },
  {
    slug: "bloom",
    service: "Video editing",
    name: "Bloom",
    what: "a reel for a perfume launch",
    line: "A 15 second product video, cut for Instagram.",
    text: "A short product video for a perfume launch, edited for Instagram Reels first and then resized for YouTube Shorts.",
    points: ["Product on screen in the first second", "Cuts timed to the music", "Soft pink colour across every clip"],
    image: "/images/work-bloom.webp",
    sample: true,
  },
  {
    slug: "rosa",
    service: "Website",
    name: "Rosa",
    what: "a landing page for a perfume",
    line: "One page, one product, one button.",
    text: "A single landing page for a new perfume. It explains the smell in plain words and asks for one thing: order a sample.",
    points: [
      "One clear action on the page",
      "The three layers of the perfume, explained simply",
      "Made to open fast from an Instagram ad",
    ],
    image: "/images/work-rosa.webp",
    sample: true,
  },
];
