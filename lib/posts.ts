import { site } from "./site";

/** In text, [words](link) becomes a link. */
export type Post = {
  slug: string;
  service: string;
  title: string;
  /** Title and description shown on Google */
  seoTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  /** The same picture drawn wide for computers, with room for the title on the left */
  wide: string;
  /** Wall colour of the picture, and the text colour that is easy to read on it */
  wall: string;
  text: "ink" | "white";
  date: string;
  author: string;
  minutes: number;
  intro: string;
  sections: {
    heading: string;
    /** Two sections in a row with this stand side by side */
    pair?: boolean;
    text?: string[];
    list?: string[];
    after?: string;
    table?: { head: string[]; rows: string[][] };
  }[];
};

const author = site.name;

export const posts: Post[] = [
  {
    slug: "small-business-website-cost",
    service: "Website",
    title: "How much does a small business website cost?",
    seoTitle: "Small Business Website Cost in India: What You Pay For",
    description:
      "What a small business website costs in India, what changes the price, the yearly costs people forget, and what to ask a freelance website developer.",
    image: "/images/blog-website-cost.webp",
    imageAlt: "Laptop with a website, next to coins, a calculator and a cup of coffee",
    wide: "/images/blog-website-cost-wide.webp",
    wall: "#F8C3AA",
    text: "ink",
    date: "2026-12-23",
    author,
    minutes: 4,
    intro:
      "Ask five people for a website price and you will get five very different numbers. That is normal. A website can be one page or a full store, and the price follows the work. Here is what you are really paying for.",
    sections: [
      {
        heading: "The short answer",
        text: [
          "Published guides give a wide range. [Hostinger's guide for India](https://www.hostinger.com/in/tutorials/website-cost), for example, puts a small business website of 5 to 15 pages at ₹10,000 to ₹80,000, and an online store built by an agency at ₹1,50,000 or more.",
          "Use numbers like these to get a feel for the market, not as a quote. Two sites with the same number of pages can need very different amounts of work.",
        ],
      },
      {
        heading: "What changes the price",
        table: {
          head: ["What you need", "Effect on the price"],
          rows: [
            ["A few pages with a contact form", "Lowest, because the parts are well known"],
            ["Your own design instead of a ready made theme", "Higher, because each page is drawn for you"],
            ["Online payments and a product list", "Higher, because money and stock need careful testing"],
            ["Booking, logins or a members area", "Higher, because the site has to remember people"],
            ["Photos and text written for you", "Extra, but often the best money you spend"],
          ],
        },
      },
      {
        heading: "Costs that come back every year",
        text: ["Building the site is a one time cost. Keeping it online is not. Ask about these before you say yes:"],
        list: [
          "The domain, which is your address on the internet",
          "Hosting, which keeps the site online. The same guide puts domain and hosting together at about ₹3,000 to ₹8,000 a year for a small WordPress site",
          "Paid plugins or themes, if the site uses any",
          "Updates and small changes, if you do not want to do them yourself",
        ],
      },
      {
        heading: "How to spend less without a bad website",
        list: [
          "Start with three to five pages: home, services, about and contact cover most small businesses.",
          "Keep your photos, prices and text ready. Waiting for them is what slows most projects.",
          "Launch the simple version first. Add booking or a store when customers ask for it.",
          "Buy the domain in your own name, even if someone else sets it up.",
        ],
      },
      {
        heading: "Questions to ask a freelance website developer",
        list: [
          "Is this the full price, and what is not included?",
          "What will I pay every year after the site is live?",
          "Do I get the code, the design files and the domain?",
          "Will the site have page titles, descriptions and a sitemap for Google?",
          "Who fixes it if something breaks next month?",
        ],
        after:
          "A good developer answers all five without getting uncomfortable. If you want our answers for your project, tell us about it on the [contact page](/contact) and you will get the full price first.",
      },
    ],
  },
  {
    slug: "app-or-website",
    service: "App",
    title: "Do you need an app, or is a website enough?",
    seoTitle: "App or Website for a Small Business? How to Choose",
    description:
      "Should your small business build a mobile app or a website? A simple way to decide, with examples, costs to expect and when to have both.",
    image: "/images/blog-app-or-website.webp",
    imageAlt: "A laptop showing a website beside a phone showing an app",
    wide: "/images/blog-app-or-website-wide.webp",
    wall: "#EE5123",
    text: "white",
    date: "2026-12-23",
    author,
    minutes: 3,
    intro:
      "An app feels like the bigger, better choice. For many small businesses it is not. The right answer depends on one thing: how often the same person will come back.",
    sections: [
      {
        heading: "Start with one question",
        text: [
          "Will the same customer use this every week? If yes, think about an app. If most people come once, look at your prices and call you, a website does the job.",
        ],
      },
      {
        heading: "A website is enough when",
        pair: true,
        list: [
          "People find you through Google, Instagram or a shared link",
          "They need your services, photos, prices, address and phone number",
          "They book or order now and then",
          "You want to change text and prices quickly",
        ],
        after: "Nobody has to install anything, so a website is also the easiest way to be found by new customers.",
      },
      {
        heading: "An app is worth it when",
        pair: true,
        list: [
          "Customers order or book again and again",
          "You need notifications, such as an order that is on its way",
          "It has to work with a weak or missing internet connection",
          "Your staff uses it all day, for attendance, stock or deliveries",
        ],
      },
      {
        heading: "How they compare",
        table: {
          head: ["", "Website", "App"],
          rows: [
            ["To start using it", "Open a link", "Install from a store"],
            ["Found on Google", "Yes", "Mostly through the store"],
            ["Notifications", "Limited", "Strong"],
            ["Changes", "Live at once", "Store review and an update"],
            ["Cost to build", "Lower", "Higher"],
          ],
        },
      },
      {
        heading: "A safe way to begin",
        text: [
          "Build the website first and watch what people do. If the same customers keep coming back to order, you have a real reason to build an app, and you already know which screens it needs.",
          "Not sure which side you are on? Tell us what your business does on the [contact page](/contact). If a website is enough, we will say so. You can also read more about our [website development](/services/website-development) and [app development](/services/app-development).",
        ],
      },
    ],
  },
  {
    slug: "shoot-a-reel-on-your-phone",
    service: "Video editing",
    title: "How to shoot a reel on your phone that is easy to edit",
    seoTitle: "How to Shoot Reels on Your Phone: Tips From Video Editors",
    description:
      "Phone settings, light, sound and shot ideas that make your Instagram Reel easier to edit, plus how to send clips to a video editor without losing quality.",
    image: "/images/blog-shoot-a-reel.webp",
    imageAlt: "Phone on a tripod filming a perfume bottle in front of a ring light",
    wide: "/images/blog-shoot-a-reel-wide.webp",
    wall: "#3A4055",
    text: "white",
    date: "2026-12-23",
    author,
    minutes: 4,
    intro:
      "A good edit starts before the editor opens your clips. You do not need a camera. You need a phone, some light and ten careful minutes.",
    sections: [
      {
        heading: "Set up the phone once",
        list: [
          "Clean the lens. A soft, cloudy picture is often just a fingerprint.",
          "Use the back camera. It is usually sharper than the selfie camera.",
          "Record in 1080p or 4K, and keep the same setting for every clip.",
          "Hold the phone upright for Reels and Shorts.",
          "Tap and hold on your subject to lock focus and brightness.",
        ],
      },
      {
        heading: "Light first, then background",
        text: [
          "Stand facing a window, not with your back to it. Daylight from the side or front is enough for most products and faces. Switch off mixed yellow and white bulbs, because they make colours hard to fix later.",
          "Then look behind the subject. Remove anything you would not want in the final video.",
        ],
      },
      {
        heading: "Shoot more pieces, not longer clips",
        text: ["Editors love short, steady clips with a clear action. For a product reel, try to get these:"],
        list: [
          "One wide shot that shows the whole scene",
          "Two or three close shots of texture, label or detail",
          "One shot with a hand using the product",
          "One moving shot, going slowly in one direction",
          "Three extra seconds before and after every action, so there is room to cut",
        ],
      },
      {
        heading: "Get clean sound",
        text: [
          "If you speak in the reel, sound matters more than picture. Switch off the fan, stay close to the phone, and record in a room with curtains or a bed. A small clip on microphone is a good first thing to buy.",
        ],
      },
      {
        heading: "Send clips without losing quality",
        text: [
          "Chat apps make video files smaller, and the quality does not come back. Upload the original files to Google Drive or a shared folder and send the link. Add a short note with the length you want, one reel you like, and the text that must appear.",
          "Have clips ready already? See how our [video editing](/services/video-editing) works, or send your idea from the [contact page](/contact).",
        ],
      },
    ],
  },
];
