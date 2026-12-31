export interface Recipe {
  slug: string;
  title: string;
  category: string;
  yield: string;
  time: string;
  description: string;
  ingredients: { name: string; items: string[] }[];
  steps: string[];
  notes: string[];
  photo?: { src: string; alt: string; width: number; height: number };
  variations?: { title: string; instructions: string }[];
}
export const recipes: Recipe[] = [
  {
    "slug": "butternut-squash-erissery",
    "title": "Butternut Squash Erissery",
    "category": "Kerala & Indian",
    "yield": "3 cups squash",
    "time": "35–45 min",
    "description": "A rich Kerala-style squash and moong dal curry with a golden roasted coconut tempering.",
    "ingredients": [
      {
        "name": "Squash and dal",
        "items": [
          "3 cups cubed butternut squash",
          "½ cup yellow moong dal",
          "½ tsp turmeric",
          "½ tsp red chili powder",
          "2 green chilies, slit",
          "1½ cups water",
          "Salt, to taste"
        ]
      },
      {
        "name": "Coconut paste",
        "items": [
          "¾ cup grated coconut",
          "1 tsp cumin seeds",
          "2 garlic cloves",
          "2 shallots",
          "¼ cup water"
        ]
      },
      {
        "name": "Tempering",
        "items": [
          "2 tbsp coconut oil",
          "1 tsp mustard seeds",
          "4 shallots, sliced",
          "3 dried red chilies",
          "2 sprigs curry leaves",
          "⅓ cup grated coconut"
        ]
      }
    ],
    "steps": [
      "Dry-roast the moong dal until fragrant. Add it to the Instant Pot with squash, turmeric, chili powder, green chilies, water and salt.",
      "Pressure-cook on high for 6 minutes, then allow a 10-minute natural release. Lightly mash.",
      "Grind the coconut paste ingredients until smooth. Stir into the squash and simmer 5–7 minutes until thick and creamy.",
      "Heat coconut oil, pop the mustard seeds, then add shallots, dried chilies, curry leaves and coconut. Roast until the coconut is deep golden.",
      "Stir half the tempering into the curry and spoon the rest over the top. Cover and rest 5–10 minutes."
    ],
    "notes": [
      "The richness comes from the coconut paste and roasted tempering, not coconut milk or ghee."
    ]
  },
  {
    "slug": "malabar-lamb-biryani",
    "title": "Malabar-Style Lamb Biryani",
    "category": "Kerala & Indian",
    "yield": "2.6 kg lamb; 6 cups rice",
    "time": "2–3 hours plus marinating",
    "description": "Paragon-inspired biryani with fragrant basmati and an Instant Pot lamb masala.",
    "ingredients": [
      {
        "name": "Lamb marinade",
        "items": [
          "2.6 kg lamb",
          "1¼ cups plain yogurt",
          "1¼ tsp turmeric",
          "2½ tsp ground coriander",
          "1¼ tsp black pepper",
          "5 tsp biryani masala",
          "4 tbsp lemon juice",
          "1 tbsp salt"
        ]
      },
      {
        "name": "Lamb masala",
        "items": [
          "3 large yellow onions, sliced",
          "3 Roma tomatoes, chopped",
          "½ cup each ginger and garlic, minced",
          "15–20 green chilies (adjust to taste)",
          "1 cup mint",
          "2 cups cilantro",
          "¼ cup ghee",
          "¼ cup neutral oil",
          "2 onions, fried until golden"
        ]
      },
      {
        "name": "Rice",
        "items": [
          "6 cups basmati rice",
          "8 cups water",
          "½ cup ghee",
          "10 cardamom pods",
          "8 cloves",
          "3-inch cinnamon stick",
          "1 star anise",
          "2 bay leaves",
          "2 blades mace",
          "½ tsp shahi jeera",
          "1½ tsp lemon juice",
          "1 tbsp salt"
        ]
      }
    ],
    "steps": [
      "Marinate the lamb with yogurt and seasonings for at least 30 minutes in the refrigerator.",
      "Sauté sliced onions in ghee and oil until golden. Add ginger, garlic, green chilies and tomatoes; cook until the tomatoes soften. Add marinated lamb and herbs.",
      "Pressure-cook on high for 15 minutes with a 15-minute natural release. Work in batches if needed to stay below the Instant Pot maximum fill line, and use the minimum liquid required for your model. Check the lamb is tender and cook longer if needed. Reduce excess liquid using sauté mode.",
      "Rinse and soak the rice. Heat ghee, bloom the whole spices, add rice, water, lemon juice and salt. Cook until the rice is roughly 85–90% done.",
      "Layer rice and lamb masala in a large heavy pot with fried onions. Cover tightly and cook on very low heat for 20–25 minutes. Rest before gently serving."
    ],
    "notes": [
      "Adapted from the earlier 2.6 kg batch; the recovered recipe uses biryani masala as a prepared blend because the full homemade spice blend and dum mixture were not available."
    ]
  },
  {
    "slug": "homemade-doner-kebab",
    "title": "Homemade Döner Kebab",
    "category": "Mediterranean",
    "yield": "4 lb meat",
    "time": "45–60 min + chilling",
    "description": "Thin homemade beef-and-lamb kebab slices, finished in a hot skillet.",
    "ingredients": [
      {
        "name": "Meat mixture",
        "items": [
          "2 lb ground beef",
          "2 lb ground lamb",
          "2 onions",
          "8 garlic cloves",
          "6 tbsp plain yogurt",
          "2 tbsp olive oil",
          "4 tsp cumin",
          "4 tsp paprika",
          "2 tsp smoked paprika",
          "2 tsp coriander",
          "2 tsp oregano",
          "1 tsp cinnamon",
          "2 tsp black pepper",
          "1 tsp cayenne (optional)",
          "4 tsp salt"
        ]
      }
    ],
    "steps": [
      "Process onion and garlic finely. Mix with meat, yogurt, oil and seasonings until the mixture is cohesive. Refrigerate 1–4 hours.",
      "Divide into eight portions. Roll each between parchment sheets to an even 2–3 mm thickness.",
      "Bake at 400°F on lined baking sheets until cooked through and the center reaches 160°F, checking early; allow up to 25–35 minutes depending on thickness.",
      "Slice and briefly pan-fry for browned edges. Serve with pita, salad and sauce."
    ],
    "notes": []
  },
  {
    "slug": "doner-pita-pizza",
    "title": "Döner Pita Pizza",
    "category": "Mediterranean",
    "yield": "1 pita pizza",
    "time": "10–15 min",
    "description": "A quick way to use leftover homemade kebab.",
    "ingredients": [
      {
        "name": "Pizza",
        "items": [
          "1 pita",
          "2 tbsp pizza sauce",
          "½ cup mozzarella",
          "½–¾ cup sliced cooked döner kebab"
        ]
      }
    ],
    "steps": [
      "Heat oven to 425°F.",
      "Spread sauce on the pita, then top with mozzarella and sliced kebab.",
      "Bake 6–8 minutes until the cheese melts and edges crisp. Reheat leftover meat to 165°F."
    ],
    "notes": []
  },
  {
    "slug": "mediterranean-lemon-orzo-salad",
    "title": "Mediterranean Lemon Orzo Salad",
    "category": "Mediterranean",
    "yield": "10–12 servings",
    "time": "30 min + chilling",
    "description": "Lemon orzo with feta, herbs, olives, pine nuts and pomegranate.",
    "ingredients": [
      {
        "name": "Salad",
        "items": [
          "1 lb orzo",
          "2 cups cherry tomatoes",
          "1 English cucumber",
          "½ red onion",
          "¾ cup Kalamata olives",
          "8 oz feta",
          "½ cup parsley",
          "¼ cup mint",
          "½ cup toasted pine nuts",
          "½ cup pomegranate seeds"
        ]
      },
      {
        "name": "Dressing",
        "items": [
          "½ cup olive oil",
          "¼ cup lemon juice",
          "1 tbsp red wine vinegar",
          "3 garlic cloves",
          "1 tsp Dijon mustard",
          "2 tsp honey",
          "1 tsp oregano",
          "Salt and pepper"
        ]
      }
    ],
    "steps": [
      "Cook orzo al dente. Drain and toss while warm with half the dressing.",
      "Cool, then add chopped vegetables, herbs, olives, feta and remaining dressing. Refrigerate until ready to serve.",
      "Add toasted pine nuts and pomegranate seeds just before serving."
    ],
    "notes": []
  },
  {
    "slug": "asian-bang-bang-salmon",
    "title": "Asian-Style Bang Bang Salmon",
    "category": "Asian",
    "yield": "5 fillets",
    "time": "25 min",
    "description": "Salmon with a creamy sweet-chili, lime and sriracha sauce.",
    "ingredients": [
      {
        "name": "Salmon",
        "items": [
          "5 salmon fillets",
          "1½ tbsp neutral oil",
          "1 tbsp soy sauce",
          "1 tsp sesame oil",
          "1 tsp garlic powder",
          "1 tsp paprika",
          "½ tsp ground ginger",
          "½ tsp black pepper"
        ]
      },
      {
        "name": "Bang bang sauce",
        "items": [
          "½ cup mayonnaise",
          "¼ cup Thai sweet chili sauce",
          "1–2 tbsp sriracha",
          "1 tbsp lime juice",
          "1 tsp honey",
          "1 tsp rice vinegar",
          "1 garlic clove, grated"
        ]
      },
      {
        "name": "Garnish",
        "items": [
          "Green onions",
          "Sesame seeds"
        ]
      }
    ],
    "steps": [
      "Heat oven to 425°F. Pat salmon dry and rub with oil, soy sauce and seasonings.",
      "Whisk sauce ingredients and divide into a clean serving portion and a portion for brushing on raw fish.",
      "Brush salmon lightly with sauce and bake skin-side down for 10–15 minutes, until the fish reaches 145°F. Broil 1–2 minutes if desired, watching closely.",
      "Drizzle with reserved clean sauce and garnish with green onions and sesame seeds."
    ],
    "notes": [
      "Air fryer option: 400°F for 8–12 minutes; check temperature."
    ]
  },
  {
    "slug": "cooked-salmon-poke",
    "title": "Cooked Salmon Poke Bowls",
    "category": "Asian",
    "yield": "4 fillets",
    "time": "35–45 min",
    "description": "Warm seasoned sushi rice, baked salmon, vegetables and spicy mayo.",
    "ingredients": [
      {
        "name": "Salmon",
        "items": [
          "4 salmon fillets (about 1–1½ lb)",
          "3 tbsp soy sauce",
          "1 tbsp sesame oil",
          "1½ tbsp honey",
          "1 tbsp rice vinegar",
          "2 tsp grated ginger",
          "3 garlic cloves, minced",
          "1 tsp sriracha",
          "1 tsp sesame seeds"
        ]
      },
      {
        "name": "Sushi rice",
        "items": [
          "2 cups uncooked sushi rice",
          "2¼ cups water",
          "3 tbsp rice vinegar",
          "1½ tbsp sugar",
          "¾ tsp salt"
        ]
      },
      {
        "name": "Spicy mayo",
        "items": [
          "½ cup mayonnaise",
          "1½ tbsp sriracha",
          "1 tsp lime juice",
          "½ tsp sesame oil",
          "1 tsp honey"
        ]
      },
      {
        "name": "Poke dressing",
        "items": [
          "3 tbsp soy sauce",
          "1 tbsp rice vinegar",
          "1 tbsp lime juice",
          "2 tsp sesame oil",
          "2 tsp honey",
          "1 tsp grated ginger"
        ]
      },
      {
        "name": "Toppings",
        "items": [
          "2 avocados",
          "1 cucumber",
          "Mango, edamame, carrots and green onions, as desired",
          "Crispy onions and sesame seeds or furikake"
        ]
      }
    ],
    "steps": [
      "Rinse rice and cook with water. Dissolve sugar and salt in vinegar, then fold into the cooked rice.",
      "Cut salmon into 1-inch cubes. Toss with marinade and refrigerate 15 minutes.",
      "Bake at 425°F for 8–12 minutes or air-fry at 400°F for 6–9 minutes, until 145°F.",
      "Whisk the spicy mayo and dressing separately. Assemble bowls with rice, salmon, vegetables and toppings. Drizzle with dressing and spicy mayo."
    ],
    "notes": []
  },
  {
    "slug": "crunchy-pesto-tilapia",
    "title": "Crunchy Pesto Tilapia",
    "category": "Everyday Meals",
    "yield": "4 fillets",
    "time": "25 min",
    "description": "Pesto-coated fish with a golden panko and Parmesan crust.",
    "ingredients": [
      {
        "name": "Fish",
        "items": [
          "4 tilapia fillets",
          "⅓ cup basil pesto",
          "1 cup panko",
          "½ cup grated Parmesan",
          "Butter or olive oil, as needed",
          "Garlic powder, paprika and lemon zest, to taste"
        ]
      }
    ],
    "steps": [
      "Heat oven to 425°F. Pat fish dry and place on a lined baking tray.",
      "Toast panko in a little butter or oil until lightly golden; mix with Parmesan, garlic powder, paprika and lemon zest.",
      "Spread pesto over each fillet and press on the breadcrumb mixture.",
      "Bake 10–15 minutes, until fish reaches 145°F. Broil 1–2 minutes for extra color, watching closely."
    ],
    "notes": [
      "Serve with lemon garlic couscous."
    ]
  },
  {
    "slug": "lemon-garlic-couscous",
    "title": "Lemon Garlic Butter Couscous",
    "category": "Sides",
    "yield": "1½ cups dry couscous",
    "time": "15 min",
    "description": "Fluffy couscous with garlic, butter, lemon and parsley.",
    "ingredients": [
      {
        "name": "Couscous",
        "items": [
          "1½ cups couscous",
          "1½ cups chicken broth",
          "3 tbsp butter",
          "1 tbsp olive oil",
          "4 garlic cloves, minced",
          "Lemon zest and juice, to taste",
          "Fresh parsley, chopped",
          "Salt and pepper, to taste"
        ]
      }
    ],
    "steps": [
      "Sauté garlic in butter and olive oil until fragrant.",
      "Add couscous and toast briefly. Add hot broth, cover and remove from heat for 5–7 minutes (or follow package directions).",
      "Fluff with a fork and finish with lemon zest, juice, parsley and seasoning."
    ],
    "notes": []
  },
  {
    "slug": "whipped-jacket-potatoes",
    "title": "Whipped Jacket Potatoes",
    "category": "Sides",
    "yield": "6 large potatoes",
    "time": "1½ hours",
    "description": "Crisp potato skins with creamy, whipped interiors, without a second bake.",
    "ingredients": [
      {
        "name": "Potatoes",
        "items": [
          "6 large russet potatoes",
          "6–8 tbsp butter",
          "⅓ cup warm heavy cream",
          "⅓ cup sour cream",
          "Salt and pepper"
        ]
      }
    ],
    "steps": [
      "Scrub, dry and pierce the potatoes. Bake unwrapped at 425°F until very tender; allow about 75–90 minutes for large potatoes.",
      "Slit each potato open and fluff the interior with a fork. Add butter, warm cream and sour cream, working them into the flesh while leaving the skins intact.",
      "Season to taste. Serve immediately, with crisp skins and creamy insides."
    ],
    "notes": []
  },
  {
    "slug": "creamed-spinach",
    "title": "Creamed Spinach with Dijon",
    "category": "Sides",
    "yield": "1 lb spinach",
    "time": "25 min",
    "description": "A rich Parmesan and cream cheese spinach side with a little Dijon.",
    "ingredients": [
      {
        "name": "Ingredients",
        "items": [
          "1 lb fresh spinach",
          "3 tbsp butter",
          "4–5 garlic cloves, minced",
          "⅓ cup finely chopped onion",
          "1½ tbsp flour",
          "1¼ cups heavy cream",
          "¼ cup milk",
          "½ cup grated Parmesan",
          "2 oz cream cheese",
          "1 tsp Dijon mustard (up to 2 tsp)",
          "½ tsp salt",
          "¼ tsp black pepper",
          "⅛ tsp nutmeg"
        ]
      }
    ],
    "steps": [
      "Wilt spinach, then squeeze out excess liquid and chop.",
      "Melt butter and sauté onion and garlic until soft. Stir in flour and cook briefly.",
      "Whisk in cream and milk, simmer until thickened, then stir in Parmesan, cream cheese, Dijon and seasonings.",
      "Fold in spinach and simmer 3–4 minutes. Adjust salt and mustard to taste."
    ],
    "notes": []
  },
  {
    "slug": "creamed-corn",
    "title": "Rich Creamed Corn",
    "category": "Sides",
    "yield": "3 cans corn",
    "time": "20 min",
    "description": "A creamy holiday side made with canned corn and cream cheese.",
    "ingredients": [
      {
        "name": "Ingredients",
        "items": [
          "3 × 15 oz cans corn, drained",
          "4 tbsp butter",
          "2 tbsp flour",
          "1 cup heavy cream",
          "½ cup whole milk",
          "2 oz cream cheese",
          "1 tbsp sugar (optional)",
          "½ tsp salt",
          "½ tsp black pepper (adjust to taste)"
        ]
      }
    ],
    "steps": [
      "Melt butter, whisk in flour and cook briefly.",
      "Slowly whisk in cream and milk; simmer until thickened. Stir in cream cheese and seasonings.",
      "Add corn and simmer 5–7 minutes. For a thicker texture, blend ½–1 cup of the mixture and stir it back in."
    ],
    "notes": []
  },
  {
    "slug": "brussels-sprouts-with-bacon",
    "title": "Roasted Brussels Sprouts with Bacon",
    "category": "Sides",
    "yield": "2 lb sprouts",
    "time": "35–40 min",
    "description": "Deeply caramelized sprouts with bacon and a maple-balsamic glaze.",
    "ingredients": [
      {
        "name": "Sprouts",
        "items": [
          "2 lb Brussels sprouts, trimmed and halved",
          "6–8 strips bacon",
          "2–3 tbsp bacon fat or olive oil",
          "Garlic powder, salt and pepper, to taste"
        ]
      },
      {
        "name": "Glaze",
        "items": [
          "1 tbsp maple syrup",
          "1 tbsp balsamic vinegar",
          "1 tbsp melted butter"
        ]
      }
    ],
    "steps": [
      "Cook bacon until crisp, reserving some fat. Chop bacon.",
      "Heat oven to 425°F. Toss sprouts with fat and seasonings. Arrange cut-side down on a sheet pan.",
      "Roast 25–30 minutes until caramelized and tender. Add cooked bacon during the last 3–5 minutes.",
      "Mix glaze ingredients and toss with roasted sprouts just before serving."
    ],
    "notes": []
  },
  {
    "slug": "whipped-goat-cheese",
    "title": "Whipped Goat Cheese with Honey and Nuts",
    "category": "Sides",
    "yield": "4 oz goat cheese",
    "time": "15 min",
    "description": "Creamy goat cheese with dried fruit, toasted seeds, nuts and rosemary.",
    "ingredients": [
      {
        "name": "Spread",
        "items": [
          "4 oz goat cheese",
          "2 oz cream cheese",
          "½ tbsp honey",
          "1–2 tsp heavy cream",
          "Pinch of salt"
        ]
      },
      {
        "name": "Topping",
        "items": [
          "2 tbsp chopped dried cranberries",
          "2 tbsp chopped dried apricots",
          "2 tbsp pine nuts",
          "1 tbsp pumpkin seeds",
          "1 tbsp sunflower seeds",
          "½ tbsp sesame seeds",
          "½ tsp chopped rosemary",
          "1–2 tbsp honey"
        ]
      }
    ],
    "steps": [
      "Toast pine nuts and seeds in a dry pan over medium-low heat for 2–3 minutes; cool.",
      "Whip goat cheese, cream cheese, honey, cream and salt until smooth.",
      "Spread on a plate, swirl the surface, scatter the fruit, nuts, seeds and rosemary, and drizzle with honey."
    ],
    "notes": []
  },
  {
    "slug": "gooey-cinnamon-rolls",
    "photo": { "src": "/recipes/cinnamon-rolls.webp", "alt": "Homemade cinnamon rolls with golden swirls covered in cream cheese frosting", "width": 750, "height": 1000 },
    "title": "Extra-Gooey Cinnamon Rolls",
    "category": "Baking & Desserts",
    "yield": "18 rolls",
    "time": "3–4 hours",
    "description": "Soft, gooey cinnamon rolls using all-purpose flour, 2% milk and cream.",
    "ingredients": [
      {
        "name": "Dough",
        "items": [
          "1¼ cups 2% milk",
          "¼ cup heavy cream",
          "3⅜ tsp active dry yeast",
          "½ cup sugar",
          "3 eggs",
          "½ cup softened butter",
          "5¾–6¼ cups all-purpose flour",
          "1½ tsp salt"
        ]
      },
      {
        "name": "Filling",
        "items": [
          "¾ cup softened butter",
          "1½ cups packed brown sugar",
          "3 tbsp cinnamon",
          "1½ tsp vanilla",
          "⅜ tsp salt"
        ]
      },
      {
        "name": "Before baking",
        "items": [
          "¾ cup heavy cream, warmed slightly"
        ]
      },
      {
        "name": "Cream cheese frosting",
        "items": [
          "6 oz cream cheese",
          "6 tbsp butter",
          "1½ cups powdered sugar",
          "1½ tsp vanilla",
          "Pinch salt",
          "2–3 tbsp cream"
        ]
      }
    ],
    "steps": [
      "Warm milk and ¼ cup cream to about 105–110°F. Stir in yeast and a little of the sugar; let foam for 5–10 minutes.",
      "Add remaining sugar, eggs, most of the flour and salt. Mix, add softened butter, and knead with a dough hook until smooth and elastic, adding flour only as needed.",
      "Cover and let rise 60–90 minutes, until doubled.",
      "Divide dough in half. Roll each half into a 14 × 16-inch rectangle, spread half the softened butter, then sprinkle with half the brown sugar, cinnamon, vanilla and salt mixture. Roll up and cut nine rolls from each half.",
      "Arrange in two greased 9 × 13-inch pans. Cover and proof 35–50 minutes, until puffy. Pour 6 tbsp lukewarm heavy cream into each pan just before baking.",
      "Bake at 350°F for 25–30 minutes, until lightly golden and the center rolls reach about 190°F. Whip frosting ingredients until smooth, then spread over warm rolls."
    ],
    "notes": [
      "Use all-purpose flour and avoid adding too much; the dough should remain soft. Refrigerate leftovers with cream cheese frosting within two hours."
    ],
    "variations": [
      {
        "title": "Make right away",
        "instructions": "Follow the two rises above, add the cream just before baking, and frost while warm."
      },
      {
        "title": "Make ahead (overnight)",
        "instructions": "After shaping, cover the pans tightly and refrigerate immediately, before the second rise. Do not add the cream yet. Take the rolls out about 2–2½ hours before baking; let them become visibly puffy. Pour in the lukewarm cream, bake at 350°F for 25–30 minutes and frost. For 9:30 a.m. serving, take them out around 7 a.m., check at 8:30, add cream at 8:45 and bake around 8:50."
      }
    ]
  },
  {
    "slug": "grandmas-cloverleaf-rolls",
    "title": "Grandma’s Soft Cloverleaf Rolls",
    "category": "Baking & Desserts",
    "yield": "36 rolls",
    "time": "3–4 hours",
    "description": "Soft, chewy tangzhong dinner rolls shaped into three-leaf clusters.",
    "ingredients": [
      {
        "name": "Tangzhong",
        "items": [
          "6 tbsp flour",
          "1½ cups milk"
        ]
      },
      {
        "name": "Yeast",
        "items": [
          "1½ cups milk, warmed to 105–110°F",
          "6¾ tsp active dry yeast (3 packets)",
          "1 tbsp sugar"
        ]
      },
      {
        "name": "Dough",
        "items": [
          "9 cups flour",
          "½ cup sugar",
          "3 eggs",
          "1 tbsp salt",
          "¾ cup softened butter"
        ]
      },
      {
        "name": "Finish",
        "items": [
          "½ cup plus 1 tbsp melted butter"
        ]
      }
    ],
    "steps": [
      "Whisk tangzhong flour and milk in a saucepan and cook, stirring, until pudding-thick. Cool to lukewarm.",
      "Activate yeast in warm milk with 1 tbsp sugar for 5–10 minutes. Combine with cooled tangzhong, remaining flour, sugar, eggs and salt. Knead 3–4 minutes.",
      "Add softened butter and knead 8–12 minutes until elastic and able to stretch thin. Cover and rise 60–90 minutes.",
      "Divide into 36 portions, then divide each into three balls (108 total). Place three balls in each greased muffin cup. Cover and rise 45–60 minutes.",
      "Bake at 350°F for 17–22 minutes until golden and about 190°F inside. Brush immediately with melted butter."
    ],
    "notes": [],
    "variations": [
      {
        "title": "Make right away",
        "instructions": "Complete both rises at room temperature and bake as directed."
      },
      {
        "title": "Make ahead (overnight)",
        "instructions": "After the first rise, shape the balls into the muffin pans, cover tightly and refrigerate overnight before the final rise. In the morning allow roughly 60–120 minutes at room temperature until visibly puffy, then bake as directed. Judge readiness by the dough rather than the clock. This is an adaptation of the same-day recipe."
      }
    ]
  },
  {
    "slug": "cajun-peri-peri-chicken",
    "title": "Cajun Peri-Peri Chicken",
    "category": "Everyday Meals",
    "yield": "2 lb chicken",
    "time": "30 min + marinating",
    "description": "A smoky, tangy spicy chicken marinade.",
    "ingredients": [
      {
        "name": "Marinade",
        "items": [
          "2 lb chicken",
          "1½ tsp Cajun seasoning",
          "1 tsp smoked paprika",
          "½–1 tsp peri-peri seasoning",
          "1 tsp garlic powder",
          "½ tsp onion powder",
          "1 tbsp olive oil",
          "Juice of ½ lemon",
          "2 tbsp Greek yogurt (optional)"
        ]
      }
    ],
    "steps": [
      "Mix seasoning, oil, lemon and optional yogurt. Coat chicken.",
      "Refrigerate for 30 minutes or overnight.",
      "Grill, roast or pan-cook until the thickest part reaches 165°F. Rest briefly before slicing."
    ],
    "notes": []
  },
  {
    "slug": "honey-butter-cloverleaf-rolls",
    "title": "Honey Butter Cloverleaf Rolls",
    "category": "Baking & Desserts",
    "yield": "12 rolls",
    "time": "3–4 hours",
    "description": "A smaller batch of soft, chewy tangzhong rolls brushed with honey butter.",
    "ingredients": [
      {
        "name": "Tangzhong",
        "items": [
          "2 tbsp all-purpose flour (16 g)",
          "½ cup milk (120 g)"
        ]
      },
      {
        "name": "Dough",
        "items": [
          "3 cups all-purpose flour (360 g)",
          "½ cup milk",
          "2¼ tsp instant yeast",
          "3 tbsp honey",
          "1 egg",
          "1 tsp salt",
          "4 tbsp softened butter"
        ]
      },
      {
        "name": "Honey butter",
        "items": [
          "2 tbsp melted butter",
          "1 tbsp honey"
        ]
      }
    ],
    "steps": [
      "Cook tangzhong flour and milk, stirring until thick, and cool to lukewarm.",
      "Mix tangzhong with dough ingredients except butter. Knead, then incorporate butter and continue kneading until elastic.",
      "Cover and let rise 60–90 minutes. Divide into 36 balls and place three per greased muffin cup.",
      "Proof 45–75 minutes until puffy. Bake at 350°F for 20–23 minutes until golden and cooked through.",
      "Mix melted butter and honey and brush over warm rolls."
    ],
    "notes": [],
    "variations": [
      {
        "title": "Make right away",
        "instructions": "Follow both rises and bake the same day."
      },
      {
        "title": "Make ahead (overnight)",
        "instructions": "Shape after the first rise, cover the pan and refrigerate overnight before the second rise. Bring to room temperature until puffy, allowing roughly 60–120 minutes. Bake and glaze as directed."
      }
    ]
  },
  {
    "slug": "quick-00-pizza-dough",
    "title": "Quick 00 Flour Pizza Dough",
    "category": "Baking & Desserts",
    "yield": "500 g flour batch",
    "time": "60–90 min",
    "description": "Fast-rising pizza dough made in the stand mixer, with a cold-fermented option.",
    "ingredients": [
      {
        "name": "Dough",
        "items": [
          "500 g 00 flour (about 4 cups)",
          "325 ml warm water (about 1⅜ cups, 105–110°F)",
          "2¼ tsp active dry yeast",
          "2 tsp sugar",
          "2 tsp fine salt",
          "1 tbsp olive oil"
        ]
      }
    ],
    "steps": [
      "Stir yeast and sugar into warm water; let stand 5–10 minutes until foamy.",
      "Add flour, salt and oil. Mix with a dough hook on KitchenAid speed 1, then knead on speed 2 for 7–8 minutes.",
      "Cover and rise in a warm place for 30–40 minutes. Divide and rest 10–15 minutes before stretching by hand.",
      "Top and bake at 500–550°F for 7–10 minutes on a preheated pizza stone or steel. Preheat the stone or steel for 30–45 minutes. Watch carefully if broiling the final 30–60 seconds."
    ],
    "notes": [],
    "variations": [
      {
        "title": "Make right away",
        "instructions": "Use the full yeast quantity and the quick warm rise as written."
      },
      {
        "title": "Make ahead (overnight)",
        "instructions": "For a cold fermentation, use ½ tsp active dry yeast instead of 2¼ tsp. Mix and knead, then cover and refrigerate the dough for 12–24 hours. Divide and let warm and relax at room temperature for about an hour before shaping and baking. This is an adaptation of the quick dough."
      }
    ]
  },
  {
    "slug": "buttermilk-biscuits-and-spicy-italian-sausage-gravy",
    "title": "Buttermilk Biscuits & Spicy Italian Sausage Gravy",
    "category": "Everyday Meals",
    "yield": "8–10 biscuits with gravy",
    "time": "40–50 min",
    "description": "Flaky, buttery homemade biscuits with creamy gravy made from spicy Italian sausage instead of breakfast sausage.",
    "ingredients": [
      {
        "name": "Buttermilk biscuits",
        "items": [
          "2½ cups all-purpose flour (300 g)",
          "1 tbsp baking powder",
          "½ tsp baking soda",
          "1 tsp salt",
          "2 tsp sugar",
          "½ cup (1 stick) very cold unsalted butter",
          "1 cup cold buttermilk",
          "2 tbsp melted butter, for brushing"
        ]
      },
      {
        "name": "Spicy Italian sausage gravy",
        "items": [
          "1 lb spicy Italian sausage, casings removed if needed",
          "3 tbsp all-purpose flour",
          "2½–3 cups milk",
          "Butter, if needed",
          "Freshly ground black pepper, to taste",
          "Salt, to taste"
        ]
      }
    ],
    "steps": [
      "Heat the oven to 425°F. Line a baking sheet with parchment paper.",
      "Whisk together the flour, baking powder, baking soda, salt and sugar. Grate the cold or frozen butter into the flour and toss to coat.",
      "Add cold buttermilk and gently stir just until a shaggy dough forms. Turn onto a lightly floured surface, pat flat and fold it over itself 2–3 times. Pat to about 1 inch thick.",
      "Cut biscuits with a 2½-inch cutter, pressing straight down without twisting. Place on the baking sheet and chill for 10–15 minutes.",
      "Brush the tops lightly with some of the melted butter. Bake for 15–18 minutes until golden. Brush with the remaining melted butter after baking.",
      "While the biscuits bake, brown the spicy Italian sausage in a skillet over medium heat, breaking it into small crumbles, until cooked through.",
      "Keep about 3 tablespoons of sausage drippings in the skillet with the meat; add butter if needed to make up the difference. Sprinkle the flour over the sausage and cook, stirring, for 1–2 minutes.",
      "Gradually stir in 2½ cups milk, scraping up the browned bits. Simmer gently for 5–8 minutes, stirring regularly, until creamy and thickened. Add more milk as needed to reach the desired consistency.",
      "Season with black pepper and taste before adding salt, since Italian sausage is already well seasoned. Split the warm biscuits and spoon the gravy over them."
    ],
    "notes": [
      "Homemade buttermilk: Add 1 tablespoon white vinegar or lemon juice to a measuring cup. Add cold 2% milk to the 1-cup mark, stir and let stand for 5–10 minutes. For a richer version, replace 2 tablespoons of the milk with heavy cream. Keep cold until using.",
      "Keep the butter and dough cold, and do not overwork the dough. The folds create flaky layers.",
      "The spicy Italian sausage gives the gravy its own seasoning and heat, so additional red pepper flakes are optional."
    ],
    "variations": [
      {
        "title": "Make right away",
        "instructions": "Prepare and bake the biscuits as written, making the gravy while they are in the oven."
      },
      {
        "title": "Make ahead",
        "instructions": "Freeze the cut, unbaked biscuits on a tray, then transfer to a freezer bag. Bake straight from frozen at 425°F, allowing a few extra minutes until golden. Make the gravy ahead and refrigerate, then reheat gently with a splash of milk until hot."
      }
    ]
  }
];
