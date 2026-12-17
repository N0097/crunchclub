/*
 * CRUNCH CLUB — PRODUCT CATALOG
 * ------------------------------------------------------------
 * This is the ONE file to edit for flavours, prices and delivery charges.
 * The website and the payment server both read prices from here,
 * so a customer can never change the price in their browser.
 *
 * Flavours are the real ones. Prices are the selling prices from the team's
 * cost sheet (December 2026), in rupees. Sweetened flavours and Chilli Caramel
 * come in a tin; the other savoury flavours come in 90 g and 130 g pouches.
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
      { id: "tin", label: "Tin" },
      { id: "90g", label: "Pouch · 90 g" },
      { id: "130g", label: "Pouch · 130 g" }
    ],

    // The 14 flavours, as on the website. Each price list uses the size ids above:
    // a tin flavour has { "tin": price }, a pouch flavour has { "90g": price, "130g": price }.
    // A flavour with no price can't be ordered: the server refuses it.
    products: [
          {
                "id": "crunchy-litchi",
                "name": "Crunchy Litchi",
                "tagline": "Sweet, floral litchi on a crunchy shell.",
                "description": "Sweet, floral litchi on a crunchy shell.",
                "prices": {"tin": 269},
                "colors": [
                      "#F3C3C6",
                      "#F3C3C6"
                ],
                "tags": [
                      "Sweetened"
                ]
          },
          {
                "id": "caramel-krisp",
                "name": "Caramel Krisp",
                "tagline": "Golden caramel coating with a proper crackle.",
                "description": "Golden caramel coating with a proper crackle.",
                "prices": {"tin": 229},
                "colors": [
                      "#E8C08A",
                      "#E8C08A"
                ],
                "tags": [
                      "Sweetened"
                ]
          },
          {
                "id": "double-choco-fudge",
                "name": "Double Choco Fudge",
                "tagline": "Chocolate on chocolate. Fudge-level rich.",
                "description": "Chocolate on chocolate. Fudge-level rich.",
                "prices": {"tin": 229},
                "colors": [
                      "#4A2418",
                      "#4A2418"
                ],
                "tags": [
                      "Sweetened"
                ]
          },
          {
                "id": "blueberry",
                "name": "Blueberry",
                "tagline": "Bright, fruity blueberry sweetness.",
                "description": "Bright, fruity blueberry sweetness.",
                "prices": {"tin": 279},
                "colors": [
                      "#CDA9C9",
                      "#CDA9C9"
                ],
                "tags": [
                      "Sweetened"
                ]
          },
          {
                "id": "confetti",
                "name": "Confetti",
                "tagline": "Every piece a different colour. Our Christmas special, in limited stock.",
                "description": "Every piece a different colour. Our Christmas special, in limited stock.",
                "prices": {"tin": 299},
                "colors": [
                      "#1E4A37",
                      "#1E4A37"
                ],
                "tags": [
                      "Sweetened"
                ]
          },
          {
                "id": "matcha",
                "name": "Matcha",
                "tagline": "Green tea, sweet and a little earthy.",
                "description": "Green tea, sweet and a little earthy.",
                "prices": {"tin": 299},
                "colors": [
                      "#C6D7A0",
                      "#C6D7A0"
                ],
                "tags": [
                      "Sweetened"
                ]
          },
          {
                "id": "chilli-caramel",
                "name": "Chilli Caramel",
                "tagline": "Chilli, cheese and a little caramel. Sweet, then the kick.",
                "description": "Chilli, cheese and a little caramel. Sweet, then the kick.",
                "prices": {"tin": 219},
                "colors": [
                      "#7E2A19",
                      "#7E2A19"
                ],
                "tags": [
                      "Savoury"
                ]
          },
          {
                "id": "garlic-cheese",
                "name": "Garlic Cheese",
                "tagline": "Toasty garlic and cheese in every handful.",
                "description": "Toasty garlic and cheese in every handful.",
                "prices": {"90g": 149, "130g": 199},
                "colors": [
                      "#F2E2A8",
                      "#F2E2A8"
                ],
                "tags": [
                      "Savoury"
                ]
          },
          {
                "id": "cheddar-cheese",
                "name": "Cheddar Cheese",
                "tagline": "Sharp, salty cheddar, edge to edge.",
                "description": "Sharp, salty cheddar, edge to edge.",
                "prices": {"90g": 179, "130g": 249},
                "colors": [
                      "#F5C24D",
                      "#F5C24D"
                ],
                "tags": [
                      "Savoury"
                ]
          },
          {
                "id": "cheesy-sriracha",
                "name": "Cheesy Sriracha",
                "tagline": "Cheese first, then the sriracha kicks in.",
                "description": "Cheese first, then the sriracha kicks in.",
                "prices": {"90g": 179, "130g": 249},
                "colors": [
                      "#F29A55",
                      "#F29A55"
                ],
                "tags": [
                      "Savoury"
                ]
          },
          {
                "id": "sriracha-spice",
                "name": "Sriracha Spice",
                "tagline": "Straight sriracha heat. For the brave.",
                "description": "Straight sriracha heat. For the brave.",
                "prices": {"90g": 149, "130g": 189},
                "colors": [
                      "#A3241A",
                      "#A3241A"
                ],
                "tags": [
                      "Savoury"
                ]
          },
          {
                "id": "peri-peri",
                "name": "Peri Peri",
                "tagline": "Bird's eye chilli, garlic and a squeeze of lemon. Hot and bright.",
                "description": "Bird's eye chilli, garlic and a squeeze of lemon. Hot and bright.",
                "prices": {"90g": 149, "130g": 179},
                "colors": [
                      "#2F5A45",
                      "#2F5A45"
                ],
                "tags": [
                      "Savoury"
                ]
          },
          {
                "id": "magic-masala",
                "name": "Magic Masala",
                "tagline": "Warm Indian masala on every piece. The desi one.",
                "description": "Warm Indian masala on every piece. The desi one.",
                "prices": {"90g": 149, "130g": 179},
                "colors": [
                      "#6B3A1E",
                      "#6B3A1E"
                ],
                "tags": [
                      "Savoury"
                ]
          },
          {
                "id": "maggie-masala",
                "name": "Maggie Masala",
                "tagline": "The noodle-masala taste you grew up on, now on popcorn.",
                "description": "The noodle-masala taste you grew up on, now on popcorn.",
                "prices": {"90g": 149, "130g": 179},
                "colors": [
                      "#2E3F7A",
                      "#2E3F7A"
                ],
                "tags": [
                      "Savoury"
                ]
          }
    ]
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = CATALOG;
  } else {
    root.CATALOG = CATALOG;
  }
})(typeof window !== "undefined" ? window : this);
