// elevatorroom - the backhalls elevator's machine room (under the basement - but there's no way
// between them): a poured-concrete room, 400 x 400, two stories (340 tall: floor y=-170, ceiling
// 170), split by a steel grate (its top at y 0) - you can see the machine through it from above,
// but not get at it. a door to each story - the building world's doors from the backhalls' top and
// middle levels (on their west wall) - on this room's east wall (z 120). (north is -z, east +x)
// - down below: the traction machine (see zero.core.Appliance.Hoist), its ropes up through the
//   grate and the ceiling, into the shaft. it's on the backelevator circuit (under subscape - the
//   backhalls' elevator's too) - and it's on the fritz (shorting: see zero.core.Appliance.short()):
//   switched on, it sparks, and neither it nor the elevator works, till it's fixed (a screwdriver).
//   (the elevator shares its trouble - see the backhalls: stateKey.) a caged bulb, hung under the
//   grate (its switch by the door - off to start), and a steel shelf: a mop and a wrench (its
//   gearbox leaks oil), and a screwdriver
// - up top: the backelevator lever (off to start; sticky: it stays as it's left, zone to zone - see
//   zero.core.Panel.Flipper), in a chainlink cage in the far (northwest) corner - its gate chained
//   and padlocked (see zero.core.Chain): the key's on a shelf by the door. and a dim caged bulb
environments.one.elevatorroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -170, CEIL = 170, GRATE = 0;
	return {
		texture: "/maps/one/cement.jpg",
		scuff: "worn",
		shadows: true,
		shell: {
			dimensions: [400, 340, 400],
			floor: { // bare cement - darker (and oilier) than the basement's
				texture: "/maps/one/cement.jpg",
				repeat: [3.2, 3.2], // (~125 units a tile)
				material: { color: 0x9c998f },
				scuff: "scuffed"
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {
						subscape: {
							backelevator: {}
						}
					}
				}
			},
			appliances: {
				panel: {
					circuit: "subscape",
					parts: [{ // down below: the light's switch, the east wall, just south of the door
						position: [200, FL + 90, 175],
						rotation: [0, -P2, 0],
						switch: [{ circuit: "bulb0", off: true }] // (starts off)
					}, { // up top: the backelevator lever (a big knife switch - like the basement's), in
						// the far (northwest) corner - deep in its cage (see the walls, and the gate): out of
						// reach through the fence (reach: see zero.core.Person.touch())
						position: [-185, GRATE + 90, -200],
						reach: 45,
						lever: [{ circuit: "backelevator", off: true, sticky: true }]
					}]
				},
				hoist: {
					circuit: "backelevator",
					parts: [{
						shorted: true, // (on the fritz - fix it with a screwdriver)
						stateKey: "backelevator", // (its trouble - shared with the backhalls' elevator)
						puddle: { halfSphere: 30, scale: [1.6, 0.05, 1.6] }, // (it's been weeping a while)
						position: [-20, FL + 5, -60] // (its bedplate: 10 tall)
					}]
				},
				bulb: {
					circuit: "subscape",
					parts: [{ // down below: over the machine, hung from the grate (see its switch)
						lamp: "cage",
						drop: 20,
						invariance: 3,
						intensity: 0.45,
						position: [-20, GRATE - 24, 20],
						rotation: [P, 0, 0]
					}, { // up top - dim, a little flickery
						lamp: "cage",
						drop: 30,
						flickRate: 3,
						invariance: 3,
						intensity: 0.25,
						position: [40, CEIL - 30, 60],
						rotation: [P, 0, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			gate: {
				parts: [{ // up top: the lever cage's gate (its south side, the east end - latched at the
					// cage's corner), chained and padlocked (see zero.core.Chain - its key's on the shelf)
					variety: "chain",
					width: 70,
					height: CEIL - GRATE, // (up to the ceiling)
					position: [-125, GRATE + CEIL / 2, -110],
					block: { variety: "chain", fits: "padlock key" }
				}]
			},
			carpentry: {
				parts: [{ // up top: a steel shelf on the south wall - the padlock key on its middle shelf
					variety: "utilityshelf",
					style: "steel",
					scuff: "worn",
					items: [{
						thing: "Tool", kind: "tool", name: "padlock key",
						position: [10, 6.6, 0] // (the middle board's top: 6)
					}],
					position: [40, GRATE + 65, 179],
					rotation: [0, P, 0]
				}, { // down below: a steel shelf on the south wall (130 tall: center = floor + 65):
					// a mop leaning on it, a wrench (for the machine's oil leak) and a screwdriver (for
					// its short) on its middle shelf
					variety: "utilityshelf",
					style: "steel",
					scuff: "scuffed",
					items: [{ thing: "Tool", kind: "tool", name: "mop" }, {
						thing: "Tool", kind: "tool", name: "wrench",
						position: [-10, 7, 0] // (the middle board's top: 6)
					}, {
						thing: "Tool", kind: "tool", name: "screwdriver",
						position: [8, 7.7, 0]
					}],
					position: [-60, FL + 65, 179],
					rotation: [0, P, 0]
				}]
			}
		},
		clutter: { // (presets - see zero.base.clutter)
			parts: [{ // down below: old crates, in the southwest corner
				variety: "crates",
				position: [-150, FL + 60, 150],
				size: 30
			}]
		},
		wall: { // up top: the lever's cage - chainlink, floor (the grate) to ceiling, round the
			// northwest corner (x -200 to -90, z -200 to -110): its east side, and its south side's
			// west end (the gate's the rest - see fixtures)
			material: {
				transparent: true,
				side: THREE.DoubleSide
			},
			parts: [{
				texture: "/maps/one/chainlink6.png",
				planeGeometry: true,
				noshad: true,
				scale: [0.9, 1.7, 1],
				rotation: [0, P2, 0],
				position: [-90, GRATE + CEIL / 2, -155]
			}, {
				texture: "/maps/one/chainlink6.png",
				planeGeometry: true,
				noshad: true,
				scale: [0.4, 1.7, 1],
				position: [-180, GRATE + CEIL / 2, -110]
			}]
		},
		obstacle: {
			parts: [{ // the grate: steel bar grating, wall to wall (see-through - and no shadows)
				texture: "/maps/one/grate.png", // (a 25-unit tile: bars every ~6)
				repeat: [16, 16],
				material: { transparent: true, alphaTest: 0.5, side: THREE.DoubleSide },
				noshad: true,
				stepper: "hard",
				position: [0, GRATE - 2, 0],
				dimensions: [400, 4, 400]
			}]
		}
	};
})();
