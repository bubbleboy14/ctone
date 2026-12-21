// gymjail - a fancy gym over a jail: a poured-concrete room, 440 wide (x), 400 deep (z), two stories (340 tall: floor
// y=-170, ceiling 170), split by a steel grate (its top at y 0 - like the elevator room's: see-through). a door to each
// story - the building world's doors from the backhalls' middle and bottom levels (their east wall, north part) - on
// this room's west wall (z 120) - and the secret elevator's middle and bottom landings' doors on its east wall (z 40:
// see one.secretelevator). (north is -z, east +x)
// - up top, on the grate: the gym - wood paneling, a mirror wall (north), rubber mats, weights on the west side (a
//   dumbbell rack, a bench press - northwest), cardio (two treadmills along the north wall, a stationary bike on the
//   east), a heavy bag toward the south wall - the middle left open - brass pendant lights, plants (see zero.core.Appliance.Gym: have a go at any of them). it's on the gym
//   circuit (under subscape)
// - down below: the jail - two cells along the north wall, side by side, wall to wall (barred: sliding bar doors - see
//   templates.one.appliance's bars gate), each a cot along its outer wall and a steel toilet against its back wall by
//   the divider (the east one's clogged - a plunger's in the sewage room), a guard's desk in the southeast corner,
//   facing them (a banker's lamp on it), caged bulbs hung under the grate. the inmates get a fine view of the gym. it's
//   on the jail circuit (under subscape)
environments.one.gymjail = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -170, CEIL = 170, GRATE = 0,
		BARS = GRATE - 4, // (the bars run up to the grate's underside)
		CELLZ = -50, // (the cells' front - they run back to the north wall, z -200: two of them, x -220 to 0 and 0 to 220)
		// a carpentry piece standing on the floor (y) - its center's y + half its height - facing rot (0: +z)
		piece = function(variety, x, y, z, rot, extra) {
			const p = CT.merge(extra, { variety: variety });
			p.position = [x, y + zero.core.Shelf.height(p) / 2, z];
			p.rotation = [0, rot || 0, 0];
			return p;
		},
		// a stretch of bars (see the wall: x0 to x1 along z - or, along x, z0 to z1 at x)
		barsX = (x0, x1, z) => ({
			texture: "/maps/one/bars.png",
			planeGeometry: true,
			noshad: true,
			scale: [(x1 - x0) / 100, (BARS - FL) / 100, 1],
			position: [(x0 + x1) / 2, (FL + BARS) / 2, z]
		}),
		barsZ = (x, z0, z1) => ({
			texture: "/maps/one/bars.png",
			planeGeometry: true,
			noshad: true,
			scale: [(z1 - z0) / 100, (BARS - FL) / 100, 1],
			rotation: [0, P2, 0],
			position: [x, (FL + BARS) / 2, (z0 + z1) / 2]
		}),
		cell = x => ({ // a cell's door (a sliding bar gate - 60 wide), at its front's x
			variety: "bars",
			width: 60,
			height: BARS - FL - 4,
			position: [x, FL + (BARS - FL - 4) / 2, CELLZ]
		}),
		panel = (x, y, z, d) => ({ // wood paneling (a thin slab, against a wall), y to y + 100
			texture: "/maps/one/hardwood.jpg",
			position: [x, y + 50, z],
			dimensions: d
		});
	return {
		texture: "/maps/one/cement.jpg",
		scuff: "worn",
		shadows: true,
		shell: {
			dimensions: [440, 340, 400],
			floor: { // the jail's: bare cement, scuffed
				texture: "/maps/one/cement.jpg",
				repeat: [3.5, 3.2], // (~125 units a tile)
				material: { color: 0x9a978e },
				scuff: "scuffed"
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {
						subscape: {
							gym: {},
							jail: {}
						}
					}
				}
			},
			appliances: {
				panel: {
					parts: [{ // up top: the gym's lights' switch - the west wall, just north of its door
						circuit: "gym",
						position: [-220, GRATE + 100, 70],
						rotation: [0, P2, 0],
						switch: [{ circuit: "bulb0" }, { circuit: "bulb1" }] // (both rows)
					}, { // down below: the jail's - the same spot, a story down
						circuit: "jail",
						position: [-220, FL + 100, 70],
						rotation: [0, P2, 0],
						switch: [{ circuit: "bulb2" }, { circuit: "bulb3" }, { circuit: "bulb4" }] // (the cells', the guard's)
					}]
				},
				bulb: {
					parts: [{ // up top: two rows of brass pendants (see zero.core.Appliance.Bulb.lamps), over the gym
						circuit: "gym",
						lamp: "pendant",
						count: 3,
						spacing: 70,
						drop: 50,
						invariance: 4,
						intensity: 0.75,
						position: [-110, CEIL - 50, -60],
						rotation: [P, 0, 0]
					}, { // (the second row: over the treadmills and the bike)
						circuit: "gym",
						lamp: "pendant",
						count: 3,
						spacing: 70,
						drop: 50,
						invariance: 4,
						intensity: 0.75,
						position: [110, CEIL - 50, -60],
						rotation: [P, 0, 0]
					}, { // down below: a caged bulb in each cell, hung from the grate - and one over the guard
						circuit: "jail",
						lamp: "cage",
						drop: 20,
						invariance: 3,
						intensity: 0.4,
						flickRate: 2,
						position: [-110, GRATE - 24, -125],
						rotation: [P, 0, 0]
					}, {
						circuit: "jail",
						lamp: "cage",
						drop: 20,
						invariance: 3,
						intensity: 0.4,
						position: [110, GRATE - 24, -125],
						rotation: [P, 0, 0]
					}, {
						circuit: "jail",
						lamp: "cage",
						drop: 20,
						invariance: 3,
						intensity: 0.45,
						position: [150, GRATE - 24, 120],
						rotation: [P, 0, 0]
					}, { // the guard's banker's lamp, on the desk (its own pull chain - starting on)
						circuit: "jail",
						lamp: "desk",
						ownCircuit: false,
						flickRate: 0,
						intensity: 0.5,
						distance: 300,
						shadows: false,
						color: 0xffe8b0,
						position: [190, FL + 73, 125],
						rotation: [0, P, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			sign: { // (see zero.core.Sign)
				parts: [{ // up top: the gym's rules - a plate on the west wall, over the bench
					style: "plate",
					width: 44,
					height: 56,
					text: {
						header: { text: "GYM RULES", bg: "#1d3557" },
						lines: ["Re-rack your weights", "Wipe down the equipment", "No grunting after 10pm", "",
							{ text: "Do not feed the inmates", bold: true, color: "#a81c16" }]
					},
					position: [-220, GRATE + 140, -100],
					rotation: [0, P2, 0]
				}, { // down below: a notice on the south wall, by the guard's desk (under the grate)
					width: 36,
					height: 40,
					askew: -0.03,
					text: {
						header: { text: "NOTICE", size: 0.13 },
						lines: [{ text: "Inmates will not heckle the gym", size: 0.085, bold: true }, "",
							{ text: "Do not tap on the grate", size: 0.07 }]
					},
					position: [40, FL + 115, 200],
					rotation: [0, P, 0]
				}]
			},
			gym: { // up top (see zero.core.Appliance.Gym) - everything back against the walls, the middle left open (x ~-85 to
				// 110, z ~-15 to 140): weights in the northwest, cardio along the north and east walls, the bag on the south side
				parts: [{ // rubber mats: under the dumbbell rack, the bench
					variety: "mat", width: 200, depth: 60,
					position: [-100, GRATE, -168]
				}, {
					variety: "mat", width: 130, depth: 180,
					position: [-150, GRATE, -30]
				}, { // the dumbbell rack, against the mirror wall (x -180 to -20)
					variety: "dumbbells",
					position: [-100, GRATE + 1.5, -178]
				}, { // the bench press, along the west wall (turned: its rack at the wall, the barbell along z - its plates
					// from z -110 to 50, north of the door)
					variety: "bench",
					position: [-150, GRATE + 1.5, -30],
					rotation: [0, P2, 0]
				}, { // two treadmills against the north wall, east of the rack, facing the mirror (their consoles at the wall)
					variety: "treadmill",
					position: [60, GRATE, -105]
				}, {
					variety: "treadmill",
					position: [170, GRATE, -105]
				}, { // the bike, against the east wall, facing it
					variety: "bike",
					position: [160, GRATE, 130], // (just north of the ficus, in the corner)
					rotation: [0, -P2, 0]
				}, { // the heavy bag, toward the south wall (hung from the ceiling)
					variety: "bag",
					drop: 40,
					position: [-10, CEIL, 155]
				}]
			},
			mirror: {
				parts: [{ // up top: the mirror wall (north), over the paneling
					width: 280,
					height: 90,
					textureWidth: 1024,
					textureHeight: 512,
					frame: { style: "ornate", border: 4 },
					position: [-50, GRATE + 105, -197]
				}]
			},
			planter: {
				parts: [{ // up top: a ficus in the southeast corner, a houseplant in the southwest
					plant: "ficus", potRadius: 14, potHeight: 24, plantScale: 2.6,
					position: [195, GRATE, 175]
				}, {
					plant: "houseplant", pot: "ceramic", potRadius: 12, potHeight: 20, plantScale: 1.8,
					position: [-195, GRATE, 180]
				}]
			},
			gate: { // down below: the cells' doors (see cell())
				parts: [cell(-110), cell(110)]
			},
			toilet: {
				parts: [{ // down below: a steel toilet in each cell, back against the north wall (its tank's back ~32.5
					// behind its base), by the divider
					variety: "steel",
					position: [-45, FL, -167]
				}, {
					variety: "steel",
					clog: "clogged", // (plunge it: see zero.core.Appliance.Leaker.drainage())
					position: [45, FL, -167]
				}]
			},
			carpentry: {
				parts: [ // down below: a cot in each cell, along its back wall - and the guard's desk and chair, by the door
					// (the cots: along the cells' outer walls - long along z)
					piece("cot", -188, FL, -125, 0, { depth: 140, style: "steel", scuff: "dirty" }),
					piece("cot", 188, FL, -125, 0, { depth: 140, style: "steel", scuff: "dirty" }),
					// (the guard's desk: the southeast corner - the chair at its front, the guard facing the cells)
					piece("desk", 160, FL, 130, 0, { width: 100, depth: 50, style: "steel", legs: { length: 70, width: 4 } }),
					piece("chair", 160, FL, 172, P, { style: "steel" })
				]
			}
		},
		wall: { // down below: the cells' bars - their fronts (z -50: round the doors) and the divider
			material: {
				transparent: true,
				alphaTest: 0.5,
				side: THREE.DoubleSide
			},
			parts: [
				barsX(-220, -140, CELLZ), barsX(-80, 80, CELLZ), barsX(140, 220, CELLZ),
				barsZ(0, -200, CELLZ)
			]
		},
		obstacle: {
			parts: [{ // the grate: steel bar grating, wall to wall (see-through - and no shadows)
				texture: "/maps/one/grate.png", // (a 25-unit tile: bars every ~6)
				repeat: [17.6, 16],
				material: { transparent: true, alphaTest: 0.5, side: THREE.DoubleSide },
				noshad: true,
				stepper: "hard",
				position: [0, GRATE - 2, 0],
				dimensions: [440, 4, 400]
			},
				// up top: wood paneling, a meter up (north - under the mirror - east and south walls)
				// (the east wall's: round the door to the secret elevator - z 5 to 75)
				panel(0, GRATE, -199, [440, 100, 2]), panel(219, GRATE, -97.5, [2, 100, 205]),
				panel(219, GRATE, 137.5, [2, 100, 125]), panel(0, GRATE, 199, [440, 100, 2])
			]
		}
	};
})();
