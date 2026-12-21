// splitroom - a damp (moldy - see MOLD) poured-concrete space (like the basement) split two ways: into three levels, and
// its middle level by a brick wall running east-west (z=200, halfway to the south wall). 600 wide
// (x), 800 deep (z), 480 tall:
// - bottom: the floor (y=-240) - shelves, boxes, the building's sump pit (see
//   zero.core.Appliance.Sump - its pump keeps it down: cut its power and it floods), the
//   building's water main (see zero.core.Appliance.WaterMain - shut it: no water, anywhere), and a
//   dehumidifier (see zero.core.Appliance.Dehumidifier - empty its bucket, or it quits) - shorting,
//   to start: the middle level's screwdriver fixes it, once it's been sharpened on the grinder.
//   it's the dampest, moldiest level: leaks drip from the slab overhead (into puddles), and mold
//   spores (and a musty haze) hang in the air
// - middle: a slab (its top at y=-80) - the brick wall, from the slab to the top level's
//   underside, splits it into a big north part (a workbench, a bench grinder on it - see
//   zero.core.Appliance.Grinder) and a small south room (z 210 to 400)
// - top: a slab (its top at y=80), up to the ceiling (y=240) - split too, by another brick wall
//   (z=150): the north part has the main elevator's traction machine (see
//   zero.core.Appliance.Hoist - the apartment's elevator: its ropes up into the shaft); the
//   south part (z 160 to 400) is somebody's place - a bare-bones squat, way smaller (and
//   crappier) than the studio: a cot (on an old rug), a kitchen nook (a card table and a chair,
//   a minifridge, a toaster oven on top of it), a bookshelf of strange reading (fungi and hallucinogens; geometry, the occult
//   and madness; hell), and a toilet, out in the open in the corner. its
//   door (from the apartment) is boarded up, from the other side (see worlds.one.building) - the
//   way in's a hole knocked through the brick wall, down low against the east wall (crawl
//   through it), a curtain hung over it on the squat's side - its bricks heaped in front of it
//   on the other
// two flights of concrete steps (rise 160 each: 10 steps of 16, 200 long), through stairwells
// cut in the slabs, both in the north parts: bottom -> middle (east wall) -> top (west wall).
// the south parts' ways in are the building world's doors (from the apartment - see
// worlds.one.building). (north is -z, east +x.) each of the six spaces has a bare bulb and a
// switch - all off to start, except the south parts'
environments.one.splitroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2,
		BOT = -240, MID = -80, TOP = 80, // (each level's floor - the slabs' tops)
		// black mold (and water stains - see zero.core.util.scuffKinds.moldy): it's damp down here (the
		// sump, a dead dehumidifier) - worst on the bottom level (full strength up to its ceiling, under
		// the middle slab: y -90), thinning out going up, to 30% by the top level's ceiling
		MOLD = { kind: "moldy", under: [BOT + 150, 330, 0.3] },
		slab = function(top, x, z, w, d) { // a level's slab: 10 thick, its top at top
			return { position: [x, top - 5, z], dimensions: [w, 10, d] };
		},
		// a flight of 10 steps rising 160 from floor - x along a wall, z its center. it climbs
		// toward north (-z) - or, with south, toward south (+z) - its top step meeting the
		// stairwell's edge (z -90)
		flight = function(floor, x, z, south) {
			return {
				steps: 10,
				height: 16,
				depth: 20,
				position: [x, floor + 80, z],
				rotation: [0, south ? P : 0, 0]
			};
		},
		// a book (see zero.core.Book): on shelf (0: the squat's bookshelf's top one under its bare top board), its title, author, archive.org id (its scan), cover color
		book = (shelf, name, author, code, cover) => ({ thing: "Book", kind: "book", shelf: shelf + 1, name, author, code, cover }),
		bulb = function(ceiling, x, z, extra) { // a bare bulb, just under ceiling
			return CT.merge(extra, {
				invariance: 2,
				intensity: 0.3,
				position: [x, ceiling - 4, z],
				rotation: [P, 0, 0]
			});
		},
		swatch = function(floor, east, z, circuit, off) { // a light switch on the east or west wall
			return { // (off: it starts off - the switch's own opt, not the panel's)
				position: [east ? 300 : -300, floor + 80, z],
				rotation: [0, east ? -P2 : P2, 0],
				switch: [{ circuit: circuit, off: !!off }]
			};
		},
		// a piece of the top level's brick wall (z=150): centered on x, w wide, from bottom up h
		brick = function(x, w, bottom, h) {
			return {
				texture: "/maps/one/brick.jpg",
				repeat: [w / 100, h / 100], // (100 units a tile, as below)
				material: { color: 0xd8d0c8 },
				position: [x, bottom + h / 2, 150],
				dimensions: [w, h, 20]
			};
		},
		shelf = function(floor, east, z, style, extra) { // a utility shelf (130 tall) on a side wall
			return CT.merge(extra, {
				variety: "utilityshelf",
				style: style,
				scuff: "worn",
				position: [east ? 279 : -279, floor + 65, z],
				rotation: [0, east ? -P2 : P2, 0]
			});
		};
	return {
		texture: "/maps/one/cement.jpg", // (poured concrete walls and ceiling - see shell.floor)
		scuff: MOLD, // (walls, ceiling, floor - and the slabs, the brick walls, the stairs: see MOLD)
		shadows: true,
		shell: {
			dimensions: [600, 480, 800],
			floor: { // bare cement, a little darker than the walls
				texture: "/maps/one/cement.jpg",
				repeat: [4.8, 6.4], // (~125 units a tile)
				material: { color: 0xb8b5ae }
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
					parts: [
						swatch(BOT, false, 120, "bulb0", true), // bottom: west wall (starts off)
						{ // middle-south: on the south wall (facing north) - the only light on to start with (the
							// building world's door from the apartment is in here)
							position: [-150, MID + 80, 400],
							rotation: [0, P, 0],
							switch: [{ circuit: "bulb1" }]
						},
						{ // top-south (the squat): on the south wall, just east of the door in from the apartment
							// - on to start (somebody lives here)
							position: [200, TOP + 80, 400],
							rotation: [0, P, 0],
							switch: [{ circuit: "bulb4" }]
						},
						swatch(MID, true, -60, "bulb2", true), // middle-north: east wall, by the top of the flight up from the bottom (starts off)
						swatch(TOP, false, -60, "bulb3", true) // top: west wall, by the top of the flight up from the middle (starts off)
					]
				},
				bulb: {
					circuit: "building",
					parts: [
						bulb(MID - 10, 0, 100), // bottom (its ceiling: the middle slab's underside)
						bulb(TOP - 10, -60, 305), // middle-south (centered in it, z 210 to 400)
						bulb(TOP - 10, 0, 0, { flickRate: 3, invariance: 3, intensity: 0.25 }), // middle-north (mid-room) - dim, flickery
						bulb(240, 0, -20), // top-north (in front of the hoist)
						bulb(240, -40, 280, { intensity: 0.25 }) // top-south (the squat)
					]
				},
				sump: { // bottom: the sump pit and its pump, in the southeast - its
					// discharge pipe back (east) to the wall, up, and into it
					circuit: "building",
					parts: [{
						riser: 110, // (into the wall at y -130 - under the middle slab, at -90)
						position: [260, BOT, 220], // (its base - floor level: 40 from its center to the wall)
						rotation: [0, -P2, 0]
					}]
				},
				dehumidifier: { // bottom: an old dehumidifier, against the west wall, just south of the shelves
					// (they end at z -160), facing into the room (east) - on, its bucket nearly full - and on the
					// fritz (fix it with a screwdriver - a sharp one: see the middle level's shelf, and its grinder)
					circuit: "building",
					parts: [{
						shorted: true,
						level: 0.8, // (full in ~50 seconds - then it quits, blinking, till it's emptied)
						position: [-287, BOT, -128], // (its base - floor level: its back (24 deep) an inch off the wall)
						rotation: [0, P2, 0]
					}]
				},
				grinder: { // middle-north: a bench grinder on the workbench (its north end), facing the room
					// (west) - switch it on, put a metal tool to a wheel: sparks
					circuit: "building",
					parts: [{
						position: [268, MID + 74, 28], // (its base - on the bench's top)
						rotation: [0, -P2, 0]
					}]
				},
				hoist: { // top-north: the main elevator's machine (the apartment's - three floors), its car's
					// side (out front) facing the brick wall. well kept: no leak (see Leaker)
					circuit: "building",
					parts: [{
						floors: 3,
						leaky: false,
						position: [60, TOP + 5, -160] // (its bedplate: 10 tall)
					}]
				},
				fridge: {
					circuit: "building",
					parts: [{ // top-south: a minifridge in the southeast corner, facing west - stocked about
						// as you'd expect
						variety: "miniworn", // (see templates.one.appliance)
						contents: [{ name: "soda" }, { name: "soda" }, { name: "burger" }],
						position: [277, TOP + 37, 372], // (74 tall, 44 deep)
						rotation: [0, -P2, 0]
					}]
				},
				toaster: {
					circuit: "building",
					parts: [{ // ... a toaster oven on top of it (see zero.core.Appliance.Toaster) - a slice
						// of leftover pizza in it
						variety: "greasy",
						contents: [{ name: "pizza" }],
						position: [272, TOP + 74 + 11, 372], // (22 tall, on the fridge's top)
						rotation: [0, -P2, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			carpentry: {
				parts: [
					shelf(BOT, false, -300, "steel", { scuff: MOLD }), // bottom: along the west wall (moldy too)
					shelf(BOT, false, -205, "steel", { scuff: MOLD }),
					{ // middle-north: a workbench (72 tall: center = floor + 36 - its top's at floor + 74), on the
						// east wall (z 0 to 120: south of the stairwell, and the light switch)
						variety: "table",
						style: "wood",
						wear: "dingy",
						scuff: "scuffed",
						width: 120,
						depth: 50,
						legs: { length: 72, width: 5 },
						position: [274, MID + 36, 60],
						rotation: [0, -P2, 0]
					},
					shelf(MID, true, 305, "wood", { wear: "dingy" }), // middle-south: east wall
					shelf(MID, false, -25, "black", { // middle-north: west wall, just past the flight up (z -70 to 20) -
						// a screwdriver on its middle shelf - a dull one (it just slips: sharpen it on the grinder,
						// across the room - see zero.core.Item.isDull()), for the dehumidifier's short, below
						items: [{
							thing: "Tool", kind: "tool", name: "screwdriver",
							dull: true,
							position: [8, 7.7, 0] // (the middle board's top: 6)
						}]
					}),
					shelf(TOP, false, 60, "steel"), // top-north: west wall
					{ // top-south: a card table against the east wall (north of the minifridge)...
						variety: "table",
						style: "black",
						wear: "dingy",
						scuff: "scuffed",
						width: 60,
						depth: 45,
						legs: { length: 72, width: 2 },
						position: [276, TOP + 36, 295],
						rotation: [0, -P2, 0]
					}, { // ... and a chair at it, facing it (east)
						variety: "chair",
						style: "wood",
						wear: "dingy",
						scuff: "worn",
						position: [232, TOP + 35, 295],
						rotation: [0, P2, 0]
					}, { // ... a bookshelf against the brick wall (its south side - west of the hole), facing into the room: the
						// squatter's reading (archive.org scans - see zero.core.Book). top shelf: fungi, mushrooms, and what
						// you can get out of them; the middle: geometry, the occult, madness; the bottom: hell, and how to
						// get there
						variety: "bookshelf",
						style: "wood",
						wear: "dingy",
						scuff: "worn",
						levels: 4, // (the top board's bare: the books' shelves are the three under it)
						position: [20, TOP + zero.core.Shelf.height({ variety: "bookshelf", levels: 4 }) / 2, 161],
						items: [
							book(0, "Toadstools Mushrooms Fungi", "McIlvaine", "toadstoolsmushro00mcil", "brown"),
							book(0, "Edible or Poisonous", "Cooke", "ediblepoisonousm00cook", "green"),
							book(0, "Moulds Mildews Mushrooms", "Underwood", "mouldsmildewsmus00unde", "gray"),
							book(0, "Seven Sisters of Sleep", "Cooke", "b24864456", "blue"),
							book(0, "The Hasheesh Eater", "Ludlow", "66640730R.nlm.nih.gov", "orange"),
							book(0, "Peyote: An Insidious Evil", "Welsh", "peyoteinsidious00welsrich", "yellow"),
							book(0, "Ergot of Grains", "Atanasoff", "cu31924085660193", "pink"),
							book(1, "Euclid in Colour", "Byrne", "firstsixbooksofe00byrn", "red"),
							book(1, "Flatland", "A. Square", "flatlandromanceo00abbouoft", "white"),
							book(1, "The Fourth Dimension", "Hinton", "fourthdimensio00hint", "blue"),
							book(1, "Occult Philosophy", "Agrippa", "cu31924028928236", "black"),
							book(1, "Transcendental Magic", "Levi", "transcendentalma00leviuoft", "red"),
							book(1, "Anatomy of Melancholy", "Burton", "anatomyofmelanch00burt", "gray"),
							book(1, "Madness of Crowds", "Mackay", "memoirsofextraor01mack", "green"),
							book(1, "The King in Yellow", "Chambers", "kinginyellow00chamrich", "yellow"),
							book(2, "Dante's Inferno", "Dante", "dantesinferno00dantuoft", "red"),
							book(2, "Hell Opened to Christians", "Pinamonti", "HellOpenedToChristians", "black"),
							book(2, "Dictionnaire Infernal", "de Plancy", "dictionnaireinfe00coll_1", "brown"),
							book(2, "The Goetia", "Crowley", "ac_goetia", "black"),
							book(2, "Political History of the Devil", "Defoe", "politicalhistory1726defo", "orange"),
							book(2, "History of the Devil", "Carus", "historyofdevilid00caru", "red")
						]
					}, { // ... a cot along the south wall, west of the door (head to the west)
						variety: "cot",
						style: "fabric",
						wear: "dingy",
						scuff: { kind: "moldy", amount: 0.6 }, // (a stained old mattress - mold creeping over it)
						position: [-150, TOP + 15, 362],
						rotation: [0, P2, 0]
					}
				]
			},
			watermain: { // bottom: the building's water main, up out of the floor against the north wall
				// (the street's side) and on up into the slab - shut it (its red handwheel) and the whole
				// building's water's off (every zone): the drips stop, but so do the faucets, the toilets...
				// (see zero.core.Appliance.WaterMain)
				parts: [{
					position: [40, BOT, -392] // (its base - floor level: its pipe 8 off the wall)
				}]
			},
			toilet: {
				parts: [{ // top-south: a toilet in the northwest corner (against the west wall, facing
					// east) - no walls, no door
					variety: "grimy",
					clog: "clogged", // (of course it is - plunge it: see zero.core.Appliance.Leaker.drainage())
					position: [-262.5, TOP, 200], // base (floor level), not center
					rotation: [0, P2, 0]
				}]
			},
			drip: { // bottom: leaks - the plumbing overhead, seeping through the middle slab, from its
				// underside (y -90: see zero.core.Appliance.Drip) - each into a puddle on the floor (mop them -
				// they come back). shut the water main (below) and they stop
				parts: [{ // by the dehumidifier (a little irony)
					position: [-215, BOT + 150, -60]
				}, { // out in the middle (clear of the bulb)
					position: [70, BOT + 150, 170],
					drip: { rate: 2600, size: 0.02 }
				}, { // toward the foot of the flight up
					position: [120, BOT + 150, -200],
					drip: { rate: 5000, size: 0.025 },
					stain: 14
				}]
			}
		},
		particles: [{ // bottom: mold spores, drifting - all over (see zero.base.particles.spores)...
			preset: "spores",
			position: [0, BOT + 70, 0],
			posVariance: [280, 65, 380]
		}, { // ... and a musty haze, low over the floor
			preset: "must",
			position: [0, BOT + 25, 0],
			posVariance: [250, 12, 350]
		}],
		floor: {
			stepper: "rug",
			parts: [{ // top-south: an old rug, by the cot - a cheap, dirty shag, gone moldy
				texture: "/maps/one/rug4.jpg",
				repeat: [1.8, 1.2],
				scuff: { kind: "moldy", amount: 0.75 },
				material: {
					color: 0xb8ae98, // (dulled - grimier than the studio's)
					side: THREE.DoubleSide
				},
				planeGeometry: true,
				position: [-140, TOP + 0.5, 290],
				scale: [1.8, 1.2, 1]
			}]
		},
		clutter: { // (presets - see zero.base.clutter: piles land on whatever's solid under them)
			parts: [{ // cardboard boxes, against the south wall
				variety: "boxes",
				position: [60, BOT + 80, 340] // (dropped from a little over the floor)
			}, { // ... and a smaller pile in the northwest corner
				variety: "boxes",
				position: [-230, BOT + 80, -340],
				size: 30
			}, { // middle level: rubble, knocked out of the hole in the north wall (to the basement - see
				// the building world: x -120), heaped in front of it
				variety: "rubble",
				position: [-120, MID + 30, -355]
			}, { // top-north: bricks - knocked out of the brick wall - heaped in front of the hole (x 220 to 300)
				variety: "bricks",
				position: [260, TOP + 30, 110]
			}]
		},
		curtain: { // top-south (the squat): a curtain hung over the hole in the brick wall (like the
			// apartment's - see zero.core.Curtain: its position is the rod's), just over its top (y 170),
			// on its face (z 160) - hanging to just off the floor
			parts: [{
				texture: "/maps/one/yellowcloth.jpg", // (the apartment's look - else it'd get the room's cement)
				width: 82,
				height: 88,
				position: [259, TOP + 92, 163]
			}]
		},
		obstacle: {
			texture: "/maps/one/cement.jpg",
			parts: [
				// middle slab (top y=-80) - its stairwell: northeast (x 200 to 300, z -400 to -90:
				// the bottom -> middle flight)
				slab(MID, 0, 155, 600, 490),
				slab(MID, -50, -245, 500, 310),
				// top slab (top y=80) - its stairwell: northwest (x -300 to -200: middle -> top)
				slab(TOP, 0, 155, 600, 490),
				slab(TOP, 50, -245, 500, 310),
				{ // the brick wall: the middle level's full width, from its slab up to the top
					// slab's underside (y -80 to 70), along z=200
					texture: "/maps/one/brick.jpg",
					repeat: [6, 1.5], // (100 units a tile: 12 courses, ~7cm each)
					material: { color: 0xd8d0c8 }, // (dulled a little - it's a dim, dusty place)
					position: [0, -5, 200],
					dimensions: [600, 150, 20]
				},
				// ... and the top level's: its full width, from its slab up to the ceiling (y 80 to 240),
				// along z=150 - but for a hole knocked through it, down at the floor against the east wall
				// (x 220 to 300, 90 up: big enough to crawl through), in two pieces: west of it, and over it
				brick(-40, 520, TOP, 160), // (x -300 to 220)
				brick(260, 80, TOP + 90, 70) // (over the hole: y 170 to 240)
			]
		},
		stairs: {
			texture: "/maps/one/cement.jpg",
			parts: [
				flight(BOT, 250, -190, true), // bottom -> middle: east, climbing south, z -290 to -90
				flight(MID, -250, -190, true) // middle -> top: west, climbing south
			]
		}
	};
})();
