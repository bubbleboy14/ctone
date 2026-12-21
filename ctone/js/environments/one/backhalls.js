// backhalls - a tall, narrow back hall (120 wide, 800 deep): three levels (the bottom, floor y -250;
// rug platforms at y -85 and 85 - their tops at -80 and 90) and a spooky elevator at the back (z -340)
// between them. everything's on the subscape circuit (under building). the upper two levels' lights
// come on when you step onto them (see the obstacles' onupon), then go out (timeout) - like the
// apartment's; the bottom's on a switch by the elevator (starting off). a metal gate up top, near
// the south end (past it, on the east wall, the building world's door to the splitroom). the
// elevator's machine room is off the west wall's north part (top and middle levels), and the
// trash room's off the bottom level's west wall, south end (under the machine room's door) - and the sewage
// room's off it too, north of that. the air room's off the middle level's west wall, south end (between them). the gymjail's off
// the east wall's north part, the middle level (its gym) and the bottom (its jail) - and the incinerator room's off the
// bottom level's east wall, south of the jail's door
environments.one.backhalls = {
	texture: "/maps/one/yellowcloth.jpg",
	shadows: true,
	shell: {
		dimensions: [120, 500, 800]
	},
	electrical: {
		circuits: {
			default: {
				building: {
					subscape: {
						backelevator: {} // (the elevator's - switched in its machine room: see one.elevatorroom)
					}
				}
			}
		},
		appliances: {
			panel: {
				circuit: "subscape",
				parts: [{ // bottom level, on the left wall across from the elevator's button
					position: [-60, -170, -200],
					rotation: [0, Math.PI / 2, 0],
					switch: [{ circuit: "bulb2", off: true }] // (the bottom's light - starts off)
				}, {
					position: [60, -170, -200],
					rotation: [0, -Math.PI / 2, 0],
					button: [{ appliance: "elevator0", order: "bottom"}]
				}, {
					position: [60, 0, -200],
					rotation: [0, -Math.PI / 2, 0],
					button: [{ appliance: "elevator0", order: "obstacle0"}]
				}, {
					position: [60, 170, -200],
					rotation: [0, -Math.PI / 2, 0],
					button: [{ appliance: "elevator0", order: "obstacle1"}]
				}]
			},
			gate: {
				circuit: "subscape",
				parts: [{ // the top level (its rug's top at y 90: the gate's center 80 over it), in
					// from the south end - past it, the door to the splitroom (see the building world)
					variety: "metal",
					width: 120,
					height: 160,
					position: [0, 170, 180],
					rotation: [0, Math.PI, 0]
				}]
			},
			elevator: {
				parts: [{ // (its machine's under the basement - see one.elevatorroom: its circuit's switched
					// there, and it's on the fritz there - shorting, so this is dead, till it's fixed)
					variety: "spooky",
					circuit: "backelevator",
					shorted: true,
					stateKey: "backelevator", // (the machine's trouble - see zero.core.Appliance.stateKey())
					fritzes: false, // (no sparks here - nothing to fix here)
					position: [0, 0, -340]
				}]
			},
			bulb: {
				circuit: "subscape",
				parts: [{ // top level - on when you step onto it (see obstacle1's onupon), off 10s later
					delay: 1000,
					timeout: 10,
					invariance: 6,
					intensity: 0.6,
					position: [0, 245, 50],
					rotation: [Math.PI, 0, 0]
				}, { // middle level - the same (obstacle0)
					delay: 1000,
					timeout: 10,
					flickRate: 3,
					invariance: 4,
					intensity: 0.6,
					position: [0, 75, 50],
					rotation: [Math.PI, 0, 0]
				}, { // bottom level - on its switch (the panel by the elevator)
					flickRate: 2,
					invariance: 2,
					intensity: 0.2,
					position: [0, -95, 50],
					rotation: [Math.PI, 0, 0]
				}]
			}
		}
	},
	fixtures: { // unpowered built-ins (no circuit)
		sign: { // (see zero.core.Sign) the top level: by the machine room's door (the west wall, z 295 to 365), north of it
			parts: [{
				style: "plate",
				width: 34,
				height: 24,
				text: {
					bg: "#d8c21f",
					color: "#111111",
					border: true,
					lines: [{ text: "AUTHORIZED", bold: true, size: 0.15 }, { text: "PERSONNEL ONLY", bold: true, size: 0.12 }]
				},
				position: [-60, 220, 262],
				rotation: [0, Math.PI / 2, 0]
			}]
		}
	},
	obstacle: {
		stepper: "rug",
		texture: "/maps/one/rug4.jpg",
		parts: [{ // the middle level
			position: [0, -85, 60],
			dimensions: [120, 10, 680],
			onupon: { circuit: "bulb1" } // (its light - see Thing.onupon())
		}, { // the top level
			position: [0, 85, 60],
			dimensions: [120, 10, 680],
			onupon: { circuit: "bulb0" }
		}]
	}
};