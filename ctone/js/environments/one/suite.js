// suite - a multi-room apartment (~12.6m x 10.3m, 3m ceiling @ ~1.15cm/unit - the studio's scale)
// floor: y=-130; walls: x=+/-550, z=+/-450
// - kitchen (back left, x -550 to -150, z -450 to 50 - open to the rest): a counter run along the
//   back wall (sink, gas range), another along the left (fridge, microwave), wall cupboards over
//   both, and an island
// - dining (back middle, x -150 to 150): a table for four, a wide gilt mirror on the back wall
// - bedroom (back right, x 150 to 550, z -450 to -50 - door on its front wall): a double bed
//   (head to the left wall) between nightstands, a dresser (back wall), a desk (right wall - a banker's
//   lamp on it, its own pull chain), and a walk-in closet in its back
//   right corner (x 410 to 550, z -450 to -310 - door, wardrobe, shelves)
// - living (front, x -150 to 550, z -50 to 450): a couch facing an entertainment center (tv) on
//   the bedroom's front wall, a coffee table, a bookshelf (the front wall, left of the fish tank),
//   and a trophy case on the right wall - concealing a door (the building world's, to the secret
//   elevator: push the case aside - see zero.core.Shelf.shove(), zero.core.Thing.concealed())
// - bathroom (front left, x -550 to -250, z 150 to 450 - door on its back wall): a walk-in shower, toilet,
//   sink, mirror
// - a hot tub (the living room's open left half): cedar, lit from under, steaming - jets on the rim's panel
// - coat closet (front, x -250 to -150, z 330 to 450 - door): a wardrobe
// - plants: a ficus (the living room's front right corner), leafy houseplants (the dining room's
//   back right corner, by the entry), flowers on the dining and coffee tables
// - a fish tank on a cabinet stand, on the living room's front wall; a fishbowl on a bedroom nightstand
//   (a table lamp on the other)
// lights: a lamp per room - pendants (kitchen), a chandelier (dining), a drum shade (living), domes
// (the rest) - only the living room's starts on; switches by the doors (but the bathroom's: on as you step in)
environments.one.suite = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -130,
		CABTEX = "/maps/one/white.jpg", // (carpentry looks: styles and wears - see templates.one.carpentry)
		WALLTEX = "/maps/one/yellowcloth.jpg",
		// a carpentry piece standing on the floor - its center's floor + half its height (see
		// zero.core.Shelf.height()) - facing rot (0: +z)
		// (polished walnut unless extra says otherwise - see templates.one.carpentry: it's a nice place)
		piece = function(variety, x, z, rot, extra) {
			const p = CT.merge(extra, {
				variety: variety,
				style: "walnut",
				wear: "polished"
			});
			p.position = [x, FL + zero.core.Shelf.height(p) / 2, z];
			p.rotation = [0, rot || 0, 0];
			return p;
		},
		counter = function(x, z, width, rot, extra) { // kitchen base cabinet + countertop
			return piece("counter", x, z, rot, CT.merge(extra, {
				width: width,
				doors: width >= 70 ? 2 : 1,
				style: "walnutstone", // (walnut cabinets, a stone top)
				top: { thickness: 5, overhang: 5 }
			}));
		},
		cupboard = function(x, z, width, rot) { // wall cupboard - bottom at y=15
			return {
				variety: "cupboard",
				style: "walnut",
				wear: "polished",
				width: width,
				doors: width >= 70 ? 2 : 1,
				position: [x, 50, z],
				rotation: [0, rot || 0, 0]
			};
		},
		// an interior wall (full height), along x (z fixed) or z (x fixed), from a to b
		wall = function(axis, at, a, b) {
			const len = b - a, mid = (a + b) / 2;
			return {
				texture: WALLTEX,
				position: axis == "x" ? [mid, 0, at] : [at, 0, mid],
				dimensions: axis == "x" ? [len, 260, 10] : [10, 260, len]
			};
		},
		// ... with a doorway (width wide, centered on door) - the walls either side, and a
		// header over it (the door's 200 tall)
		doorwall = function(axis, at, a, b, door, width) {
			const hw = width / 2;
			return [
				wall(axis, at, a, door - hw),
				wall(axis, at, door + hw, b),
				{
					texture: WALLTEX,
					position: axis == "x" ? [door, 100, at] : [at, 100, door],
					dimensions: axis == "x" ? [width, 60, 10] : [10, 60, width]
				}
			];
		},
		door = function(axis, at, pos, width) { // a wood door in a doorwall's doorway
			return {
				variety: "wood",
				width: width,
				height: 200,
				thickness: 6,
				position: axis == "x" ? [pos, -30, at] : [at, -30, pos],
				rotation: [0, axis == "x" ? 0 : P2, 0]
			};
		},
		// a trophy (an ornament - see the trophy case: just for looking at), standing at (x, y, z) on
		// a shelf (its local coords): its look, zero.base.items["<metal> <kind>"] - metal: gold, silver,
		// bronze - kind: cup, figure, plaque
		trophy = (function() {
			let n = 0;
			return (kind, metal, x, y, z) => ({
				name: "trophy" + (n++),
				kind: "ornament",
				ornament: metal + " " + kind,
				position: [x, y, z || 0]
			});
		})(),
		// a potted plant (see zero.core.Flora.Planter) - its pot's bottom at y (default: the floor)
		planter = function(plant, x, z, extra, y) {
			return CT.merge(extra, {
				plant: plant,
				position: [x, y || FL, z],
				rotation: [0, Math.random() * 2 * P, 0]
			});
		},
		// a ceiling light - a lamp (see zero.core.Appliance.Bulb.lamps: chandelier, pendant, drum,
		// dome) hanging drop below the ceiling (y 130)
		bulb = function(x, z, extra) {
			return CT.merge(extra, {
				invariance: 4,
				intensity: 0.6,
				position: [x, 130 - ((extra && extra.drop) || 5), z],
				rotation: [P, 0, 0]
			});
		},
		// a standing lamp (see zero.core.Appliance.Bulb.lamps: desk - a banker's lamp, table) at (x, y, z),
		// facing rot (0: +z): on the building circuit, no wall switch - its own pull chain (see
		// Bulb.tug()) - starting off
		standlamp = function(lamp, x, y, z, rot, extra) {
			return CT.merge(extra, {
				lamp: lamp,
				ownCircuit: false,
				off: true,
				flickRate: 0,
				intensity: 0.5,
				distance: 300,
				shadows: false, // (in its shade - nobody'd see them)
				color: 0xffe8b0,
				position: [x, y, z],
				rotation: [0, rot, 0]
			});
		};
	return {
		texture: WALLTEX,
		shadows: true,
		leaks: false, // (it's a nice place - the plumbing works: see Appliance.Leaker)
		shell: {
			dimensions: [1100, 260, 900],
			floor: { // hardwood - planks ~13 wide (~15cm): the texture's 8 to a repeat, ~104 units
				texture: "/maps/one/hardwood.jpg",
				repeat: [10.6, 8.65] // (1100 x 900)
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {}
				}
			},
			appliances: {
				panel: {
					parts: [{ // living, on the coat closet's outer (right) wall, by the entry
						position: [-144, -30, 390],
						rotation: [0, P2, 0],
						switch: [{ circuit: "bulb2" }] // (the living room's - on)
					}, { // bedroom, inside its front wall, right of the door
						position: [280, -30, -56], // (between the door and the dresser)
						rotation: [0, P, 0],
						switch: [{ circuit: "bulb3", off: true }, { circuit: "bulb5", off: true }]
					}, { // kitchen and dining, on the back wall between them (the last counter ends at x -155,
						// the dining mirror's frame starts at -84), facing in
						position: [-120, -30, -449],
						switch: [{ circuit: "bulb0", off: true }, { circuit: "bulb1", off: true }]
					}]
				},
				bulb: {
					circuit: "building",
					parts: [
						// kitchen - three brass pendants over the island (its top's at floor + 90: ~95 under them)
						bulb(-350, -130, { lamp: "pendant", count: 3, spacing: 38, drop: 70 }),
						// dining - a gilt chandelier over the table (~80 over its top)
						bulb(0, -280, { lamp: "chandelier", drop: 85 }),
						// living (the biggest) - a wide drum shade
						bulb(200, 200, { distance: 800, lamp: "drum", drop: 30 }),
						// bedroom, bathroom, walk-in closet - frosted glass domes, close to the ceiling
						bulb(280, -200, { lamp: "dome", drop: 8 }),
						// (the bathroom's: no switch - on as you step onto its tile, out 10s after you've left - see the floor's onupon)
						bulb(-400, 300, { flickRate: 0, intensity: 0.5, lamp: "dome", radius: 10, drop: 7, delay: 1000, timeout: 10 }), // (steady - it's a nice place)
						bulb(480, -380, { intensity: 0.3, lamp: "dome", radius: 9, drop: 7 }),
						// bedroom - a banker's lamp on the desk (its top's at floor + 73), at its back left, facing
						// the chair; a table lamp (a blue glazed urn, a fabric shade) on the nightstand by the wall
						// (its top's at floor + 54 - the other's got the fishbowl), dimmer
						standlamp("desk", 530, FL + 73, -205, -P2),
						standlamp("table", 177, FL + 54, -295, P2, { intensity: 0.4, distance: 250 })
					]
				},
				fridge: {
					circuit: "building",
					parts: [{ // kitchen, left wall, at the back counter's end, facing into the kitchen
						variety: "white",
						contents: [{ name: "apple" }, { name: "soda" }, { name: "hot dog" }, { name: "donut" }], // (look inside - see zero.core.Appliance.stow())
						position: [-517.5, -45, -350],
						rotation: [0, P2, 0]
					}]
				},
				oven: {
					circuit: "building",
					parts: [{ // kitchen, in the back counter run (x -305 to -225), facing out
						variety: "steel",
						width: 80,
						topThickness: 5,
						topOverhang: 5,
						position: [-265, -90, -422.5]
					}]
				},
				microwave: {
					circuit: "building",
					parts: [{ // kitchen, on the left counter run's front section
						variety: "white",
						position: [-530, -31, -190],
						rotation: [0, P2, 0]
					}]
				},
				computer: {
					circuit: "building",
					parts: [{ // the tv, on the entertainment center's media shelf (its top at floor + 58.5),
						// facing the couch
						variety: "widescreen",
						position: [420, FL + 58.5, -24]
					}]
				},
				vcr: {
					circuit: "building",
					parts: [{ // in the entertainment center's media shelf slot, under the tv (its floor at
						// floor + 47.5, 8 tall: center + 4), at its front (z -4) - plays tapes on the
						// nearest tv (see zero.core.Appliance.Vcr)
						variety: "silver",
						position: [420, FL + 51.5, -16]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			vent: { // the air handler's (see zero.core.Appliance.Vent - and one.airroom): up high, tissue strips on them
				parts: [{ // dining: the back wall, over the mirror
					position: [0, 100, -449.5]
				}, { // living: the right wall, toward the front
					position: [549.5, 100, 330],
					rotation: [0, -P2, 0]
				}]
			},
			radiator: { // the boiler's (see zero.core.Appliance.Radiator) - freshly painted (it's a nice place)
				parts: [{ // dining: the back wall, under the mirror
					sections: 14,
					paint: { color: 0xece6d8, shininess: 60, specular: 0x555555, emissive: 0x000000 },
					position: [0, FL, -438] // base (floor level) - its back 9 behind that, off the wall
				}, { // living: the front wall, between the door and the corner (behind the couch)
					sections: 16,
					paint: { color: 0xece6d8, shininess: 60, specular: 0x555555, emissive: 0x000000 },
					position: [420, FL, 438], // (clear of the ficus, in the corner)
					rotation: [0, P, 0]
				}]
			},
			gate: {
				parts: [
					door("x", 150, -320, 80), // bathroom
					door("x", 330, -200, 70), // coat closet
					door("x", -50, 230, 80), // bedroom
					door("x", -310, 480, 70) // walk-in closet
				]
			},
			sink: {
				parts: [{ // kitchen, in the back counter run's gap (x -465 to -395), facing out
					variety: "kitchen",
					position: [-430, FL, -420] // base (floor level), not center
				}, { // bathroom, back against its back wall, left of the door
					variety: "bathroom",
					position: [-470, FL, 180.6] // base (floor level), not center
				}]
			},
			toilet: {
				parts: [{ // bathroom, back against its right wall
					variety: "white",
					position: [-287.5, FL, 350], // base (floor level), not center
					rotation: [0, -P2, 0]
				}]
			},
			paperroll: { // (see zero.core.PaperRoll - on brass stands: it's a nice place)
				parts: [{ // bathroom - a floor stand beside the toilet (on its shower side), in easy reach: the
					// roll on its arm (toward the room), its end folded to a point, two spares under it
					stand: true,
					finish: "brass",
					left: 0.85,
					strip: 5,
					point: true,
					spares: 2,
					position: [-294, FL, 386],
					rotation: [0, P, 0] // (its loose end toward the toilet)
				}, { // kitchen - paper towels, on the back counter (its top at floor + 85), by the sink
					paper: "towel",
					stand: true,
					finish: "brass",
					left: 0.85,
					strip: 4,
					position: [-380, FL + 85, -435]
				}]
			},
			shower: { // (see zero.core.Appliance.Shower)
				parts: [{ // bathroom: a walk-in, back against the front wall, in the left corner (x -550 to -420, z 350 to
					// 450) - glass on its open sides, the way in at the front's right end (toward the toilet): a rain head,
					// a handheld, a niche with bottles
					position: [-485, FL, 400], // base (floor level), not center
					rotation: [0, P, 0]
				}]
			},
			hottub: { // (see zero.core.Appliance.HotTub)
				parts: [{ // living: out in the open left half (x -5 to 185, z 95 to 285), its step toward the couch - clear of
					// the bookshelf and fish tank (the front wall), the walk in from the entry, the dining room. full and
					// hot (the building's water heater); its jets: the button on the rim's panel
					position: [90, FL, 190], // base (floor level), not center
					rotation: [0, P2, 0]
				}]
			},
			planter: {
				parts: [
					planter("ficus", 515, 415, { potRadius: 14, potHeight: 24, plantScale: 2.6 }), // living, front right corner
					planter("houseplant", 115, -420, { pot: "ceramic", potRadius: 11, potHeight: 20, plantScale: 1.8 }), // dining, back right corner
					planter("houseplant", -125, 290, { pot: "black", plantScale: 1.6 }), // living, by the entry (the coat closet's wall)
					// (on the tables: the dining table's top at floor + 74 - legs 72, a 4 thick top; the coffee table's at floor + 40)
					planter("flowerpot", 0, -280, { pot: "glazed", potRadius: 6, potHeight: 9, plantScale: 0.9 }, FL + 74),
					planter("flowerpot", 400, 120, { pot: "ceramic", potRadius: 4.5, potHeight: 7, plantScale: 0.6 }, FL + 40)
				]
			},
			aquarium: {
				parts: [{ // living, on its stand (see carpentry: the cabinet, its top board's at floor + 61) on the front wall
					position: [150, FL + 61, 427],
					rotation: [0, P, 0]
				}, { // bedroom - a fishbowl, a goldfish, on the nightstand by the door (its top's at
					// floor + 54: 8 legs, a 44 body, a 2 thick top)
					shape: "bowl",
					position: [177, FL + 54, -105]
				}]
			},
			mirror: {
				parts: [{ // bathroom, over the sink (frame back flush w/ the wall, z=155)
					width: 40,
					height: 60,
					position: [-470, -11, 158.5]
				}, { // dining, a wide gilt mirror on the back wall (the kitchen cupboards' wall - they end at
					// x -155), centered over the table: its frame's back flush with the wall (z -450)
					width: 140,
					height: 70,
					textureWidth: 1024,
					textureHeight: 512, // (its 2:1 shape)
					frame: { style: "ornate", border: 6 },
					position: [0, 0, -446.5] // (the glass from y -35 to 35: ~1.1 to 1.9m up)
				}]
			},
			carpentry: {
				parts: [
					// kitchen - the back counter run (z -450): counters around the sink's and the
					// range's gaps, and cupboards over them
					counter(-505, -422.5, 80), // x -545 to -465 (sink after)
					counter(-350, -422.5, 90), // x -395 to -305 (range after)
					counter(-190, -422.5, 70), // x -225 to -155
					cupboard(-505, -432.5, 80), cupboard(-350, -432.5, 90), cupboard(-190, -432.5, 70),
					// ... the left run (x -550), past the fridge
					counter(-522.5, -270, 80, P2), // z -310 to -230
					counter(-522.5, -190, 80, P2), // z -230 to -150 (microwave on it)
					cupboard(-532.5, -270, 80, P2), cupboard(-532.5, -190, 80, P2),
					// ... an island, facing the cooking side, its top overhanging the other
					counter(-390, -130, 80, P, { top: { thickness: 5, overhang: 5, backOverhang: 25 } }),
					counter(-310, -130, 80, P, { top: { thickness: 5, overhang: 5, backOverhang: 25 } }),
					// ... and barstools along its overhang (to z -77.5), pulled out from it (to sit at) - carryable
					// (pick one up, set it down elsewhere: see zero.core.Person.pickUp())
					piece("barstool", -410, -52, P, { style: "modern" }),
					piece("barstool", -350, -52, P, { style: "modern" }),
					piece("barstool", -290, -52, P, { style: "modern" }),
					// dining - a table for four
					piece("table", 0, -280, 0, { width: 140, depth: 80, legs: { length: 72, width: 4 } }),
					piece("chair", 0, -205, P),
					piece("chair", 0, -355, 0),
					piece("chair", -100, -280, P2),
					piece("chair", 100, -280, -P2),
					// bedroom - the bed, head to its left wall, between nightstands; a dresser on the back wall
					piece("bed", 242, -200, P2, { wear: null }), // (white linen on a walnut frame - unpolished: linen doesn't shine)
					piece("nightstand", 177, -295, P2),
					piece("nightstand", 177, -105, P2),
					piece("dresser", 280, -426.5), // (on the back wall, x 230-330: between the left wall and the walk-in - facing in)
					// ... a desk on the right wall (z -230 to -130 - clear of the walk-in's door), its top at
					// floor + 73 (62 legs: the dining table's height), and a chair at it
					piece("desk", 524, -180, -P2, { width: 100, depth: 50, legs: { length: 62, width: 3 } }),
					piece("chair", 470, -180, P2),
					// ... the walk-in closet: a wardrobe on its back wall, shelves on its right
					piece("wardrobe", 480, -421.5),
					piece("cabinet", 534, -362, -P2, { width: 60, depth: 30, levels: 5, spacing: 25 }),
					// coat closet - a wardrobe on its front wall
					piece("wardrobe", -200, 421.5, P),
					// living - a couch facing the entertainment center (on the bedroom's front wall,
					// x 315 to 525), a coffee table between, a trophy case on the right wall (concealing a
					// door), a bookshelf on the front wall
					piece("couch", 420, 300, P, { style: "leather", wear: null }), // (dark leather - its own sheen - on walnut legs. ~120 clear of the coffee table, to walk between)
					{
						variety: "entcenterwide", // (an ensemble - see zero.core.Shelving: position at floor level)
						style: "walnut",
						wear: "polished",
						items: [{ // (on its first tower's third shelf, spine out - take it, play it in
							// the vcr: see zero.core.Tape)
							thing: "Tape", kind: "tape", name: "tunes", label: "red", video: "tlchan:tunes",
							position: [0, -6.5, 12]
						}],
						position: [420, FL, -24]
					},
					piece("table", 420, 120, 0, { width: 90, depth: 45, legs: { length: 38, width: 3 }, style: "black" }),
					// the trophy case: on the right wall (z 60 to 160 - clear of the couch, at 263), its back
					// (x 548) just in front of a door (the building world's - to the secret elevator: z 75
					// to 145, 170 tall), which it hides (conceals - see zero.core.Thing.concealed()). push it
					// (see zero.core.Shelf.shove()): it scrapes along the wall, its width and then some (to
					// z 170 to 270 - still clear of the couch: it's at x 342 to 498), and there's the door.
					// trophies on its shelves (their tops at -95, -55, -15, 25 and 65, from its middle)
					piece("trophycase", 528, 110, -P2, {
						conceals: "secretdoor",
						items: [
							trophy("cup", "gold", -25, -55), trophy("figure", "silver", 0, -55), trophy("cup", "bronze", 25, -55),
							trophy("plaque", "gold", -20, -15, -8), trophy("figure", "gold", 20, -15),
							trophy("cup", "silver", 0, 25), trophy("figure", "bronze", -28, 25), trophy("figure", "bronze", 28, 25),
							trophy("cup", "gold", -15, 65), trophy("plaque", "silver", 20, 65, -8),
							trophy("plaque", "bronze", 0, -95, -8)
						]
					}),
					// ... and the bookshelf, on the front wall, left of the fish tank (x -40 to 80: the tank's
					// stand starts at 110)
					piece("bookshelf", 20, 439, P, { spacing: 35 }),
					// ... and the fish tank's stand, on the front wall (x 110 to 190): its top board's at floor + 61
					// (3 levels 30 apart, from the floor - the top one's 2 thick)
					piece("cabinet", 150, 427, P, { width: 80, depth: 36, levels: 3, spacing: 30, thickness: 2 })
				]
			}
		},
		floor: {
			stepper: "rug",
			texture: CABTEX,
			material: {
				side: THREE.DoubleSide
			},
			parts: [{ // kitchen tile - big (~46cm: 40 unit) cream squares, thin grout (the grid texture)
				texture: "/maps/one/grid.png",
				repeat: [10, 12.5], // (400 x 500)
				material: {
					color: 0xe9e1d0,
					shininess: 60,
					side: THREE.DoubleSide
				},
				planeGeometry: true,
				position: [-350, -129.5, -200],
				scale: [4, 5, 1]
			}, { // bathroom tile - ~23cm (20 unit) squares with dark grout (the grid texture, repeated),
				// tinted a soft blue-gray, so the white shower, toilet and sink stand out
				texture: "/maps/one/grid.png",
				repeat: [15, 15],
				material: {
					color: 0x7a9fb0,
					side: THREE.DoubleSide
				},
				planeGeometry: true,
				position: [-400, -129.5, 300],
				scale: [3, 3, 1],
				onupon: { circuit: "bulb4" } // (its light - see Thing.onupon(), Appliance.Bulb.timeOut())
			}, { // living rug
				texture: "/maps/one/rug2.jpg",
				planeGeometry: true,
				position: [420, -129.5, 120],
				scale: [3, 3, 1]
			}, { // bedroom rug - dark and ornate
				texture: "/maps/one/rug5.jpg",
				planeGeometry: true,
				position: [300, -129.5, -200],
				scale: [2.4, 2.6, 1]
			}]
		},
		obstacle: {
			stepper: "wood",
			texture: WALLTEX,
			parts: [].concat(
				// bathroom - right wall, back wall (door)
				[wall("z", -250, 150, 450)],
				doorwall("x", 150, -550, -250, -320, 80),
				// coat closet - right wall, back wall (door)
				[wall("z", -150, 330, 450)],
				doorwall("x", 330, -250, -150, -200, 70),
				// bedroom - left wall, front wall (door)
				[wall("z", 150, -450, -50)],
				doorwall("x", -50, 150, 550, 230, 80),
				// walk-in closet - left wall, front wall (door)
				[wall("z", 410, -450, -310)],
				doorwall("x", -310, 410, 550, 480, 70)
			)
		}
	};
})();
