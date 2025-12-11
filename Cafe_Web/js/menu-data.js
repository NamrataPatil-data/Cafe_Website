// Menu Data - All food items for Namrata's Cafe
const menuItems = [
  // Coffee
  {
    id: 1,
    name: "Cappuccino",
    category: "coffee",
    price: 120,
    description: "Rich espresso with steamed milk and foam",
    image: "assets/coffee.png"
  },
  {
    id: 2,
    name: "Latte",
    category: "coffee",
    price: 130,
    description: "Smooth espresso with steamed milk and latte art",
    image: "assets/coffee.png"
  },
  {
    id: 3,
    name: "Espresso",
    category: "coffee",
    price: 100,
    description: "Strong and bold Italian coffee",
    image: "assets/coffee.png"
  },
  {
    id: 4,
    name: "Mocha",
    category: "coffee",
    price: 150,
    description: "Chocolate and espresso blend with whipped cream",
    image: "assets/coffee.png"
  },
  {
    id: 5,
    name: "Cold Brew",
    category: "coffee",
    price: 140,
    description: "Smooth cold-steeped coffee served over ice",
    image: "assets/coffee.png"
  },
  
  // Pizza
  {
    id: 6,
    name: "Margherita Pizza",
    category: "pizza",
    price: 250,
    description: "Classic tomato, mozzarella, and basil",
    image: "assets/pizza.png"
  },
  {
    id: 7,
    name: "Pepperoni Pizza",
    category: "pizza",
    price: 300,
    description: "Loaded with pepperoni and cheese",
    image: "assets/pizza.png"
  },
  {
    id: 8,
    name: "Veggie Supreme",
    category: "pizza",
    price: 280,
    description: "Fresh vegetables with mozzarella",
    image: "assets/pizza.png"
  },
  {
    id: 9,
    name: "BBQ Chicken Pizza",
    category: "pizza",
    price: 320,
    description: "Grilled chicken with BBQ sauce",
    image: "assets/pizza.png"
  },
  
  // Burgers
  {
    id: 10,
    name: "Classic Burger",
    category: "burger",
    price: 180,
    description: "Beef patty with lettuce, tomato, and cheese",
    image: "assets/burger.png"
  },
  {
    id: 11,
    name: "Chicken Burger",
    category: "burger",
    price: 170,
    description: "Grilled chicken with special sauce",
    image: "assets/burger.png"
  },
  {
    id: 12,
    name: "Veggie Burger",
    category: "burger",
    price: 160,
    description: "Plant-based patty with fresh veggies",
    image: "assets/burger.png"
  },
  {
    id: 13,
    name: "Double Cheese Burger",
    category: "burger",
    price: 220,
    description: "Two patties with double cheese",
    image: "assets/burger.png"
  },
  
  // Sandwiches
  {
    id: 14,
    name: "Club Sandwich",
    category: "sandwich",
    price: 150,
    description: "Triple-decker with chicken, bacon, and veggies",
    image: "assets/sandwich.png"
  },
  {
    id: 15,
    name: "Grilled Cheese",
    category: "sandwich",
    price: 120,
    description: "Melted cheese on toasted bread",
    image: "assets/sandwich.png"
  },
  {
    id: 16,
    name: "Veggie Sandwich",
    category: "sandwich",
    price: 130,
    description: "Fresh vegetables with mayo",
    image: "assets/sandwich.png"
  },
  {
    id: 17,
    name: "Chicken Sandwich",
    category: "sandwich",
    price: 140,
    description: "Grilled chicken with lettuce and tomato",
    image: "assets/sandwich.png"
  },
  
  // Sweets
  {
    id: 18,
    name: "Chocolate Cake",
    category: "sweets",
    price: 100,
    description: "Rich chocolate cake with frosting",
    image: "assets/sweets.png"
  },
  {
    id: 19,
    name: "Cheesecake",
    category: "sweets",
    price: 120,
    description: "Creamy New York style cheesecake",
    image: "assets/sweets.png"
  },
  {
    id: 20,
    name: "Macarons",
    category: "sweets",
    price: 80,
    description: "Assorted French macarons (3 pieces)",
    image: "assets/sweets.png"
  },
  {
    id: 21,
    name: "Croissant",
    category: "sweets",
    price: 70,
    description: "Buttery French pastry",
    image: "assets/sweets.png"
  },
  {
    id: 22,
    name: "Donuts",
    category: "sweets",
    price: 60,
    description: "Glazed donuts (2 pieces)",
    image: "assets/sweets.png"
  },
  
  // Drinks
  {
    id: 23,
    name: "Fresh Orange Juice",
    category: "drinks",
    price: 80,
    description: "Freshly squeezed orange juice",
    image: "assets/drinks.png"
  },
  {
    id: 24,
    name: "Mango Smoothie",
    category: "drinks",
    price: 100,
    description: "Creamy mango smoothie",
    image: "assets/drinks.png"
  },
  {
    id: 25,
    name: "Iced Tea",
    category: "drinks",
    price: 70,
    description: "Refreshing lemon iced tea",
    image: "assets/drinks.png"
  },
  {
    id: 26,
    name: "Berry Blast",
    category: "drinks",
    price: 110,
    description: "Mixed berry smoothie",
    image: "assets/drinks.png"
  },
  {
    id: 27,
    name: "Mint Mojito",
    category: "drinks",
    price: 90,
    description: "Non-alcoholic mint mojito",
    image: "assets/drinks.png"
  }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = menuItems;
}
