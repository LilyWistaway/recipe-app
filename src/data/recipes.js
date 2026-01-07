/**
 * Data-only: this file contains static recipe data and exports a single
 * constant `RECIPES`. Do not add functions or runtime logic here.
 *
 * Recipe schema:
 * {
 *   id: string,         // URL-safe slug, unique
 *   title: string,
 *   description: string,
 *   timeMinutes: number,
 *   servings: number,
 *   tags: string[],
 *   ingredients: string[],
 *   steps: string[]
 * }
 */

export const RECIPES = [
  {
    id: "chicken-tikka-masala",
    title: "Chicken Tikka Masala",
    description:
      "Tender chicken in a spiced tomato-cream sauce, served with rice.",
    timeMinutes: 50,
    servings: 4,
    tags: ["dinner", "indian", "comfort"],
    ingredients: [
      "1.5 lb boneless chicken thighs, cut into 1-inch pieces",
      "1 cup plain yogurt",
      "2 tbsp garam masala",
      "1 tbsp tomato paste",
      "1 can (14 oz) crushed tomatoes",
      "1/2 cup heavy cream",
      "1 onion, finely chopped",
      "3 cloves garlic, minced",
      "1 tbsp grated ginger",
      "Salt and oil",
    ],
    steps: [
      "Marinate chicken with yogurt, garam masala and salt for 30 minutes.",
      "Sear chicken in oil until browned; set aside.",
      "Sauté onion, garlic and ginger until soft; add tomato paste and crushed tomatoes.",
      "Simmer sauce 10 minutes, stir in cream, return chicken and cook through.",
      "Adjust seasoning and serve with basmati rice or naan.",
    ],
  },

  {
    id: "lemon-garlic-roasted-salmon",
    title: "Lemon Garlic Roasted Salmon",
    description: "Simple oven-roasted salmon with lemon, garlic, and herbs.",
    timeMinutes: 20,
    servings: 2,
    tags: ["dinner", "seafood", "quick", "gluten-free"],
    ingredients: [
      "2 salmon fillets (6 oz each)",
      "2 tbsp olive oil",
      "2 cloves garlic, minced",
      "1 lemon, thinly sliced",
      "1 tbsp fresh dill or parsley",
      "Salt and pepper",
    ],
    steps: [
      "Preheat oven to 400°F (200°C).",
      "Place salmon on a baking sheet, rub with olive oil, garlic, salt and pepper.",
      "Top with lemon slices and roast 10-12 minutes until flaky.",
      "Garnish with herbs and serve with a green salad.",
    ],
  },

  {
    id: "classic-beef-chili",
    title: "Classic Beef Chili",
    description: "Hearty chili with ground beef, beans, and warm spices.",
    timeMinutes: 90,
    servings: 6,
    tags: ["dinner", "slow-cook", "comfort"],
    ingredients: [
      "1.5 lb ground beef",
      "1 onion, diced",
      "2 cloves garlic, minced",
      "1 can (14 oz) diced tomatoes",
      "1 can (15 oz) kidney beans, drained",
      "2 tbsp chili powder",
      "1 tbsp cumin",
      "Salt, pepper, oil",
    ],
    steps: [
      "Brown beef with onion and garlic; drain excess fat.",
      "Add spices, tomatoes and beans; bring to a simmer.",
      "Cover and cook low 45–60 minutes to meld flavors.",
      "Taste and adjust seasoning; serve with toppings like cheese and cilantro.",
    ],
  },

  {
    id: "vegetable-stir-fry-with-tofu",
    title: "Vegetable Stir-Fry with Tofu",
    description:
      "Crisp vegetables and pan-fried tofu in a savory soy-garlic sauce.",
    timeMinutes: 25,
    servings: 3,
    tags: ["vegetarian", "vegan-friendly", "quick"],
    ingredients: [
      "14 oz firm tofu, pressed and cubed",
      "2 cups broccoli florets",
      "1 red bell pepper, sliced",
      "1 carrot, julienned",
      "2 tbsp soy sauce",
      "1 tbsp rice vinegar",
      "1 tsp sesame oil",
      "2 cloves garlic, minced",
    ],
    steps: [
      "Pan-fry tofu until golden; set aside.",
      "Stir-fry vegetables until crisp-tender.",
      "Mix soy sauce, vinegar, sesame oil and garlic; add to pan with tofu.",
      "Toss to coat and serve over steamed rice or noodles.",
    ],
  },

  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    description: "Classic pizza with tomato, fresh mozzarella, and basil.",
    timeMinutes: 30,
    servings: 2,
    tags: ["pizza", "vegetarian", "weekend"],
    ingredients: [
      "1 ball pizza dough (store-bought or homemade)",
      "1/2 cup pizza sauce or crushed tomatoes",
      "8 oz fresh mozzarella, sliced",
      "Fresh basil leaves",
      "Olive oil and salt",
    ],
    steps: [
      "Preheat oven to highest temperature with a baking stone if available.",
      "Stretch dough, spread sauce, top with mozzarella and a drizzle of olive oil.",
      "Bake 8–12 minutes until crust is blistered and cheese melted.",
      "Scatter basil leaves before serving.",
    ],
  },

  {
    id: "banana-oat-pancakes",
    title: "Banana Oat Pancakes",
    description:
      "Wholesome pancakes made with bananas and oats — no refined flour.",
    timeMinutes: 15,
    servings: 2,
    tags: ["breakfast", "quick", "vegetarian"],
    ingredients: [
      "1 ripe banana",
      "1 cup rolled oats",
      "1 egg (or flax egg)",
      "1/2 cup milk",
      "1 tsp baking powder",
      "Pinch of salt and cinnamon",
    ],
    steps: [
      "Blend all ingredients until smooth.",
      "Heat a griddle and pour 1/4-cup batter for each pancake.",
      "Cook until bubbles form, flip and cook until golden.",
      "Serve with yogurt, honey or fresh fruit.",
    ],
  },

  {
    id: "avocado-toast-with-poached-egg",
    title: "Avocado Toast with Poached Egg",
    description:
      "Creamy avocado and a runny poached egg on toasted whole-grain bread.",
    timeMinutes: 10,
    servings: 1,
    tags: ["breakfast", "quick", "healthy"],
    ingredients: [
      "1 slice whole-grain bread, toasted",
      "1/2 ripe avocado",
      "1 egg",
      "1 tsp lemon juice",
      "Salt, pepper, red pepper flakes",
    ],
    steps: [
      "Mash avocado with lemon, salt and pepper.",
      "Poach egg 3–4 minutes for a runny yolk.",
      "Spread avocado on toast, top with egg and sprinkle flakes.",
      "Serve immediately.",
    ],
  },

  {
    id: "spaghetti-carbonara",
    title: "Spaghetti Carbonara",
    description:
      "Silky pasta tossed with eggs, Pecorino, pancetta, and black pepper.",
    timeMinutes: 20,
    servings: 4,
    tags: ["pasta", "italian", "quick"],
    ingredients: [
      "12 oz spaghetti",
      "4 oz pancetta or guanciale, diced",
      "2 large eggs + 1 egg yolk",
      "1 cup grated Pecorino or Parmesan",
      "Freshly ground black pepper",
    ],
    steps: [
      "Cook pasta until al dente, reserving 1 cup pasta water.",
      "Cook pancetta until crisp.",
      "Whisk eggs with cheese and plenty of pepper.",
      "Toss hot pasta with pancetta and remove from heat, stir in egg mixture, adding pasta water to create a creamy sauce.",
      "Serve immediately with extra cheese.",
    ],
  },

  {
    id: "turkey-quinoa-salad",
    title: "Turkey & Quinoa Salad",
    description:
      "Light salad with roasted turkey, quinoa, greens and a lemon vinaigrette.",
    timeMinutes: 25,
    servings: 4,
    tags: ["salad", "lunch", "make-ahead"],
    ingredients: [
      "2 cups cooked quinoa",
      "2 cups chopped roasted turkey or chicken",
      "2 cups mixed greens",
      "1/2 cup cherry tomatoes, halved",
      "1/4 cup chopped parsley",
      "Dressing: 3 tbsp olive oil, 1 tbsp lemon juice, salt, pepper",
    ],
    steps: [
      "Combine quinoa, turkey, greens, tomatoes and parsley.",
      "Whisk dressing and toss with salad.",
      "Adjust seasoning and serve chilled or at room temperature.",
    ],
  },

  {
    id: "creamy-mushroom-risotto",
    title: "Creamy Mushroom Risotto",
    description:
      "Arborio rice cooked slowly with mushrooms and parmesan for a creamy finish.",
    timeMinutes: 40,
    servings: 4,
    tags: ["vegetarian", "dinner", "comfort"],
    ingredients: [
      "1.5 cups arborio rice",
      "4 cups warm vegetable or chicken stock",
      "8 oz mixed mushrooms, sliced",
      "1 small onion, finely chopped",
      "1/2 cup grated Parmesan",
      "2 tbsp butter, olive oil, salt",
    ],
    steps: [
      "Sauté onion and mushrooms until soft.",
      "Add rice and toast 1–2 minutes, then ladle in warm stock one cup at a time, stirring frequently.",
      "Cook until rice is al dente and creamy (18–22 minutes).",
      "Stir in butter and Parmesan, season and serve immediately.",
    ],
  },

  {
    id: "shrimp-tacos-with-cabbage-slaw",
    title: "Shrimp Tacos with Cabbage Slaw",
    description:
      "Spiced shrimp tucked in tortillas with a crunchy lime cabbage slaw.",
    timeMinutes: 20,
    servings: 4,
    tags: ["seafood", "tacos", "quick"],
    ingredients: [
      "1 lb shrimp, peeled and deveined",
      "8 small corn or flour tortillas",
      "2 cups shredded cabbage",
      "2 tbsp mayonnaise or Greek yogurt",
      "1 lime, juice and zest",
      "1 tsp chili powder, salt, oil",
    ],
    steps: [
      "Toss shrimp with chili powder, salt and a drizzle of oil; sauté until pink.",
      "Mix cabbage with mayo, lime juice, and zest to make slaw.",
      "Warm tortillas, fill with shrimp and top with slaw.",
      "Garnish with cilantro and extra lime wedges.",
    ],
  },

  {
    id: "dark-chocolate-brownies",
    title: "Dark Chocolate Brownies",
    description: "Fudgy brownies with rich dark chocolate and a crackly top.",
    timeMinutes: 35,
    servings: 9,
    tags: ["dessert", "baking"],
    ingredients: [
      "1/2 cup unsalted butter",
      "8 oz dark chocolate, chopped",
      "3/4 cup sugar",
      "2 large eggs",
      "1/2 cup flour",
      "Pinch of salt",
    ],
    steps: [
      "Melt butter and chocolate together; let cool slightly.",
      "Whisk in sugar and eggs, then fold in flour and salt.",
      "Pour into an 8-inch pan and bake at 350°F (175°C) for 20–25 minutes.",
      "Cool, slice and serve.",
    ],
  },
];
