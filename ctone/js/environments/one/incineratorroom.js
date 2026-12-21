// incineratorroom - the building's old incinerator: a sooty poured-concrete room, 440 wide (x), 360 deep (z), 300 tall
// (floor y=-150, ceiling 150), south of the gymjail's jail. a door on its west wall (z -40) - the building world's, from
// the backhalls' bottom level (their east wall, south of the jail's) - and one on its east wall (z -140), from the
// secret elevator's bottom landing (its west wall, south part). (north is -z, east +x)
// - the incinerator (see zero.core.Appliance.Incinerator), against the south wall, facing north: "decommissioned"
//   (a notice beside it says so - the trash goes to the compactor now: the old chute's stub hangs over it, capped,
//   its hopper bricked in) - but it's lit. open its door, toss something in (see Item.burns()). its ash pit's nearly
//   full (rake it out, into the can beside it); its damper's open (it draws - and soots up the air handler's filter:
//   see AirHandler)
// - soot on the floor in front of it, the poker and the shovel leaning on it, a steel chair facing it (somebody sits
//   and watches it burn), a heap of trash waiting its turn by the east door
// - caged bulbs, on a switch by the west door (the incinerator circuit, under subscape) - and the fire's glow
environments.one.incineratorroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -150, CEIL = 150, W = 440, D = 360,
		INC = { x: 0, z: 105, height: 140 }, // (the incinerator: its base's center - its back to the south wall)
		// a carpentry piece standing on the floor - its center's FL + half its height - facing rot (0: +z)
		piece = function(variety, x, z, rot, extra) {
			const p = CT.merge(extra, { variety: variety });
			p.position = [x, FL + zero.core.Shelf.height(p) / 2, z];
			p.rotation = [0, rot || 0, 0];
			return p;
		},
		cage = (x, z, intensity) => ({
			circuit: "incinerator",
			lamp: "cage",
			drop: 30,
			invariance: 3,
			intensity: intensity,
			flickRate: 3,
			position: [x, CEIL - 30, z],
			rotation: [P, 0, 0]
		});
	return {
		texture: "/maps/one/cement.jpg",
		scuff: "scuffed",
		shadows: true,
		shell: {
			dimensions: [W, CEIL - FL, D],
			material: { color: 0x8a8580 }, // (gray - grimy)
			floor: { // bare cement, filthy
				texture: "/maps/one/cement.jpg",
				repeat: [3.5, 2.9],
				material: { color: 0x7e7a74 },
				scuff: "dirty"
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {
						subscape: {
							incinerator: {}
						}
					}
				}
			},
			appliances: {
				panel: {
					parts: [{ // the lights' switch: the west wall, just north of the door (z -40)
						circuit: "incinerator",
						position: [-W / 2, FL + 100, -95],
						rotation: [0, P2, 0],
						switch: [{ circuit: "bulb0" }, { circuit: "bulb1" }]
					}]
				},
				bulb: {
					parts: [cage(-110, -60, 0.6), cage(110, -60, 0.6)]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			incinerator: {
				parts: [{ // against the south wall, facing north - its flue (and the old chute's stub) up to the ceiling
					position: [INC.x, FL, INC.z],
					rotation: [0, P, 0],
					height: INC.height,
					flue: CEIL - FL - INC.height - 5
				}]
			},
			carpentry: {
				parts: [ // somebody's chair: facing the fire, a ways back
					piece("chair", -35, -10, P - 0.35, { style: "steel", scuff: "dirty" })
				]
			}
		},
		clutter: { // (presets - see zero.base.clutter): trash, by the east door, waiting its turn
			parts: [{
				variety: "trash",
				position: [170, FL + 40, -60],
				size: 26,
				flies: 4
			}]
		},
		floor: { // soot: a dark smear spreading out in front of the incinerator's door
			material: { transparent: true, depthWrite: false },
			parts: [{
				texture: "/maps/one/soot.png",
				planeGeometry: true,
				noshad: true,
				state: "nobump",
				position: [INC.x, FL + 0.4, INC.z - 95],
				scale: [2.8, 2.2, 1]
			}]
		},
		wall: {
			material: { transparent: true, alphaTest: 0.3, side: THREE.DoubleSide },
			parts: [{ // the notice, pasted on the south wall, east of the incinerator (a little askew)
				texture: "/maps/one/notice.png",
				planeGeometry: true,
				noshad: true,
				state: "nobump",
				position: [150, FL + 150, D / 2 - 1],
				rotation: [0, P, 0.05],
				scale: [0.42, 0.56, 1]
			}]
		}
	};
})();
