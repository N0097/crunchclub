/*
 * CRUNCH CLUB — PRODUCT CATALOG
 * ------------------------------------------------------------
 * This is the ONE file to edit for flavours, prices and delivery charges.
 * The website and the payment server both read prices from here,
 * so a customer can never change the price in their browser.
 *
 * Everything below is a PLACEHOLDER — swap in your real flavours/prices.
 * Prices are in rupees.
 */
(function (root) {
  var CATALOG = {
    brand: "Crunch Club",
    currency: "INR",

    // Delivery options shown at checkout
    delivery: {
      campus: {
        label: "Campus / hostel delivery",
        note: "Masters' Union, Gurugram — delivered to your hostel or block",
        fee: 0
      },
      india: {
        label: "Ship anywhere in India",
        note: "Delivered in 4–7 working days",
        fee: 60,
        freeAbove: 599 // shipping becomes free when the order subtotal is at least this
      }
    },

    // Allow Cash on Delivery? (true / false)
    codEnabled: true,

    // Pack sizes. Each flavour's price list below must use these ids.
    sizes: [
      { id: "regular", label: "Regular tub · 100g" },
      { id: "party", label: "Party tub · 250g" }
    ],

    products: [
      {
        id: "classic-butter",
        name: "Classic Butter",
        tagline: "The movie-night OG",
        description: "Fluffy mushroom popcorn tossed in slow-melted butter and a pinch of sea salt. Simple, warm, and impossible to stop eating.",
        prices: { regular: 129, party: 249 },
        colors: ["#FFD23F", "#F4A300"],
        tags: ["Bestseller", "Savoury"]
      },
      {
        id: "cheddar-cheese",
        name: "Cheddar Cheese",
        tagline: "Loud, orange, cheesy",
        description: "Every kernel coated edge-to-edge in sharp aged cheddar seasoning. Leaves the good kind of orange on your fingers.",
        prices: { regular: 149, party: 279 },
        colors: ["#FF9F1C", "#E5600B"],
        tags: ["Bestseller", "Savoury"]
      },
      {
        id: "salted-caramel",
        name: "Salted Caramel",
        tagline: "Crunchy glass-coat caramel",
        description: "Hand-tossed in golden caramel, then finished with flaky salt for that sweet-salty crunch you'll hear across the room.",
        prices: { regular: 159, party: 299 },
        colors: ["#D98E04", "#8C4A0B"],
        tags: ["Bestseller", "Sweet"]
      },
      {
        id: "peri-peri",
        name: "Peri-Peri",
        tagline: "Hot. Tangy. Dangerous.",
        description: "African bird's-eye chilli, garlic and lemon dusted generously. Starts friendly, ends spicy.",
        prices: { regular: 149, party: 279 },
        colors: ["#E8452C", "#A3200F"],
        tags: ["Spicy", "Savoury"]
      },
      {
        id: "belgian-chocolate",
        name: "Belgian Chocolate",
        tagline: "Dessert, but crunchier",
        description: "Caramel-crisp popcorn drizzled with rich dark Belgian chocolate. Basically a chocolate bar that learned to pop.",
        prices: { regular: 179, party: 329 },
        colors: ["#7A4A2A", "#3B2314"],
        tags: ["Sweet", "Premium"]
      },
      {
        id: "pani-puri",
        name: "Pani Puri Masala",
        tagline: "Our weird one. Trust us.",
        description: "Tangy pudina, jaljeera and black salt — the gol-gappa stall flavour, on popcorn. The flavour everyone dares their friend to try.",
        prices: { regular: 149, party: 279 },
        colors: ["#4CB944", "#1F7A3A"],
        tags: ["Weird one", "Tangy"]
      }
    ]
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = CATALOG;
  } else {
    root.CATALOG = CATALOG;
  }
})(typeof window !== "undefined" ? window : this);
