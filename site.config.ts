import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Sugar & Sage",
  tagline: "Thoughtfully designed custom cakes in Markham, for pickup.",
  category: "Custom celebration and wedding cakes",
  schemaType: "Bakery",
  area: "Markham, ON",
  siteUrl: "https://sugar-and-sage-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#7f9c82" },
  },

  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Custom cakes in Markham",
    headline: "Thoughtfully designed custom cakes",
    subhead: "Sugar & Sage makes custom cakes in Markham, from vintage piped and floral designs to nostalgic themed birthday cakes and wedding cakes. Pickup is in Markham. December and January inquiries go through the inquiry form.",
    primaryCta: { label: "Send an inquiry", href: "https://forms.gle/BFEcoJPobtdMAkfh7" },
    images: [
      { src: "/images/post-4.jpg", alt: "A colourful floral garden wedding cake from Sugar & Sage", width: 1022, height: 1362 },
      { src: "/images/post-3.jpg", alt: "A two tier silver vintage piped anniversary cake from Sugar & Sage", width: 1080, height: 1440 },
      { src: "/images/post-12.jpg", alt: "A soft blue vintage piped cake from Sugar & Sage", width: 1080, height: 1451 },
    ],
    secondaryCta: { label: "See the cakes", href: "#gallery" },
  },

  highlights: [
    "Vintage piped and floral cakes",
    "Nostalgic themed birthday cakes",
    "Wedding cakes",
    "Pickup in Markham",
  ],

  about: {
    title: "Welcome to Sugar & Sage",
    body: [
      "Sugar & Sage is a Markham custom cake studio. Posted work includes a colourful floral garden wedding cake that combined abstract and vintage styles, a 25th anniversary cake in silver vintage piping, nostalgic childhood themed birthday cakes, and seasonal cakes.",
      "Pickup is in Markham. The Instagram bio links a December and January inquiry form.",
    ],
    image: { src: "/images/post-4.jpg", alt: "A colourful floral garden wedding cake from Sugar & Sage", width: 1022, height: 1362 },
  },

  menu: {
    label: "Cakes",
    title: "What we make",
    variant: "list",
    showPrices: false,
    priceNote: "Use the inquiry form for details and availability.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Wedding cakes", description: "An October 17 post showed a colourful floral garden wedding cake that combined abstract and vintage styles." },
          { name: "Vintage piped cakes", description: "An October 21 post showed a 25th anniversary cake in silver vintage piping." },
          { name: "Nostalgic themed birthday cakes", description: "Posted work includes a Nanalan themed cake and a childhood themed birthday cake." },
          { name: "Seasonal and themed cakes", description: "Posted work includes a Halloween cake and sports and movie themed cakes." },
        ],
      },
    ],
    footnote: "Pickup is in Markham. December and January inquiries use the inquiry form, as posted in the bio.",
  },

  gallery: {
    title: "Recent cakes",
    items: [
      { src: "/images/post-4.jpg", width: 1022, height: 1362, alt: "A colourful floral garden wedding cake from Sugar & Sage", caption: "A floral garden wedding cake", href: "https://www.instagram.com/p/DemsN_VGmw0/" },
      { src: "/images/post-3.jpg", width: 1080, height: 1440, alt: "A two tier silver vintage piped anniversary cake from Sugar & Sage", caption: "A 25th anniversary cake", href: "https://www.instagram.com/p/Dew0rRlFJeg/" },
      { src: "/images/post-12.jpg", width: 1080, height: 1451, alt: "A soft blue vintage piped cake from Sugar & Sage", caption: "A soft blue cake", href: "https://www.instagram.com/p/DXx1vkKACbW/" },
      { src: "/images/post-11.jpg", width: 1080, height: 1917, alt: "A black and red corset style cake from Sugar & Sage", caption: "A corset style cake", href: "https://www.instagram.com/reel/DX5DdsFAc1m/" },
      { src: "/images/post-10.jpg", width: 480, height: 640, alt: "A cake painted with palette knife flower petals from Sugar & Sage", caption: "Palette knife petals", href: "https://www.instagram.com/p/DX-nI2vAI1p/" },
      { src: "/images/post-5.jpg", width: 640, height: 640, alt: "A cake with a green frog figure and piped details from Sugar & Sage", caption: "A Nanalan themed cake", href: "https://www.instagram.com/p/DeCgtxclHcV/" },
      { src: "/images/post-6.jpg", width: 640, height: 640, alt: "A blue cake with piped lettering from Sugar & Sage", caption: "A blue birthday cake", href: "https://www.instagram.com/p/DYe6Ln-gKGp/" },
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A childhood themed birthday cake from Sugar & Sage", caption: "A childhood themed cake", href: "https://www.instagram.com/reel/Df3YBgzpsLm/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "sugarandsage.to",
    embeds: ["https://www.instagram.com/p/Dew0rRlFJeg/", "https://www.instagram.com/p/DemsN_VGmw0/", "https://www.instagram.com/p/DXx1vkKACbW/"],
  },

  order: {
    label: "How to inquire",
    title: "Send a cake inquiry",
    intro: "December and January inquiries go through the inquiry form, as posted in the Instagram bio. Pickup is in Markham.",
    headerCtaLabel: "Send an inquiry",
    dmMessage: "Hi Sugar & Sage! I would like to inquire about a cake.\nDate needed:\nOccasion:\nDesign ideas:",
    links: [
      { label: "Send an inquiry", href: "https://forms.gle/BFEcoJPobtdMAkfh7" },
      { label: "Message on Instagram", href: "https://ig.me/m/sugarandsage.to" },
    ],
    note: "Pickup is in Markham.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I inquire?", a: "Use the December and January inquiry form linked in the Instagram bio, or send an Instagram message." },
    { q: "Where is pickup?", a: "The Instagram bio lists Markham, ON, for pickup." },
  ],

  contact: {
    title: "Contact",
    area: "Markham, ON, pickup",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/sugarandsage.to/" },
    ],
  },

  seo: {
    title: "Sugar & Sage | Custom cakes in Markham",
    description: "Markham custom cake studio making vintage piped, floral and themed celebration and wedding cakes. Pickup in Markham. Send an inquiry online.",
    keywords: ["Sugar & Sage", "custom cakes Markham", "vintage cakes Markham", "wedding cakes Markham"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
