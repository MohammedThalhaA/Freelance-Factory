import { place } from "./site";

export type Service = {
  slug: string;
  /** Short name used on cards and chips */
  name: string;
  /** Full name used in links, because this is what people search for */
  full: string;
  /** Google title and description */
  title: string;
  description: string;
  heading: [string, string];
  lead: string;
  image: string;
  imageAlt: string;
  makes: { title: string; text: string }[];
  included: string[];
  faqs: { q: string; a: string }[];
  post: string;
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Website",
    full: "Website development",
    title: `Freelance Website Developer in ${place}`,
    description: `Hire freelance website developers in ${place} for business websites, online stores and landing pages. You know the full price before any work starts.`,
    heading: ["Freelance", "website development"],
    lead: "We design and build websites for shops, clinics, studios, restaurants and new brands. Your site loads fast, works on every phone and is set up for Google search from the first day.",
    image: "/images/service-website.webp",
    imageAlt: "Sample websites for a pottery studio and a perfume brand",
    makes: [
      { title: "Business websites", text: "Your services, photos, prices and contact details in one clear place." },
      { title: "Online stores", text: "Products, a cart, UPI and card payments, and an order list you can manage." },
      { title: "Landing pages", text: "One focused page for an ad, an offer or an event." },
      { title: "Website redesign", text: "We keep what works on your old site and rebuild the rest." },
    ],
    included: [
      "Layouts for phone, tablet and computer",
      "Page titles, descriptions and a sitemap for Google",
      "WhatsApp, call and map buttons",
      "A short lesson on how to update the site",
    ],
    faqs: [
      {
        q: "How much does a website cost?",
        a: "It depends on the number of pages and what the site has to do. A few pages with a contact form cost much less than an online store. Tell us what you need and you get the full price before any work starts.",
      },
      {
        q: "How long does it take to build a website?",
        a: "You get a date together with the price. Most websites get delayed by missing photos and text, so keeping those ready helps a lot.",
      },
      {
        q: "Will my website come up on Google?",
        a: "We set up the things Google needs: clear page titles, fast pages, a sitemap and text that uses the words your customers search for. Nobody can promise the first place, but a good setup gives you a fair chance.",
      },
      {
        q: "Do I own the website?",
        a: "Yes. When the project is done and paid, the design, the code and the domain belong to you.",
      },
    ],
    post: "small-business-website-cost",
  },
  {
    slug: "app-development",
    name: "App",
    full: "App development",
    title: `Freelance App Developer in ${place}, Android and iPhone`,
    description: `Freelance app developers in ${place} for Android and iPhone. Ordering, booking and staff apps for small businesses, with the price agreed first.`,
    heading: ["Freelance", "app development"],
    lead: "We make mobile apps for Android and iPhone. Take orders, accept bookings, or give your staff one simple tool. We start with the few screens that matter most and grow from there.",
    image: "/images/service-app.webp",
    imageAlt: "Sample donut ordering app on three phones",
    makes: [
      { title: "Ordering and delivery apps", text: "A menu, a cart, payments and live order tracking." },
      { title: "Booking apps", text: "Open slots, reminders and a calendar for salons, clinics and classes." },
      { title: "Staff apps", text: "Attendance, tasks and daily reports from any phone." },
      { title: "First version of a new idea", text: "A small working app you can put in front of real people early." },
    ],
    included: [
      "One project for both Android and iPhone",
      "Screen designs you approve before we code",
      "Help with Play Store and App Store listing",
      "Fixes after launch, agreed in the price",
    ],
    faqs: [
      {
        q: "Can you make the app for both Android and iPhone?",
        a: "Yes. Both apps can come from one project, so you do not pay for two separate apps.",
      },
      {
        q: "How much does it cost to make an app?",
        a: "The cost depends on the number of screens, payments, logins and what happens behind the app. Send us your idea in plain words. We list the screens and give you the full price first.",
      },
      {
        q: "Who puts the app on the Play Store and App Store?",
        a: "You own the store accounts, so the app stays in your name. We help you open them and send the app for review. Google charges a one time fee and Apple charges every year.",
      },
      {
        q: "Do I need an app or a website?",
        a: "If people will use it once or twice, a website is usually enough. If they will come back every week, an app can be worth it. If a website is enough for you, we will tell you.",
      },
    ],
    post: "app-or-website",
  },
  {
    slug: "software-development",
    name: "Software",
    full: "Software development",
    title: `Custom Software and Billing Software Developer in ${place}`,
    description: `Custom software development in ${place} for shops and small teams: billing software, stock tracking, customer records and reports, made around how you work.`,
    heading: ["Custom", "software development"],
    lead: "We write software for shops and small teams. Billing, stock, customers and reports in one place, made around the way you already work.",
    image: "/images/service-software.webp",
    imageAlt: "Sample billing software for a shop, with sales, bills and stock",
    makes: [
      { title: "Billing software", text: "Quick bills, GST details, and a record of UPI and cash payments." },
      { title: "Stock tracking", text: "Know what is running low before a customer asks for it." },
      { title: "Customer and order records", text: "Find any order or phone number in seconds." },
      { title: "Reports", text: "Daily and monthly numbers without copying from one sheet to another." },
    ],
    included: [
      "Works in the browser on computer and phone",
      "Separate logins for owner and staff",
      "Your Excel data moved in for you",
      "A backup plan, explained in plain words",
    ],
    faqs: [
      {
        q: "Why not use ready made billing software?",
        a: "If a ready made tool fits your shop, use it. Custom software makes sense when you keep working around the tool, pay for things you never use, or copy the same data into three places.",
      },
      {
        q: "How much does custom software cost?",
        a: "We price it by what it has to do. Many shops start with billing alone and add stock and reports later, which keeps the first cost small. You see the full price before we begin.",
      },
      {
        q: "Can you move my data from Excel?",
        a: "Yes. Send us a sample sheet and we will tell you what can move across and what needs cleaning first.",
      },
      {
        q: "What happens if something breaks?",
        a: "You message the person who built it. What we fix and for how long is written down with the price.",
      },
    ],
    post: "app-or-website",
  },
  {
    slug: "video-editing",
    name: "Video editing",
    full: "Video editing",
    title: `Freelance Video Editor in ${place} for Reels and YouTube`,
    description: `Freelance video editing in ${place} for Instagram Reels, YouTube videos, Shorts and ads. Send your clips and get a clean, ready to post video.`,
    heading: ["Freelance", "video editing"],
    lead: "Send us your clips and we turn them into videos people finish watching. Instagram Reels, YouTube videos, Shorts, product ads and event films, with captions, colour and clean sound.",
    image: "/images/service-video.webp",
    imageAlt: "Sample perfume ad open in a video editor and on a phone",
    makes: [
      { title: "Reels and Shorts", text: "Fast cuts, captions and a strong first second." },
      { title: "YouTube videos", text: "Long videos with the slow parts removed, plus titles and music." },
      { title: "Ads and product videos", text: "Short films that show what you sell and what to do next." },
      { title: "Event videos", text: "Hours of footage cut down to the moments you want to keep." },
    ],
    included: [
      "Captions that are easy to read on a phone",
      "Colour and sound cleaned up",
      "Sizes for Reels, Shorts and YouTube",
      "Music that is safe to post",
    ],
    faqs: [
      {
        q: "How do I send my videos?",
        a: "Put the clips in Google Drive or any shared folder and send us the link. Send the original files, because clips sent through chat apps lose quality.",
      },
      {
        q: "How much does video editing cost?",
        a: "It depends on the length, how much footage there is and the style of edit. A simple reel costs less than a full YouTube video. You get the price before we start.",
      },
      {
        q: "How many changes can I ask for?",
        a: "We agree on the number of change rounds together with the price, so there is no surprise later.",
      },
      {
        q: "Can you edit videos every month?",
        a: "Yes. Tell us how many reels or videos you post each month and we will give you one monthly price.",
      },
    ],
    post: "shoot-a-reel-on-your-phone",
  },
];

export const serviceByName = (name: string) => services.find((s) => s.name === name)!;
