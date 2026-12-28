/*
 * CRUNCH CLUB — PRODUCT CATALOG
 * ------------------------------------------------------------
 * This is the ONE file to edit for flavours, prices and delivery charges.
 * The website and the payment server both read prices from here,
 * so a customer can never change the price in their browser.
 *
 * Flavours are the real ones. "prices" is what the customer pays, "mrp" is the MRP printed on the packet, both in
 * rupees (set on 29 December 2026). The website says "25% off", so every price must be at least 25% below its MRP.
 * Change an MRP here only together with the printed packets. Sweetened flavours and Chilli Caramel
 * come in 150 g pouches; the other savoury flavours come in 90 g and 130 g pouches.
 */
(function (root) {
  var CATALOG = {
    brand: "Crunch Club",
    currency: "INR",

    // Delivery options shown at checkout. For now we deliver only on campus. To deliver outside it as well,
    // add a second part after campus, and the website shows it everywhere by itself:
    //   india: { label: "Ship anywhere in India", note: "Delivered in 4–7 working days", fee: null, freeAbove: null, states: [] }
    // fee: the price in rupees, or null = "we'll confirm on WhatsApp" (then nobody can pay online for that address).
    // freeAbove: free from this order value on, or null. states: [] = all of India, or only some: ["Haryana", "Delhi"]
    delivery: {
      campus: {
        label: "Campus / hostel delivery",
        note: "Masters' Union, Gurugram — delivered to your hostel or block",
        fee: 0
      }
    },

    // Allow Cash on Delivery? (true / false)
    codEnabled: false,

    // Real online payments on crunchclub.in. false switches them off: orders then go through WhatsApp.
    livePayments: true,

    // Pack sizes. Each flavour's price list below must use these ids.
    sizes: [
      { id: "150g", label: "Pouch · 150 g" },
      { id: "90g", label: "Pouch · 90 g" },
      { id: "130g", label: "Pouch · 130 g" }
    ],

    // The 11 flavours, as on the website. Each price list uses the size ids above:
    // a 150 g flavour has { "150g": price }, the others have { "90g": price, "130g": price }.
    // A flavour with no price can't be ordered: the server refuses it.
    products: [
          {
                "id": "crunchy-litchi",
                "name": "Crunchy Litchi",
                "tagline": "Sweet, floral litchi on a crunchy shell.",
                "description": "Sweet, floral litchi on a crunchy shell.",
                "prices": {"150g": 299},
                "mrp": {"150g": 399},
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
                "prices": {"150g": 249},
                "mrp": {"150g": 339},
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
                "prices": {"150g": 249},
                "mrp": {"150g": 339},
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
                "prices": {"150g": 299},
                "mrp": {"150g": 399},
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
                "tagline": "Every piece a different colour.",
                "description": "Every piece a different colour.",
                "prices": {"150g": 349},
                "mrp": {"150g": 469},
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
                "prices": {"150g": 349},
                "mrp": {"150g": 469},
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
                "tagline": "Chilli and caramel. The kick first, then a warm sweetness.",
                "description": "Chilli and caramel. The kick first, then a warm sweetness.",
                "prices": {"150g": 249},
                "mrp": {"150g": 339},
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
                "prices": {"90g": 179, "130g": 239},
                "mrp": {"90g": 239, "130g": 319},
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
                "prices": {"90g": 199, "130g": 279},
                "mrp": {"90g": 269, "130g": 379},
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
                "prices": {"90g": 199, "130g": 279},
                "mrp": {"90g": 269, "130g": 379},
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
                "prices": {"90g": 179, "130g": 239},
                "mrp": {"90g": 239, "130g": 319},
                "colors": [
                      "#A3241A",
                      "#A3241A"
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
