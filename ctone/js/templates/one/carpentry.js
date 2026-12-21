// carpentry looks: variety (the kind of furniture - zero.base.carpentry, its structure) ->
// style (opts.style) -> opts, over the variety's preset (see zero.core.Shelf.fill()). looks
// only (texture, material, panelTexture/panelMaterial - backs, sides, headboards - legs{} and
// top{} textures/materials): sizes are the preset's (or the instance's). an ensemble's style
// goes to its pieces, each looking up its own variety's (see zero.core.Shelving)
templates.one.carpentry = (function() { // (scoped so the looks below aren't globals)
	const WOOD = "/maps/one/wood.jpg", WHITE = "/maps/one/white.jpg",
		FABRIC = "/maps/one/bluefab.jpg", ROCK = "/maps/one/rock4.jpg",
		BLACK = { color: 0x161616, shininess: 60 },
		wood = { texture: WOOD },
		white = { texture: WHITE },
		black = { texture: null, material: BLACK },
		WALNUT = { color: 0x8a5c40 }, // (tints the wood texture a deep reddish brown)
		walnut = { texture: WOOD, material: WALNUT },
		LINEN = { color: 0xf3efe6 },
		cabinetry = { white: white, wood: wood, black: black, walnut: walnut },
		jail = { texture: null, material: { color: 0x7a7e82, shininess: 45, specular: 0x333333 } }; // (gray powder-coat steel - see one.gymjail) // (eg cupboards, wardrobes, entertainment centers)
	return {
		table: { wood: wood, white: white, black: black, walnut: walnut },
		chair: { wood: wood, white: white, black: black, walnut: walnut, steel: jail },
		barstool: {
			wood: wood,
			white: white,
			black: black,
			walnut: walnut,
			modern: { // a walnut seat on black metal legs
				texture: WOOD,
				material: WALNUT,
				legs: { material: BLACK }
			}
		},
		desk: { wood: wood, white: white, walnut: walnut, steel: jail },
		box: { wood: wood },
		chest: { wood: wood },
		cabinet: cabinetry,
		counter: {
			white: white,
			wood: wood,
			black: black,
			walnut: walnut,
			kitchen: { // white cabinets, a stone countertop
				texture: WHITE,
				top: { texture: ROCK }
			},
			butcher: { // white cabinets, a wood (butcher block) countertop
				texture: WHITE,
				top: { texture: WOOD }
			},
			walnutstone: { // walnut cabinets, a stone countertop (eg a nice kitchen - polish it)
				texture: WOOD,
				material: WALNUT,
				top: { texture: ROCK }
			}
		},
		cupboard: cabinetry,
		nightstand: cabinetry,
		dresser: cabinetry,
		wardrobe: cabinetry,
		utilityshelf: {
			steel: { // galvanized-ish steel
				texture: null,
				material: { color: 0x9da2a8, shininess: 70, specular: 0x666666 }
			},
			black: black, // (black wire shelving)
			wood: { // particleboard shelves on steel posts
				texture: WOOD,
				legs: { material: { color: 0x9da2a8, shininess: 70, specular: 0x666666 } }
			}
		},
		bookshelf: {
			wood: wood,
			white: white,
			walnut: walnut,
			posts: { // wood shelves on black corner posts
				texture: WOOD,
				legs: { material: BLACK }
			}
		},
		couch: {
			fabric: { texture: FABRIC },
			woodlegs: { // (on wood legs)
				texture: FABRIC,
				legs: { texture: WOOD }
			},
			leather: { // dark brown leather (polish it, for a sheen), on walnut legs
				texture: null,
				material: { color: 0x4a2b1d, shininess: 30, specular: 0x2a1a10 },
				legs: { texture: WOOD, material: WALNUT }
			}
		},
		futon: { // (a mattress on a frame: legs{})
			fabric: { texture: FABRIC },
			woodframe: {
				texture: FABRIC,
				legs: { texture: WOOD }
			},
			metal: { // a cheap black metal frame
				texture: FABRIC,
				legs: { material: BLACK }
			}
		},
		cot: {
			fabric: { texture: FABRIC },
			steel: { texture: null, material: { color: 0x6c7058, shininess: 10 }, legs: { texture: null, material: jail.material } } // (drab canvas on a steel frame)
		},
		bed: {
			wood: { // a fabric mattress on a wood frame (legs and headboard)
				texture: FABRIC,
				panelTexture: WOOD,
				legs: { texture: WOOD }
			},
			white: {
				texture: FABRIC,
				panelTexture: WHITE,
				legs: { texture: WHITE }
			},
			walnut: { // white linen on a walnut frame (legs and headboard)
				texture: WHITE,
				material: LINEN,
				panelTexture: WOOD,
				panelMaterial: WALNUT,
				legs: { texture: WOOD, material: WALNUT }
			}
		},
		// ensembles: their pieces (cabinets, a counter) look up the same style
		trophycase: cabinetry,
		entcenter: cabinetry,
		entcenterwide: cabinetry
	};
})();

zero.core.Shelf.styles = templates.one.carpentry;

// wears (opts.wear): modifiers over any style (or texture, or material) - tint multiplies the
// color (so it only darkens/dulls: tint a white piece, and it's the tint), shininess/specular
// set the sheen, emissive lifts it (washing it out). see zero.core.Shelf.worn()
zero.core.Shelf.wears = {
	dingy: { // grimy, yellowed, dull
		tint: 0xb3a88e,
		shininess: 2,
		specular: 0x111111
	},
	faded: { // sun-bleached, washed out, matte
		tint: 0xd6d0c6,
		emissive: 0x262420,
		shininess: 4,
		specular: 0x111111
	},
	polished: { // fresh, glossy
		shininess: 90,
		specular: 0x555555
	}
};
