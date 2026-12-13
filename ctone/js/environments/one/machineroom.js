// machineroom - the building's guts: a poured-concrete room (like the basement - 500 wide (x),
// 400 deep (z), 240 tall: floor y=-120), off the backhalls' top level (see the building world:
// its door's on the east wall, south side). (north is -z, east +x)
// - the boiler: against the north wall, west of center, its flue up into the ceiling - on,
//   cycling (see zero.core.Appliance.Boiler)
// - the meter wall (building, subscape, machines, emergency - see zero.core.Appliance.Meter)
//   and the breaker panel (a breaker per circuit - see zero.core.Panel's breakers), east of it
//   on the north wall. the circuits outlast the zone: a breaker tripped here stays tripped
//   - eg subscape: the backhalls go dark (and their elevator stops)
// - the backup generator: along the west wall. it watches building - trip that (or main), and
//   the room's lights die, and it starts up and powers the emergency circuit (a red light by the
//   door) till building's back
// - a caged bulb (machines), mid-room, on a switch by the door
environments.one.machineroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -120, CEIL = 120;
	return {
		texture: "/maps/one/cement.jpg",
		scuff: "worn",
		shadows: true,
		shell: {
			dimensions: [500, 240, 400],
			floor: { // bare cement, a little darker than the walls (and a little oilier)
				texture: "/maps/one/cement.jpg",
				repeat: [4, 3.2], // (~125 units a tile)
				material: { color: 0xa8a59c },
				scuff: "scuffed"
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {
						subscape: {},
						machines: {}
					}
				},
				emergency: {} // (the generator's - dead till it runs)
			},
			appliances: {
				panel: {
					parts: [{ // the breaker panel: north wall, east of the meters - big (scaled up)
						breakers: true,
						baseColor: 0x3c4044,
						scale: [3, 3, 3],
						position: [175, FL + 120, -194] // (12 deep, scaled)
					}, { // the light's switch: east wall, just north of the door (z 100)
						circuit: "machines",
						position: [250, FL + 100, 40],
						rotation: [0, -P2, 0],
						switch: [{ circuit: "bulb0" }]
					}]
				},
				boiler: {
					circuit: "machines",
					parts: [{
						on: true,
						shorted: true, // (on the fritz - for now: fix it with the screwdriver - see zero.core.Appliance.short())
						flue: 90, // (its top: y 30 - up to the ceiling)
						// its puddle (see zero.core.Appliance.Leaker): big already - 90 out from its center (the
						// tank's 45 - a 1-scale one, 30, is all under it) - for mopping (see zero.base.items.mop)
						puddle: { halfSphere: 30, scale: [3, 0.05, 3] },
						pipeLength: 26, // (back to the north wall)
						position: [-120, FL + 75, -128]
					}]
				},
				meter: {
					parts: [{
						meters: ["building", "subscape", "machines", "emergency"],
						position: [40, FL + 120, -196]
					}]
				},
				generator: {
					parts: [{ // along the west wall, facing into the room
						watch: "building",
						supplies: "emergency",
						position: [-205, FL + 4, 70],
						rotation: [0, P2, 0]
					}]
				},
				bulb: {
					parts: [{ // a caged bulb, hanging on a conduit, mid-room (see the switch by the door)
						circuit: "machines",
						lamp: "cage", // (see zero.core.Appliance.Bulb.lamps)
						drop: 30, // (its conduit - up to the ceiling)
						invariance: 3,
						intensity: 0.4,
						position: [0, CEIL - 30, 0],
						rotation: [P, 0, 0]
					}, { // the emergency light, over the door - red, caged (dead till the generator runs)
						circuit: "emergency",
						lamp: "cage",
						drop: 12,
						radius: 4,
						glow: 0xff3a20,
						flickRate: 0,
						intensity: 0.35,
						color: 0xff2a1a,
						position: [235, CEIL - 12, 100],
						rotation: [P, 0, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			carpentry: {
				parts: [{ // a steel shelf on the south wall (130 tall: center = floor + 65) - a mop
					// leaning on it, a wrench and a screwdriver on its middle shelf (take them: peruse - see zero.core.Tool)
					variety: "utilityshelf",
					style: "steel",
					scuff: "scuffed",
					items: [{ thing: "Tool", kind: "tool", name: "mop" }, {
						thing: "Tool", kind: "tool", name: "wrench",
						position: [-20, 7, 0] // (the middle board's top: 6, ~75 up)
					}, {
						thing: "Tool", kind: "tool", name: "screwdriver",
						position: [-5, 7.7, 0]
					}],
					position: [-40, FL + 65, 179],
					rotation: [0, P, 0]
				}, { // ... and a beat-up workbench beside it (72 tall: center = floor + 36)
					variety: "table",
					style: "wood",
					wear: "dingy",
					scuff: "scuffed",
					width: 120,
					depth: 50,
					legs: { length: 72, width: 5 },
					position: [80, FL + 36, 174],
					rotation: [0, P, 0]
				}]
			}
		},
		clutter: { // (presets - see zero.base.clutter)
			parts: [{ // old crates, by the generator's radiator end
				variety: "crates",
				position: [-140, FL + 60, 168],
				size: 35
			}]
		}
	};
})();
