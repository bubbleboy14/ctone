// airroom - the building's air handler: a poured-concrete room, 360 wide (x), 320 deep (z), 240 tall (floor y=-120,
// ceiling 120), off the backhalls' middle level (see the building world: its door's on this room's east wall, south
// side - between the machine room's door, upstairs, and the trash room's, down below). (north is -z, east +x)
// - the air handler, against the west wall, facing the door (see zero.core.Appliance.AirHandler): its supply duct
//   up into the ceiling, its return into the wall. it feeds every vent in the building (see zero.core.Appliance.Vent -
//   the studio's, the suite's, the apartment's hallways): its filter's well used (they blow weakly) - and clogging.
//   open its access door, and swap in a fresh one (a filter, off the shelf: thrust it in - see Item.refilter()). it's
//   on the air circuit (under subscape - the backhalls')
// - a steel shelf on the south wall: a stack of fresh filters on its middle shelf
// - a caged bulb, mid-room, on a switch by the door
// - dust, hanging in the air
environments.one.airroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -120, CEIL = 120,
		filter = y => ({ thing: "Tool", kind: "tool", name: "filter", position: [-15, y, 0] }); // (stacked: see below)
	return {
		texture: "/maps/one/cement.jpg",
		scuff: "worn",
		shadows: true,
		shell: {
			dimensions: [360, 240, 320],
			floor: { // bare cement, swept - more or less
				texture: "/maps/one/cement.jpg",
				repeat: [2.9, 2.6], // (~125 units a tile)
				material: { color: 0xa4a198 },
				scuff: "scuffed"
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {
						subscape: {
							air: {}
						}
					}
				}
			},
			appliances: {
				panel: {
					parts: [{ // the light's switch: east wall, just north of the door (z 100)
						circuit: "air",
						position: [180, FL + 100, 50],
						rotation: [0, -P2, 0],
						switch: [{ circuit: "bulb0" }]
					}]
				},
				airhandler: {
					circuit: "air",
					parts: [{ // against the west wall (its back 40 behind its center, the return duct 12 more), facing east
						position: [-128, FL, -20],
						rotation: [0, P2, 0],
						ceiling: CEIL - FL // (its supply duct, up into the ceiling)
					}]
				},
				bulb: {
					parts: [{ // a caged bulb, hanging on a conduit, mid-room (see the switch by the door)
						circuit: "air",
						lamp: "cage", // (see zero.core.Appliance.Bulb.lamps)
						drop: 30, // (its conduit - up to the ceiling)
						invariance: 3,
						intensity: 0.5,
						position: [20, CEIL - 30, 0],
						rotation: [P, 0, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			carpentry: {
				parts: [{ // a steel shelf on the south wall (130 tall: center = floor + 65) - fresh filters, stacked on
					// its middle shelf (the board's top: 6, ~75 up - each 2.4 thick: take one - peruse, see zero.core.Tool)
					variety: "utilityshelf",
					style: "steel",
					scuff: "scuffed",
					items: [filter(7.2), filter(9.6), filter(12)],
					position: [-60, FL + 65, 139],
					rotation: [0, P, 0]
				}]
			}
		},
		particles: [{ // dust motes, drifting (pale motes, catching the light - see zero.base.particles.spores)
			preset: "spores",
			position: [0, FL + 80, 0],
			posVariance: [160, 60, 140]
		}]
	};
})();
