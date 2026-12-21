// sewageroom - where the building's wastewater goes: a poured-concrete room, 360 wide (x), 300 deep (z), 220 tall
// (floor y=-110, ceiling 110), off the backhalls' bottom level (see the building world: its door's on this room's
// east wall, south side - north of the trash room's). (north is -z, east +x)
// - the sewage ejector, against the north wall (see zero.core.Appliance.Ejector): every drain in the building comes
//   down into its basin, and its pump pushes it back up and out. no power and it fills - its alarm flashes and
//   chimes - and then the whole building's backed up (toilets overflow, sinks won't drain - see
//   Appliance.Leaker.drainage()). it's on the sewage circuit (under subscape - the backhalls')
// - the grease trap, against the west wall (see zero.core.Appliance.GreaseTrap): full, the kitchen sinks drain slowly.
//   open it, and scoop it out (a mop)
// - a floor drain, mid-room (see zero.core.Appliance.FloorDrain): backed up, it bubbles up
// - a caged bulb, mid-room, on a switch by the door (off, to start) - and a steel shelf on the south wall: a plunger
//   (for the building's clogs - see Item.plunge()) and a mop
// - a damp haze, low over the floor
environments.one.sewageroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -110, CEIL = 110;
	return {
		texture: "/maps/one/cement.jpg",
		scuff: "moldy", // (damp)
		shadows: true,
		shell: {
			dimensions: [360, 220, 300],
			floor: { // bare cement - dark, and stained
				texture: "/maps/one/cement.jpg",
				repeat: [2.9, 2.4], // (~125 units a tile)
				material: { color: 0x8a877c },
				scuff: "dirty"
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {
						subscape: {
							sewage: {}
						}
					}
				}
			},
			appliances: {
				panel: {
					parts: [{ // the light's switch: east wall, just north of the door (z 60)
						circuit: "sewage",
						position: [180, FL + 100, 10],
						rotation: [0, -P2, 0],
						switch: [{ circuit: "bulb0", off: true }]
					}]
				},
				ejector: {
					circuit: "sewage",
					parts: [{ // against the north wall (its riser ~40 behind its center), a bit east of the middle
						position: [30, FL, -105],
						ceiling: CEIL - FL // (its pipes, up into the ceiling)
					}]
				},
				bulb: {
					parts: [{ // a caged bulb, hanging on a conduit, mid-room (see the switch by the door)
						circuit: "sewage",
						lamp: "cage", // (see zero.core.Appliance.Bulb.lamps)
						drop: 30, // (its conduit - up to the ceiling)
						invariance: 3,
						intensity: 0.4,
						position: [0, CEIL - 30, 0],
						rotation: [P, 0, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			greasetrap: {
				parts: [{ // against the west wall, facing east (its back ~18 behind its center, its pipes into the wall)
					position: [-154, FL, -30],
					rotation: [0, P2, 0]
				}]
			},
			floordrain: {
				parts: [{ // mid-room, south of the bulb
					position: [-20, FL + 0.1, 50]
				}]
			},
			carpentry: {
				parts: [{ // a steel shelf on the south wall (130 tall: center = floor + 65) - a plunger and a mop,
					// leaning on it
					variety: "utilityshelf",
					style: "steel",
					scuff: "scuffed",
					items: [{ thing: "Tool", kind: "tool", name: "plunger" }, // (both leaning - no positions: see Shelf.lean())
						{ thing: "Tool", kind: "tool", name: "mop" }],
					position: [60, FL + 65, 130],
					rotation: [0, P, 0]
				}]
			}
		},
		particles: [{ // a damp haze, low over the floor (see zero.base.particles.must)
			preset: "must",
			position: [0, FL + 25, 0],
			posVariance: [160, 12, 130]
		}]
	};
})();
