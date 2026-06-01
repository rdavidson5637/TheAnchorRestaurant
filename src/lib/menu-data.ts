export type MenuCategory = "starters" | "mains" | "desserts" | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  tags?: ("V" | "GF")[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "harbour-chowder",
    name: "Harbour Chowder",
    description: "Creamy smoked haddock and potato chowder with sourdough bread (GF option)",
    price: "£8.50",
    category: "starters",
    tags: ["GF"],
  },
  {
    id: "garlic-prawns",
    name: "Garlic King Prawns",
    description: "Pan-fried in garlic butter and white wine, served with crusty bread",
    price: "£10",
    category: "starters",
  },
  {
    id: "calamari",
    name: "Crispy Calamari",
    description: "Lightly battered squid with lemon aioli and chilli dipping sauce",
    price: "£9",
    category: "starters",
  },
  {
    id: "soup-day",
    name: "Soup of the Day",
    description: "Ask your server for today's selection",
    price: "£7",
    category: "starters",
    tags: ["V", "GF"],
  },
  {
    id: "salmon-blini",
    name: "Smoked Salmon Blini",
    description: "House-cured salmon, cream cheese, capers on warm blini",
    price: "£11",
    category: "starters",
  },
  {
    id: "sea-bass",
    name: "Grilled Sea Bass",
    description: "Pan-seared fillet, samphire, new potatoes, lemon butter sauce",
    price: "£22",
    category: "mains",
    tags: ["GF"],
  },
  {
    id: "ribeye",
    name: "Anchor Ribeye 10oz",
    description: "Dry-aged ribeye, hand-cut chips, roasted tomato, peppercorn sauce",
    price: "£28",
    category: "mains",
  },
  {
    id: "fish-chips",
    name: "Fish & Chips",
    description: "Beer-battered haddock, chunky chips, mushy peas, tartare sauce",
    price: "£16",
    category: "mains",
  },
  {
    id: "linguine",
    name: "Seafood Linguine",
    description: "King prawns, mussels, squid in a rich tomato and white wine sauce",
    price: "£19",
    category: "mains",
  },
  {
    id: "chicken",
    name: "Chicken Supreme",
    description: "Roasted breast, dauphinoise potato, tenderstem broccoli, white wine jus",
    price: "£18",
    category: "mains",
    tags: ["GF"],
  },
  {
    id: "risotto",
    name: "Mushroom Risotto",
    description: "Wild mushroom and truffle risotto, parmesan crisp, fresh herbs",
    price: "£15",
    category: "mains",
    tags: ["V", "GF"],
  },
  {
    id: "catch-day",
    name: "Catch of the Day",
    description: "Ask your server",
    price: "Market price",
    category: "mains",
  },
  {
    id: "sticky-toffee",
    name: "Sticky Toffee Pudding",
    description: "Classic warm pudding, toffee sauce, vanilla ice cream",
    price: "£7.50",
    category: "desserts",
  },
  {
    id: "creme-brulee",
    name: "Crème Brûlée",
    description: "Classic vanilla with shortbread biscuit",
    price: "£7",
    category: "desserts",
    tags: ["GF"],
  },
  {
    id: "fondant",
    name: "Chocolate Fondant",
    description: "Warm dark chocolate fondant, raspberry coulis, clotted cream",
    price: "£8",
    category: "desserts",
  },
  {
    id: "cheese-board",
    name: "Cheese Board",
    description: "Selection of local cheeses, chutney, crackers, grapes",
    price: "£10",
    category: "desserts",
  },
];

export const DRINKS_SECTION = {
  title: "Drinks",
  items: [
    "House wines from £5 a glass",
    "Local craft beers",
    "Soft drinks",
    "Hot drinks",
  ],
  note: "Full drinks menu available at your table.",
};

export const FEATURED_DISHES = [
  {
    name: "Harbour Chowder",
    description: "Creamy smoked haddock and potato chowder, served with sourdough",
    price: "£8.50",
    gradient: "from-slate-800 via-teal-900 to-slate-900",
  },
  {
    name: "Grilled Sea Bass",
    description: "Pan-seared fillet with samphire, new potatoes and lemon butter",
    price: "£22",
    gradient: "from-slate-900 via-blue-900 to-slate-800",
  },
  {
    name: "Anchor Ribeye",
    description: "10oz dry-aged ribeye, hand-cut chips, roasted tomato and peppercorn sauce",
    price: "£28",
    gradient: "from-stone-900 via-amber-950 to-stone-900",
  },
];

export const TESTIMONIALS = [
  {
    text: "Absolutely stunning food, the sea bass was incredible. Best restaurant in Carrickfergus by far. Will be back next weekend!",
    author: "Sarah M",
    date: "2 weeks ago",
  },
  {
    text: "Celebrated our anniversary here and the staff went above and beyond. Atmosphere was perfect.",
    author: "James T",
    date: "1 month ago",
  },
  {
    text: "The chowder is legendary. Portions are generous and prices are very fair for the quality.",
    author: "Donna R",
    date: "3 weeks ago",
  },
];

export const TEAM = [
  {
    name: "Daniel McAllister",
    role: "Head Chef",
    bio: "Daniel leads our kitchen with over 20 years of experience in seafood and grill cooking. His passion for local ingredients shapes every dish on our menu.",
    initials: "DM",
  },
  {
    name: "Claire Hughes",
    role: "Front of House Manager",
    bio: "Claire ensures every guest feels welcome from the moment they arrive. Her warmth and attention to detail make dining at The Anchor unforgettable.",
    initials: "CH",
  },
  {
    name: "Patrick Doran",
    role: "Sous Chef",
    bio: "Patrick brings creativity and precision to our kitchen team. A Carrickfergus native, he knows the harbour and its bounty better than anyone.",
    initials: "PD",
  },
];

export const VALUES = [
  {
    title: "Locally Sourced",
    description: "We work with fishermen, farmers and producers across County Antrim. Every ingredient on your plate has a story rooted in our community.",
    icon: "🌊",
  },
  {
    title: "Family Run",
    description: "The McAllister family has welcomed guests to The Anchor since 2008. We treat every table as if you were dining in our own home.",
    icon: "🏠",
  },
  {
    title: "Seasonal Menu",
    description: "Our menu evolves with the seasons and the catch of the day. What you enjoy today reflects what's freshest right now on the Antrim Coast.",
    icon: "🍽️",
  },
];
