/*
 * What the back of each pack says: ingredients, allergens and nutrition per 100 g.
 * The numbers come from the maker, Krackle Foods. Change them here only together with the printed packs.
 */
var FACTS = {
  "crunchy-litchi": {
    ing: "Candy Sugar (Cane Sugar, Artificial Flavouring Substances, Synthetic Food Colour (INS 124)), Popped Maize Kernels, Basic Mix (Corn Syrup Solids, Sugar, Emulsifier [INS 322 – Soy Lecithin], Acidity Regulator [INS 336(ii) – Potassium Hydrogen Tartrate]), Refined Sunflower Oil.",
    decl: "CONTAINS PERMITTED SYNTHETIC FOOD COLOUR (INS 124) AND ADDED FLAVOUR (ARTIFICIAL FLAVOURING SUBSTANCES – LITCHI).",
    contains: "Soy",
    nut: [["Energy", 428.63, "kcal"], ["Protein", 2.41, "g"], ["Total Fat", 10.73, "g"], ["Saturated Fat", 2.3, "g"], ["Trans Fat", 0, "g"], ["Cholesterol", 0, "mg"], ["Total Carbohydrate", 84.78, "g"], ["Total Sugar", 53.63, "g"], ["Added Sugar", 46.77, "g"], ["Sodium", 28.43, "mg"]]
  },
  "caramel-krisp": {
    ing: "Brown Cane Sugar, Caramel Mix (Corn Syrup Solids, Brown Sugar, Dark Molasses Granules [Cane Sugar, Molasses, Caramel Colour], Emulsifier (Soy Lecithin – INS 322), Acidity Regulator (Cream of Tartar – INS 336(ii))), Popped Maize Kernels, Refined Sunflower Oil.",
    decl: "CONTAINS PERMITTED NATURAL COLOUR (CARAMEL).",
    contains: "Soy",
    nut: [["Energy", 445.16, "kcal"], ["Protein", 1.86, "g"], ["Total Fat", 13.96, "g"], ["Saturated Fat", 3, "g"], ["Trans Fat", 0, "g"], ["Cholesterol", 0, "mg"], ["Total Carbohydrate", 81.87, "g"], ["Total Sugar", 53.03, "g"], ["Added Sugar", 43.55, "g"], ["Sodium", 25.13, "mg"]]
  },
  "double-choco-fudge": {
    ing: "Brown Cane Sugar, Caramel Mix (Corn Syrup Solids, Brown Sugar, Dark Molasses Granules [Cane Sugar, Molasses, Caramel Colour], Emulsifier (Soy Lecithin – INS 322), Acidity Regulator (Cream of Tartar – INS 336(ii))), Popped Maize Kernels, Refined Sunflower Oil, Milk Chocolate (Sugar, Hydrogenated Vegetable Oil (Palm Kernel Oil), Milk Solids, Cocoa Solids, Emulsifier (INS 322), Emulsifier (INS 492), Emulsifier (INS 476), Nature-Identical Flavouring Substances (Vanillin, Condensed Milk, Dark Chocolate)), White Chocolate (Sugar, Hydrogenated Vegetable Oil (Palm Kernel Oil), Milk Solids, Anhydrous Milk Fat, Emulsifier (INS 322), Emulsifier (INS 476), Nature-Identical Flavouring Substance (Vanillin), Colour (INS 171)).",
    decl: "CONTAINS PERMITTED COLOURS (CARAMEL, INS 171) AND ADDED FLAVOURS (NATURE-IDENTICAL FLAVOURING SUBSTANCES).",
    contains: "Milk and soy",
    nut: [["Energy", 439.9, "kcal"], ["Protein", 2.13, "g"], ["Total Fat", 13.64, "g"], ["Saturated Fat", 2.45, "g"], ["Trans Fat", 0, "g"], ["Cholesterol", 0, "mg"], ["Total Carbohydrate", 81.16, "g"], ["Total Sugar", 56.52, "g"], ["Added Sugar", 45.7, "g"], ["Sodium", 24.84, "mg"]]
  },
  "blueberry": {
    ing: "Basic Mix (Corn Syrup Solids, Sugar, Emulsifier (Soy Lecithin – INS 322), Acidity Regulator (Cream of Tartar – INS 336(ii))), White Sugar, Maize Kernels, Refined Sunflower Oil, Flavour and Colour Emulsion (Water, Propylene Glycol, Stabilizer (Xanthan Gum – INS 415), Synthetic Food Colours (INS 129 – Allura Red AC, INS 133 – Brilliant Blue FCF), Alcohol, Preservative (Potassium Sorbate – INS 202), Natural and Artificial Flavouring Substances).",
    decl: "CONTAINS PERMITTED SYNTHETIC FOOD COLOURS (INS 129, INS 133) AND ADDED FLAVOURS (NATURAL AND ARTIFICIAL FLAVOURING SUBSTANCES – BLUEBERRY).",
    contains: "Soy",
    nut: [["Energy", 434.52, "kcal"], ["Protein", 3.91, "g"], ["Total Fat", 11.58, "g"], ["Saturated Fat", 3.06, "g"], ["Trans Fat", 0, "g"], ["Cholesterol", 0, "mg"], ["Total Carbohydrate", 82.41, "g"], ["Total Sugar", 49.45, "g"], ["Added Sugar", 40.73, "g"], ["Sodium", 22.86, "mg"]]
  },
  "confetti": {
    ing: "White Sugar, Basic Mix (Corn Syrup Solids, Sugar, Emulsifier (Soy Lecithin – INS 322), Acidity Regulator (Cream of Tartar – INS 336(ii))), Popped Maize Kernels, Refined Sunflower Oil, Yellow Colour (Beta-Carotene – INS 160a), Green Colour (Copper Chlorophyll – INS 141) and Rosemary Extract, Orange Colour (Paprika Extract – INS 160c) and Rosemary Extract, Blueberry Flavour and Colour Emulsion (Water, Propylene Glycol, Stabilizer (Xanthan Gum – INS 415), Colour (INS 163)), Orange Flavour (Nature-Identical Flavouring Substances, Antioxidant (Butylated Hydroxyanisole – INS 320)), Yellow Pineapple Flavour (Edible Sunflower Oil, Nature-Identical Flavouring Substances).",
    decl: "CONTAINS PERMITTED NATURAL COLOURS (INS 160a, INS 141, INS 160c, INS 163) AND ADDED FLAVOURS (NATURAL AND NATURE-IDENTICAL FLAVOURING SUBSTANCES).",
    contains: "Soy",
    nut: [["Energy", 397.65, "kcal"], ["Protein", 8.94, "g"], ["Total Fat", 6.73, "g"], ["Saturated Fat", 0.9, "g"], ["Total Carbohydrate", 75.33, "g"], ["Total Sugar", 48, "g"], ["Added Sugar", 39.8, "g"], ["Sodium", 19.62, "mg"]]
  },
  "matcha": {
    ing: "Sugar, Milk Powder (Milk Solids, Sugar, Maltodextrin, Lactose, Stabilizer (INS 339(iii))), Basic Mix (Corn Syrup Solids, Sugar, Emulsifier (Soy Lecithin – INS 322), Acidity Regulator (Cream of Tartar – INS 336(ii))), Popped Maize Kernels, Refined Sunflower Oil, Matcha Green Tea Powder, Permitted Green Food Colour (Copper Chlorophyll and Rosemary Extract).",
    decl: "CONTAINS PERMITTED NATURAL COLOUR (COPPER CHLOROPHYLL).",
    contains: "Milk and soy",
    nut: [["Energy", 430.48, "kcal"], ["Protein", 9.17, "g"], ["Total Fat", 9.44, "g"], ["Total Carbohydrate", 77.21, "g"], ["Total Sugar", 53.14, "g"], ["Added Sugar", 48.74, "g"], ["Sodium", 62.76, "mg"]]
  },
  "chilli-caramel": {
    ing: "Caramel Popcorn (Brown Cane Sugar, Caramel Mix (Corn Syrup Solids, Brown Sugar, Dark Molasses Granules [Cane Sugar, Molasses, Caramel Colour], Emulsifier (Soy Lecithin – INS 322), Acidity Regulator (Cream of Tartar – INS 336(ii))), Popped Maize Kernels, Refined Sunflower Oil), Sriracha Seasoning (Sugar, Iodised Salt, Dried Glucose Syrup, Dehydrated Powders (Onion, Garlic), Mixed Spices (Chillies), Tomato Powder, Flavour Enhancer (Disodium 5'-Ribonucleotides – INS 635), Acidity Regulator (Citric Acid – INS 330), Hydrolysed Vegetable Protein (Soy), Natural and Nature-Identical Flavouring Substances, Permitted Food Colour (Paprika Extract – INS 160c(i)), Anti-Caking Agent (Silicon Dioxide – INS 551)).",
    decl: "CONTAINS PERMITTED NATURAL COLOURS (CARAMEL, INS 160c) AND ADDED FLAVOURS (NATURAL AND NATURE-IDENTICAL FLAVOURING SUBSTANCES).",
    contains: "Soy",
    nut: [["Energy", 404.43, "kcal"], ["Protein", 1.2, "g"], ["Total Fat", 5.49, "g"], ["Saturated Fat", 1.18, "g"], ["Total Carbohydrate", 90.51, "g"], ["Total Sugar", 49.06, "g"], ["Added Sugar", 39.05, "g"], ["Sodium", 75.86, "mg"]]
  },
  "garlic-cheese": {
    ing: "Popped Maize Kernels, White Sugar, Refined Sunflower Oil, Corn Syrup, Garlic Cheese Seasoning (Dried Glucose Powder, Iodised Salt, Sugar, Dehydrated Vegetable Powders (Onion, Garlic), Cheese Powder, Flavour Enhancers (Disodium Guanylate – INS 627, Disodium Inosinate – INS 631), Mixed Spices (5%) (Black Pepper, Chilli), Yeast Extracts, Acidity Regulator (INS 300), Refined Vegetable Oil (Sunflower Oil), Anti-Caking Agent (Silicon Dioxide – INS 551), Natural Colour (Paprika Extract – INS 160c(i)), Natural and Nature-Identical Flavouring Substances), Baking Powder (Maize Starch, Raising Agent (INS 500(ii)), Acidity Regulator (INS 521)).",
    decl: "CONTAINS PERMITTED NATURAL COLOUR (INS 160c) AND ADDED FLAVOURS (NATURAL AND NATURE-IDENTICAL FLAVOURING SUBSTANCES).",
    contains: "Milk", may: "wheat and nuts",
    nut: [["Energy", 459.55, "kcal"], ["Protein", 1.97, "g"], ["Total Fat", 11.91, "g"], ["Saturated Fat", 7.16, "g"], ["Cholesterol", 11.36, "mg"], ["Total Carbohydrate", 86.12, "g"], ["Total Sugar", 38.36, "g"], ["Added Sugar", 28.24, "g"], ["Sodium", 130.76, "mg"]]
  },
  "cheddar-cheese": {
    ing: "Popped Maize Kernels, Indian Cheese Paste (Vegetable Oil (Palm Oil, Coconut Oil), Corn Maltodextrin, Milk Solids, Iodised Salt, Corn Starch, Flavour Enhancers (Disodium Guanylate – INS 627, Disodium Inosinate – INS 631), Natural Flavouring Substances, Colour (Paprika Extract – INS 160c), Nature-Identical Flavouring Substances, Antioxidants (Alpha-Tocopherol – INS 307, Tertiary Butylhydroquinone (TBHQ) – INS 319), Acidity Regulator (Citric Acid – INS 330)), Refined Sunflower Oil, Emulsifier (Soy Lecithin – INS 322).",
    decl: "CONTAINS PERMITTED NATURAL COLOUR (INS 160c) AND ADDED FLAVOURS (NATURAL AND NATURE-IDENTICAL FLAVOURING SUBSTANCES).",
    contains: "Milk and soy",
    nut: [["Energy", 544.94, "kcal"], ["Protein", 7.81, "g"], ["Total Fat", 36.94, "g"], ["Saturated Fat", 20.68, "g"], ["Trans Fat", 0, "g"], ["Cholesterol", 0, "mg"], ["Total Carbohydrate", 48.71, "g"], ["Total Sugar", 8.75, "g"], ["Added Sugar", 0, "g"], ["Sodium", 629.34, "mg"]]
  },
  "cheesy-sriracha": {
    ing: "Popped Maize Kernels, Cheese Paste (Vegetable Oil (Palm Oil, Coconut Oil), Corn Maltodextrin, Milk Solids, Iodised Salt, Corn Starch, Flavour Enhancers (Disodium Guanylate – INS 627, Disodium Inosinate – INS 631), Natural Flavouring Substances, Colour (Paprika Extract – INS 160c), Nature-Identical Flavouring Substances, Antioxidants (Alpha-Tocopherol – INS 307, Tertiary Butylhydroquinone (TBHQ) – INS 319), Acidity Regulator (Citric Acid – INS 330)), Refined Sunflower Oil, Sriracha Seasoning (Sugar, Iodised Salt, Dried Glucose Syrup, Dehydrated Powders (Onion, Garlic), Mixed Spices (Chillies), Tomato Powder, Flavour Enhancer (Disodium 5'-Ribonucleotides – INS 635), Acidity Regulator (Citric Acid – INS 330), Hydrolysed Vegetable Protein (Soy), Natural and Nature-Identical Flavouring Substances, Permitted Food Colour (Paprika Extract – INS 160c(i)), Anti-Caking Agent (Silicon Dioxide – INS 551)).",
    decl: "CONTAINS PERMITTED NATURAL COLOUR (INS 160c) AND ADDED FLAVOURS (NATURAL AND NATURE-IDENTICAL FLAVOURING SUBSTANCES).",
    contains: "Milk and soy",
    nut: [["Energy", 552.29, "kcal"], ["Protein", 8.02, "g"], ["Total Fat", 35.21, "g"], ["Saturated Fat", 19.86, "g"], ["Trans Fat", 0, "g"], ["Cholesterol", 18.9, "mg"], ["Total Carbohydrate", 50.83, "g"], ["Total Sugar", 3.49, "g"], ["Added Sugar", 0, "g"], ["Sodium", 371.7, "mg"]]
  },
  "sriracha-spice": {
    ing: "Popped Maize Kernels, Refined Sunflower Oil, Sriracha Seasoning (Sugar, Iodised Salt, Dried Glucose Syrup, Dehydrated Powders (Onion, Garlic), Mixed Spices (Chillies), Tomato Powder, Flavour Enhancer (Disodium 5'-Ribonucleotides – INS 635), Acidity Regulator (Citric Acid – INS 330), Hydrolysed Vegetable Protein (Soy), Natural and Nature-Identical Flavouring Substances, Permitted Food Colour (Paprika Extract – INS 160c(i)), Anti-Caking Agent (Silicon Dioxide – INS 551)).",
    decl: "CONTAINS PERMITTED NATURAL COLOUR (INS 160c) AND ADDED FLAVOURS (NATURAL AND NATURE-IDENTICAL FLAVOURING SUBSTANCES).",
    contains: "Soy",
    nut: [["Energy", 452.26, "kcal"], ["Protein", 5.91, "g"], ["Total Fat", 18.35, "g"], ["Saturated Fat", 3.85, "g"], ["Total Carbohydrate", 69.34, "g"], ["Total Sugar", 10.54, "g"], ["Added Sugar", 0, "g"], ["Sodium", 513.5, "mg"]]
  }
};
