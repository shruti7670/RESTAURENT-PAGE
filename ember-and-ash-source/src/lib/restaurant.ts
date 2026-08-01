import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import dish4 from "@/assets/dish-4.jpg";

export const RESTAURANT = {
  name: "Ember & Ash",
  tagline: "Cooked over live fire, since sundown.",
  cuisine: "Basque-inspired wood-fire grill",
  city: "Pearl District, Portland",
  address: "412 NW Flanders St, Portland, OR 97209",
  phone: "(503) 555-0184",
  email: "hello@emberandash.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Reservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
] as const;

export type Dish = {
  name: string;
  description: string;
  price: string;
  image: string;
  tag: string;
};

export const DISHES: Dish[] = [
  {
    name: "Whole Turbot, Burnt Lemon",
    description:
      "Line-caught turbot clamped in a grill basket over oak coals, basted with cider vinegar and its own fat.",
    price: "$68",
    image: dish1,
    tag: "From the coals",
  },
  {
    name: "60-Day Rib Chop",
    description:
      "Dry-aged in-house, salted the night before, rested on the ember bench and finished with bone marrow.",
    price: "$94",
    image: dish2,
    tag: "For two",
  },
  {
    name: "Charred Hispi Cabbage",
    description:
      "Split, blistered black, dressed in brown butter, toasted hazelnut and a spoon of fermented chili.",
    price: "$24",
    image: dish3,
    tag: "Garden fire",
  },
  {
    name: "Burnt Basque Cheesecake",
    description:
      "Baked hard and fast in the wood oven until the top scorches. Served warm, barely set at the centre.",
    price: "$16",
    image: dish4,
    tag: "Sweet ash",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "The smell hits you at the door and never lets go. That turbot is the best thing I ate all year.",
    name: "Marisol Vance",
    role: "Regular since opening night",
    stars: 5,
  },
  {
    quote:
      "A dining room that feels like a secret. Fire, wine, low light — nothing else needed.",
    name: "Idris Bell",
    role: "Portland Monthly",
    stars: 5,
  },
  {
    quote:
      "We came for the rib chop and stayed three hours. The staff read the table perfectly.",
    name: "Hana Okonkwo",
    role: "Anniversary dinner",
    stars: 5,
  },
];

export const PRESS = [
  "Portland Monthly",
  "Eater PDX",
  "Willamette Week",
  "Bon Appétit",
  "The Oregonian",
  "Food & Wine",
];

export const HOURS = [
  { day: "Tuesday – Thursday", time: "5:30pm – 10pm" },
  { day: "Friday – Saturday", time: "5pm – 11:30pm" },
  { day: "Sunday", time: "5pm – 9pm" },
  { day: "Monday", time: "Closed" },
];
