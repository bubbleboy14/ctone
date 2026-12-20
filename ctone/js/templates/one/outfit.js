// outfits, to pick from (on the tweak page - to change from there), and the one new characters start in
// (casual - see templater/defaults.py). see zero.core.outfit for what goes in them
templates.one.outfit = {
	casual: {
		top: { style: "tee", color: 0x3d7ea6, color2: 0x2b5c7c },
		bottom: { style: "jeans", color: 0x45618f, color2: 0xc98b45 },
		shoes: { style: "sneakers", color: 0xb4b8be, color2: 0xe2e2e2 }
	},
	smart: {
		top: { style: "shirt", color: 0xf4f4f8, color2: 0xe6e2d6 },
		bottom: { style: "trousers", color: 0x2c3040, color2: 0x1a1512 },
		shoes: { style: "shoes", color: 0x3a2318, color2: 0x15100d }
	},
	sporty: {
		top: { style: "tank", color: 0xc8402f, color2: 0xf2f2f2 },
		bottom: { style: "shorts", color: 0x24262e, color2: 0xf2f2f2 },
		shoes: { style: "sneakers", color: 0xc8402f, color2: 0xf6f6f6 }
	},
	rugged: {
		top: { style: "shirt", color: 0xa8322a, color2: 0x231a1c, trim: 0xe0d8c8, pattern: "plaid" },
		bottom: { style: "jeans", color: 0x39506f, color2: 0xc98b45 },
		shoes: { style: "boots", color: 0x7a4e2c, color2: 0x2c2019 }
	},
	cozy: {
		top: { style: "sweater", color: 0xe9e2d0, color2: 0x35507a, pattern: "stripes" },
		bottom: { style: "leggings", color: 0x3a3a44, color2: 0x2a2a32 },
		shoes: { style: "socks", color: 0xe9e2d0, color2: 0x35507a }
	},
	rocker: {
		top: { style: "jacket", color: 0x25232a, color2: 0xe8e8e8 },
		bottom: { style: "jeans", color: 0x2a2a30, color2: 0x55555c },
		shoes: { style: "boots", color: 0x1e1b1e, color2: 0x3a3438 }
	},
	adventurer: {
		top: { style: "tunic", color: 0x5c7a45, color2: 0x4a2f1c },
		bottom: { style: "leggings", color: 0x6b5a44, color2: 0x4a3c2c },
		shoes: { style: "boots", color: 0x6a4426, color2: 0x33241a },
		gloves: { style: "fingerless", color: 0x6a4426, color2: 0x33241a }
	},
	soldier: {
		top: { style: "longsleeve", color: 0x6f7650, color2: 0x3d4430, trim: 0x4a5138, pattern: "camo" },
		bottom: { style: "trousers", color: 0x6f7650, color2: 0x3d4430, trim: 0x23221c, pattern: "camo" },
		shoes: { style: "boots", color: 0x2a2622, color2: 0x171412 }
	},
	beach: {
		bottom: { style: "shorts", color: 0x2a9db0, color2: 0xf7e36a, pattern: "dots" }
	},
	bare: { // (as bare as it gets)
		bottom: { style: "briefs", color: 0xe8e8ec, color2: 0x8a8f9c }
	}
};
