// trashroom - the building's trash room, down at the bottom: a poured-concrete room, 400 wide (x),
// 320 deep (z), 220 tall (floor y=-110, ceiling 110), off the backhalls' bottom level (see the
// building world: its door's on this room's east wall, south side - under the machine room). (north
// is -z, east +x)
// - the compactor, along the north wall (see zero.core.Appliance.Compactor): its power unit at the
//   west end (it weeps hydraulic oil - mop it, or tighten it up with a wrench), the ram's housing
//   (its control box out front: the button runs a cycle), the hopper - the building's trash chute
//   down into it, out of the ceiling (bags come down it, every so often, all session - and whatever's
//   sent down from the apartment's hatches lands on the heap: fish it out - look inside) - and the
//   receiver, along to the east wall. it's on the trash circuit (under subscape - the backhalls')
// - the overflow: a heap of trash (see zero.base.clutter.trash - flies, a stink), out on the floor
//   in the southwest corner, where nobody's bothered to put it through
// - a caged bulb, mid-room, on a switch by the door (off, to start) - and a steel shelf on the south
//   wall, by the door: a mop and a wrench
// - a sour haze, low over the floor
environments.one.trashroom = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2, FL = -110, CEIL = 110;
	return {
		texture: "/maps/one/cement.jpg",
		scuff: "scuffed", // (heavy - it's the trash room)
		shadows: true,
		shell: {
			dimensions: [400, 220, 320],
			floor: { // bare cement - darker, and grimy (spills, dragged bags)
				texture: "/maps/one/cement.jpg",
				repeat: [3.2, 2.6], // (~125 units a tile)
				material: { color: 0x96938a },
				scuff: "dirty"
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {
						subscape: {
							trash: {}
						}
					}
				}
			},
			appliances: {
				panel: {
					parts: [{ // the light's switch: east wall, just north of the door (z 100)
						circuit: "trash",
						position: [200, FL + 100, 50],
						rotation: [0, -P2, 0],
						switch: [{ circuit: "bulb0", off: true }]
					}]
				},
				compactor: {
					circuit: "trash",
					parts: [{ // along the north wall: from the power unit (west, x ~-160) to the
						// receiver's back doors (east, x ~180) - the chute over its hopper (x ~-40)
						position: [-50, FL, -112]
					}]
				},
				bulb: {
					parts: [{ // a caged bulb, hanging on a conduit, mid-room (see the switch by the door)
						circuit: "trash",
						lamp: "cage", // (see zero.core.Appliance.Bulb.lamps)
						drop: 30, // (its conduit - up to the ceiling)
						invariance: 3,
						intensity: 0.4,
						position: [20, CEIL - 30, 20],
						rotation: [P, 0, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			sign: { // (see zero.core.Sign) over the heap in the southwest corner: a sign nobody reads
				parts: [{
					style: "board",
					width: 60,
					height: 36,
					text: {
						bg: "#f2f0e8",
						lines: [{ text: "ALL TRASH IN THE COMPACTOR", bold: true, size: 0.085 },
							{ text: "NOT ON THE FLOOR", bold: true, size: 0.1, color: "#b3170f" }, "",
							{ text: "- management", size: 0.06 }]
					},
					position: [-200, FL + 140, 90],
					rotation: [0, P2, 0]
				}]
			},
			carpentry: {
				parts: [{ // a steel shelf on the south wall, by the door (130 tall: center = floor + 65) -
					// a mop leaning on it (for the oil), a wrench on its middle shelf
					variety: "utilityshelf",
					style: "steel",
					scuff: "scuffed",
					items: [{ thing: "Tool", kind: "tool", name: "mop" }, {
						thing: "Tool", kind: "tool", name: "wrench",
						position: [-10, 7, 0] // (the middle board's top: 6, ~75 up)
					}],
					position: [90, FL + 65, 140],
					rotation: [0, P, 0]
				}]
			}
		},
		particles: [{ // a sour haze, low over the floor (see zero.base.particles.must)
			preset: "must",
			position: [0, FL + 25, 0],
			posVariance: [180, 12, 140]
		}],
		clutter: { // (presets - see zero.base.clutter: piles land on whatever's solid under them)
			parts: [{ // the overflow: a heap of trash in the southwest corner (flies, a stink)
				variety: "trash",
				position: [-140, FL + 40, 90]
			}, { // ... and a smaller one, by the receiver's doors
				variety: "trash",
				position: [150, FL + 40, -10],
				size: 22,
				flies: 3
			}]
		}
	};
})();
