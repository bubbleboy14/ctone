// splitroom - a poured-concrete space (like the basement) split two ways: into three levels, and
// its middle level by a brick wall running east-west (z=200, halfway to the south wall). 600 wide
// (x), 800 deep (z), 480 tall:
// - bottom: the floor (y=-240) - shelves, a workbench, boxes
// - middle: a slab (its top at y=-80) - the brick wall, from the slab to the top level's
//   underside, splits it into a big north part and a small south room (z 210 to 400)
// - top: a slab (its top at y=80), up to the ceiling (y=240)
// two flights of concrete steps (rise 160 each: 10 steps of 16, 200 long), through stairwells
// cut in the slabs, both in the north part: bottom -> middle (east wall) -> top (west wall).
// the small south room has no way in (yet). (north is -z, east +x.) each of the four spaces has
// a bare bulb and a switch - all off to start, except the small south room's
environments.one.splitroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2,
		BOT = -240, MID = -80, TOP = 80, // (each level's floor - the slabs' tops)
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
		scuff: "worn", // (lightly - see zero.core.util.scuff())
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
						bulb(240, 0, 0) // top
					]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			carpentry: {
				parts: [
					shelf(BOT, false, -300, "steel"), // bottom: along the west wall
					shelf(BOT, false, -205, "steel"),
					{ // ... and a workbench (72 tall: center = floor + 36), on the east wall
						variety: "table",
						style: "wood",
						wear: "dingy",
						scuff: "scuffed",
						width: 120,
						depth: 50,
						legs: { length: 72, width: 5 },
						position: [274, BOT + 36, 60],
						rotation: [0, -P2, 0]
					},
					shelf(MID, true, 305, "wood", { wear: "dingy" }), // middle-south: east wall
					shelf(MID, false, -25, "black"), // middle-north: west wall, just past the flight up (z -70 to 20)
					shelf(TOP, false, 100, "steel") // top: west wall
				]
			}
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
				}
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
