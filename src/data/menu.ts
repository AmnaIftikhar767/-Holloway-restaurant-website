// =====================================================================
// MENU — add, remove or edit dishes here. Images go in /public/images/menu
// =====================================================================

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  tags?: string[]; // e.g. "Chef's Pick", "Spicy", "Vegetarian"
  featured?: boolean;
};

export const CATEGORIES = ["Starters", "Burgers", "Steaks & Grill", "Smokehouse BBQ", "Sides", "Desserts", "Drinks"];

const img = (file: string) => `/images/menu/${file}`;

export const MENU: MenuItem[] = [
  // ----- Starters -----
  { id: "wings", name: "Buffalo Wings", category: "Starters", price: 16, image: img("wings.jpg"), tags: ["Spicy"], description: "Crispy wings tossed in house buffalo sauce, blue cheese dip and celery." },
  { id: "crab-cakes", name: "Maryland Crab Cakes", category: "Starters", price: 22, image: img("crab-cakes.jpg"), description: "Jumbo lump crab, lemon remoulade and pickled fennel." },
  { id: "chowder", name: "New England Clam Chowder", category: "Starters", price: 14, image: img("clam-chowder.jpg"), description: "Creamy chowder served in a warm sourdough bread bowl." },

  // ----- Burgers -----
  { id: "smash", name: "Holloway Smash Burger", category: "Burgers", price: 19, image: img("burger-smash.jpg"), tags: ["Chef's Pick"], featured: true, description: "Two smashed patties, American cheese, pickles and secret sauce on brioche." },
  { id: "bbq-burger", name: "Bacon BBQ Burger", category: "Burgers", price: 21, image: img("burger-bbq.jpg"), description: "Applewood bacon, crispy onion rings, cheddar and smoky BBQ glaze." },
  { id: "truffle-burger", name: "Truffle Mushroom Burger", category: "Burgers", price: 23, image: img("burger-truffle.jpg"), description: "Wild mushrooms, swiss cheese and black truffle aioli." },

  // ----- Steaks & Grill -----
  { id: "ribeye", name: "16oz Prime Ribeye", category: "Steaks & Grill", price: 58, image: img("ribeye.jpg"), tags: ["Chef's Pick"], featured: true, description: "Dry-aged 28 days, wood-fired and finished with herb butter." },
  { id: "filet", name: "8oz Filet Mignon", category: "Steaks & Grill", price: 54, image: img("filet.jpg"), featured: true, description: "Center-cut tenderloin, red wine jus and whipped potatoes." },
  { id: "salmon", name: "Cedar Plank Salmon", category: "Steaks & Grill", price: 34, image: img("salmon.jpg"), description: "Wild salmon, maple glaze, lemon and grilled asparagus." },

  // ----- Smokehouse BBQ -----
  { id: "brisket", name: "Texas Smoked Brisket", category: "Smokehouse BBQ", price: 32, image: img("brisket.jpg"), featured: true, description: "14-hour oak-smoked brisket, pickles, onions and white bread." },
  { id: "ribs", name: "Baby Back Ribs", category: "Smokehouse BBQ", price: 36, image: img("ribs.jpg"), description: "Full rack, slow-smoked and glazed with bourbon BBQ sauce." },

  // ----- Sides -----
  { id: "fries", name: "Truffle Parmesan Fries", category: "Sides", price: 11, image: img("fries.jpg"), tags: ["Vegetarian"], description: "Hand-cut fries, truffle oil, parmesan and parsley." },
  { id: "mac", name: "Skillet Mac & Cheese", category: "Sides", price: 13, image: img("mac-cheese.jpg"), tags: ["Vegetarian"], description: "Three-cheese blend baked with a golden breadcrumb crust." },

  // ----- Desserts -----
  { id: "cheesecake", name: "New York Cheesecake", category: "Desserts", price: 12, image: img("cheesecake.jpg"), description: "Classic baked cheesecake with fresh strawberry sauce." },
  { id: "apple-pie", name: "Apple Pie à la Mode", category: "Desserts", price: 11, image: img("apple-pie.jpg"), description: "Warm cinnamon apple pie with vanilla bean ice cream." },

  // ----- Drinks -----
  { id: "milkshake", name: "Classic Milkshake", category: "Drinks", price: 9, image: img("milkshake.jpg"), description: "Vanilla, chocolate or strawberry, topped with whipped cream." },
  { id: "old-fashioned", name: "Holloway Old Fashioned", category: "Drinks", price: 16, image: img("old-fashioned.jpg"), description: "Bourbon, demerara, bitters and a twist of orange. 21+ only." },
];

export function findItem(id: string) {
  return MENU.find((item) => item.id === id);
}
