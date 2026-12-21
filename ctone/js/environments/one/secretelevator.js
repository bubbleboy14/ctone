// secretelevator - a hidden private elevator: three fancy landings, one over another, and a very fancy elevator
// between them. a tall room, 420 wide (x), 400 deep (z), 1000 tall (floor y=-500, ceiling 500), the landings 260
// tall: the bottom one on the floor (its ceiling, a slab, at -240), the middle one on a slab (its top at -130 - its
// ceiling, another, at 130), the top one on a slab (its top at 240) - dark, unseen gaps between them (the shaft runs
// through them). (north is -z, east +x)
// - the top landing: at the suite's level (the apartment's 3rd story) - its door (the building world's, on the west
//   wall, south part) comes out behind the suite's trophy case (see one.suite)
// - the middle landing: its door (the west wall, north part) to the gymjail's gym (see one.gymjail)
// - the bottom landing: its doors (the west wall) to the gymjail's jail (north part) and the incinerator room (south
//   part - see one.incineratorroom)
// - the elevator (see zero.core.Appliance.Elevator - the gilded variety: walnut paneling, a persian rug, a gilt
//   ceiling and a crystal chandelier, brass handrails, brass scissor gates), in its shaft (a brass lattice cage) on
//   the east wall, mid-room, facing west. on each landing: walnut pilasters either side of its gate, a header over it,
//   and the call button (the south pilaster's face)
// - each landing: a marble floor (big tiles), walnut wainscoting (a gilt rail along its top) under claret walls, a
//   persian rug in front of the gate, a crystal chandelier, potted ficus trees either side of the elevator - and on
//   the top landing, a console table and a gilt mirror over it (the north wall); on the middle and the bottom, a
//   leather settee (the south wall)
environments.one.secretelevator = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2,
		W = 420, D = 400, FL = -500, CEIL = 500, // (the room)
		LOW = FL, LOWCEIL = -240, MID = -130, MIDCEIL = 130, TOP = 240, TOPCEIL = CEIL, // (the landings: floors, ceilings)
		SLAB = 10, HX = 65, HZ = 70, // (the slabs' thickness; the shaft's hole: x 65 to 210 - the east wall - z -70 to 70)
		SX = 135, // (the shaft's - the elevator's - center x: its cage x 67 to 203)
		MARBLE = "/maps/one/marble.jpg", WOOD = "/maps/one/wood.jpg",
		WALNUT = { color: 0x8a5c40, shininess: 90, specular: 0x555555 },
		GILT = { color: 0xc9a243, specular: 0xfff0b0, shininess: 90 },
		CREAM = { color: 0xf1e9d6, shininess: 10 },
		// a slab (an obstacle) at y (its top) - in three pieces, around the shaft's hole: in front of it (x -210 to
		// 65, z -200 to 200 - the elevator's landing target: see the elevator), and either side (x 65 to 210: z -200
		// to -70, 70 to 200). marble on top (tiles 70 across - see harness/textures/marblegen.py: 2 tiles a repeat)
		slab = function(y, extra) {
			return [
				[(HX - W / 2) / 2, 0, W / 2 + HX, D],
				[(HX + W / 2) / 2, -(HZ + D / 2) / 2, W / 2 - HX, D / 2 - HZ],
				[(HX + W / 2) / 2, (HZ + D / 2) / 2, W / 2 - HX, D / 2 - HZ]
			].map(p => CT.merge(extra, {
				texture: MARBLE,
				repeat: [p[2] / 140, p[3] / 140],
				material: { color: 0xffffff, shininess: 70, specular: 0x444444 },
				stepper: "hard",
				position: [p[0], y - SLAB / 2, p[1]],
				dimensions: [p[2], SLAB, p[3]]
			}));
		},
		// a run of walnut wainscoting (90 tall, 2 thick - a gilt rail along its top) on a wall: along x (z
		// fixed - the north or south wall) or z (x fixed - east or west), from a to b, on a landing (fl)
		wainscot = function(axis, at, a, b, fl) {
			const len = b - a, mid = (a + b) / 2, inward = -Math.sign(at),
				off = at + inward * 1, roff = at + inward * 2,
				pos = (c, y) => axis == "x" ? [mid, y, c] : [c, y, mid],
				dims = (l, h, t) => axis == "x" ? [l, h, t] : [t, h, l];
			return [{
				texture: WOOD,
				material: WALNUT,
				state: "nobump",
				position: pos(off, fl + 45),
				dimensions: dims(len, 90, 2)
			}, {
				texture: null,
				material: GILT,
				state: "nobump",
				position: pos(roff, fl + 91.5),
				dimensions: dims(len, 3, 4)
			}];
		},
		// a landing's walls: wainscoting all round (the east wall's broken by the shaft, z -70 to 70 - the west's by
		// its door(s): doors, their z's - each 70 wide) - and walnut pilasters either side of the gate (z 70 to 100,
		// on the slab's edge, x 55 to 65), a header over it (the gate's 220 tall: the header from 222 to the ceiling, 260)
		landing = function(fl, doors) {
			const west = [], cuts = (doors || []).slice().sort((a, b) => a - b);
			let from = -D / 2;
			cuts.forEach(z => {
				west.push(wainscot("z", -W / 2, from, z - 35, fl));
				from = z + 35;
			});
			west.push(wainscot("z", -W / 2, from, D / 2, fl));
			return [].concat(
				wainscot("x", -D / 2, -W / 2, W / 2, fl), wainscot("x", D / 2, -W / 2, W / 2, fl),
				wainscot("z", W / 2, -D / 2, -HZ, fl), wainscot("z", W / 2, HZ, D / 2, fl),
				...west,
				[-1, 1].map(s => ({
					texture: WOOD,
					material: WALNUT,
					position: [HX - 5, fl + 130, s * (HZ + 15)],
					dimensions: [10, 260, 30]
				})), [{
					texture: WOOD,
					material: WALNUT,
					position: [HX - 5, fl + 241, 0],
					dimensions: [10, 38, 2 * HZ]
				}, { // (a gilt band along the header's bottom)
					texture: null,
					material: GILT,
					position: [HX - 10.5, fl + 223, 0],
					dimensions: [1, 3, 2 * HZ + 60]
				}]);
		},
		// a carpentry piece standing on a landing (fl) - its center's fl + half its height (see
		// zero.core.Shelf.height()) - facing rot (0: +z). polished walnut, unless extra says otherwise
		piece = function(variety, x, z, fl, rot, extra) {
			const p = CT.merge(extra, {
				variety: variety,
				style: "walnut",
				wear: "polished"
			});
			p.position = [x, fl + zero.core.Shelf.height(p) / 2, z];
			p.rotation = [0, rot || 0, 0];
			return p;
		},
		// a ficus in a glazed pot - on a landing (fl), at (x, z)
		ficus = function(x, z, fl) {
			return {
				plant: "ficus",
				pot: "glazed",
				potRadius: 14,
				potHeight: 24,
				plantScale: 2.6,
				position: [x, fl, z],
				rotation: [0, Math.random() * 2 * P, 0]
			};
		},
		// a crystal chandelier (see zero.core.Appliance.Bulb.lamps), drop under a landing's ceiling (ceil) - over the
		// landing's middle (west of the shaft)
		chandelier = function(ceil, extra) {
			return CT.merge(extra, {
				lamp: "chandelier",
				arms: 8,
				drop: 55,
				flickRate: 0,
				invariance: 3,
				intensity: 0.65,
				distance: 500,
				position: [-70, ceil - 55, 0],
				rotation: [P, 0, 0]
			});
		},
		// a landing's call button: on the gate's south pilaster's face (facing west)
		call = function(fl, target) {
			return {
				position: [HX - 10.5, fl + 110, HZ + 15],
				rotation: [0, -P2, 0],
				button: [{ appliance: "elevator0", order: target }]
			};
		};
	return {
		texture: "/maps/one/cloth.jpg",
		shadows: true,
		leaks: false, // (it's a nice place - see Appliance.Leaker)
		shell: {
			dimensions: [W, CEIL - FL, D],
			repeat: [3, 7], // (the cloth's weave - ~140 a repeat)
			material: { color: 0x7a2c38 }, // (claret)
			floor: { // the bottom landing's marble (see slab())
				texture: MARBLE,
				repeat: [W / 140, D / 140],
				material: { color: 0xffffff, shininess: 70, specular: 0x444444 }
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {}
				}
			},
			appliances: {
				elevator: {
					parts: [{ // in its shaft on the east wall, mid-room, facing west (its cage: x 67 to 203, z -68 to
						// 68 - see Elevator.yaw()), starting at the top landing (its y: a landing's floor + its half
						// height, 112). its targets: the floor (the bottom landing), obstacle3 (the middle landing's
						// slab, in front of the shaft) and obstacle0 (the top's - see slab())
						variety: "gilded",
						circuit: "building",
						targets: ["bottom", "obstacle3", "obstacle0"],
						position: [SX, TOP + 112, 0],
						rotation: [0, -P2, 0]
					}]
				},
				panel: {
					circuit: "building",
					parts: [call(TOP, "obstacle0"), call(MID, "obstacle3"), call(LOW, "bottom")]
				},
				bulb: {
					circuit: "building",
					parts: [chandelier(TOPCEIL), chandelier(MIDCEIL), chandelier(LOWCEIL)]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			mirror: {
				parts: [{ // the top landing: a tall gilt mirror on the north wall, over the console table
					width: 70,
					height: 100,
					textureWidth: 512,
					textureHeight: 732, // (its 0.7:1 shape)
					frame: { style: "ornate", border: 6 },
					position: [-90, TOP + 160, -D / 2 + 3.5]
				}]
			},
			planter: {
				parts: [ // ficus trees either side of the elevator, on each landing (clear of the pilasters)
					ficus(35, -130, TOP), ficus(35, 130, TOP),
					ficus(35, -130, MID), ficus(35, 130, MID),
					ficus(35, -130, LOW), ficus(35, 130, LOW),
					{ // (and flowers on the console table - its top at TOP + 74)
						plant: "flowerpot",
						pot: "glazed",
						potRadius: 6,
						potHeight: 9,
						plantScale: 0.9,
						position: [-90, TOP + 74, -D / 2 + 20]
					}
				]
			},
			carpentry: {
				parts: [
					// the top landing: a console table on the north wall (90 x 35, its top 74 up: legs 72, a 4 thick
					// top), under the mirror
					piece("table", -90, -D / 2 + 18.5, TOP, 0, { width: 90, depth: 35, legs: { length: 72, width: 4 } }),
					// the middle and bottom landings: a leather settee on the south wall, facing north
					piece("couch", -60, D / 2 - 38, MID, P, { style: "leather", wear: null, width: 130 }),
					piece("couch", -60, D / 2 - 38, LOW, P, { style: "leather", wear: null, width: 130 })
				]
			}
		},
		floor: { // persian rugs, in front of the gate on each landing (long toward it - along x)
			stepper: "rug",
			texture: "/maps/one/rug2.jpg",
			parts: [TOP, MID, LOW].map(fl => ({
				planeGeometry: true,
				position: [-25, fl + 0.5, 0],
				scale: [1.8, 1.4, 1]
			}))
		},
		obstacle: {
			parts: [].concat(
				slab(TOP), // the top landing's floor (obstacle0 - in front of the shaft - 1, 2)
				slab(MID), // the middle landing's floor (obstacle3 - in front of the shaft - 4, 5)
				slab(MIDCEIL + SLAB, { // the middle landing's ceiling (cream underneath)
					texture: null,
					repeat: null,
					material: CREAM
				}),
				slab(LOWCEIL + SLAB, { // the bottom landing's ceiling (cream underneath)
					texture: null,
					repeat: null,
					material: CREAM
				})
			)
		},
		wall: {
			parts: [].concat(
				// (the doors: the top's to the suite, south part - the middle's and the bottom's to the gymjail, north -
				// and the bottom's to the incinerator room, south)
				landing(TOP, [100]), landing(MID, [-100]), landing(LOW, [-100, 100]),
				[{ // the top landing's ceiling (cream - over the shell's claret)
					texture: null,
					material: CREAM,
					state: "nobump",
					position: [0, TOPCEIL - 1, 0],
					dimensions: [W, 2, D]
				}], [ // the shaft's front, in the gaps between the landings (the slabs' edges: x 65) - dark
					[LOWCEIL + SLAB, MID - SLAB], [MIDCEIL + SLAB, TOP - SLAB]
				].map(g => ({
					texture: null,
					material: { color: 0x1a1410 },
					position: [HX - 2, (g[0] + g[1]) / 2, 0],
					dimensions: [4, g[1] - g[0], 2 * HZ]
				}))
			)
		}
	};
})();
