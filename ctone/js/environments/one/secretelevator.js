// secretelevator - a hidden private elevator: two fancy landings, one over the other, and a very
// fancy elevator between them. a tall room, 420 wide (x), 400 deep (z), 1000 tall (floor y=-500,
// ceiling 500), the landings 260 tall: the bottom one on the floor (its ceiling, a slab, at -240),
// the top one on a slab (its top at 240) - a dark, unseen gap between them (the shaft runs through
// it). (north is -z, east +x)
// - the top landing: at the suite's level (the apartment's 3rd story) - its door (the building
//   world's, on the west wall) comes out behind the suite's trophy case (see one.suite)
// - the bottom landing: at the backhalls' bottom level - doorless (for now: the elevator's the only
//   way in or out)
// - the elevator (see zero.core.Appliance.Elevator - the gilded variety: walnut paneling, a persian
//   rug, a gilt ceiling and a crystal chandelier, brass handrails, brass scissor gates), in its
//   shaft (a brass lattice cage) on the north wall, mid-room. on each landing: walnut pilasters
//   either side of its gate, a header over it, and the call button (the east pilaster's face)
// - each landing: a marble floor (big tiles), walnut wainscoting (a gilt rail along its top) under
//   claret walls, a persian rug in front of the gate, a crystal chandelier, potted ficus trees
//   either side of the elevator - and on the top landing, a console table and a gilt mirror over it
//   (the east wall); on the bottom, a leather settee (the south wall)
environments.one.secretelevator = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2,
		W = 420, D = 400, FL = -500, CEIL = 500, // (the room)
		LOW = FL, LOWCEIL = -240, TOP = 240, TOPCEIL = CEIL, // (the landings: floors, ceilings)
		SLAB = 10, HX = 70, HZ = -60, // (the slabs' thickness; the shaft's hole: x -70 to 70, z -200 to -60)
		MARBLE = "/maps/one/marble.jpg", WOOD = "/maps/one/wood.jpg",
		WALNUT = { color: 0x8a5c40, shininess: 90, specular: 0x555555 },
		GILT = { color: 0xc9a243, specular: 0xfff0b0, shininess: 90 },
		CREAM = { color: 0xf1e9d6, shininess: 10 },
		// a slab (an obstacle) at y (its top) - in three pieces, around the shaft's hole: in front of it
		// (x -70 to 70, z -60 to 200 - the elevator's landing target: see the elevator), and either side
		// (x 70 to 210, z -200 to 200). marble on top (tiles 70 across: the pieces' edges on tile lines,
		// so the grout lines up - see harness/textures/marblegen.py: 2 tiles a repeat)
		slab = function(y, extra) {
			return [
				[0, (HZ + D / 2) / 2, 2 * HX, D / 2 - HZ],
				[-(HX + W / 2) / 2, 0, W / 2 - HX, D],
				[(HX + W / 2) / 2, 0, W / 2 - HX, D]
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
		// a landing's walls: wainscoting all round (the north wall's broken by the shaft, x -70 to
		// 70 - the west's by the door, z 65 to 135, if it has one) - and walnut pilasters either side
		// of the gate (x 70 to 100, on the slab's edge, z -60 to -50), a header over it (the gate's 220
		// tall: the header from 222 to the ceiling, 260)
		landing = function(fl, door) {
			return [].concat(
				wainscot("x", -D / 2, -W / 2, -HX, fl), wainscot("x", -D / 2, HX, W / 2, fl),
				wainscot("x", D / 2, -W / 2, W / 2, fl),
				wainscot("z", W / 2, -D / 2, D / 2, fl),
				door ? [].concat(wainscot("z", -W / 2, -D / 2, 65, fl), wainscot("z", -W / 2, 135, D / 2, fl))
					: wainscot("z", -W / 2, -D / 2, D / 2, fl),
				[-1, 1].map(s => ({
					texture: WOOD,
					material: WALNUT,
					position: [s * (HX + 15), fl + 130, HZ + 5],
					dimensions: [30, 260, 10]
				})), [{
					texture: WOOD,
					material: WALNUT,
					position: [0, fl + 241, HZ + 5],
					dimensions: [2 * HX, 38, 10]
				}, { // (a gilt band along the header's bottom)
					texture: null,
					material: GILT,
					position: [0, fl + 223, HZ + 10.5],
					dimensions: [2 * HX + 60, 3, 1]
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
		// a crystal chandelier (see zero.core.Appliance.Bulb.lamps), drop under a landing's ceiling (ceil)
		chandelier = function(ceil, z, extra) {
			return CT.merge(extra, {
				lamp: "chandelier",
				arms: 8,
				drop: 55,
				flickRate: 0,
				invariance: 3,
				intensity: 0.65,
				distance: 500,
				position: [0, ceil - 55, z],
				rotation: [P, 0, 0]
			});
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
					parts: [{ // in its shaft on the north wall, mid-room (its cage: x -70 to 70, z -193 to -57),
						// starting at the top landing (its y: a landing's floor + its half height, 112).
						// its targets: the floor (the bottom landing) and obstacle0 (the top landing's slab,
						// in front of the shaft - see slab())
						variety: "gilded",
						circuit: "building",
						targets: ["bottom", "obstacle0"],
						position: [0, TOP + 112, -125]
					}]
				},
				panel: {
					circuit: "building",
					parts: [{ // the top landing's call button, on the gate's east pilaster's face
						position: [HX + 15, TOP + 110, HZ + 10.5],
						button: [{ appliance: "elevator0", order: "obstacle0" }]
					}, { // ... and the bottom landing's
						position: [HX + 15, LOW + 110, HZ + 10.5],
						button: [{ appliance: "elevator0", order: "bottom" }]
					}]
				},
				bulb: {
					circuit: "building",
					parts: [
						chandelier(TOPCEIL, 60), // the top landing's
						chandelier(LOWCEIL, 60) // the bottom's
					]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			mirror: {
				parts: [{ // the top landing: a tall gilt mirror on the east wall, over the console table
					width: 70,
					height: 100,
					textureWidth: 512,
					textureHeight: 732, // (its 0.7:1 shape)
					frame: { style: "ornate", border: 6 },
					position: [W / 2 - 3.5, TOP + 160, 100],
					rotation: [0, -P2, 0]
				}]
			},
			planter: {
				parts: [ // ficus trees either side of the elevator, on each landing (clear of the pilasters)
					ficus(-130, -25, TOP), ficus(130, -25, TOP),
					ficus(-130, -25, LOW), ficus(130, -25, LOW),
					{ // (and flowers on the console table - its top at TOP + 74)
						plant: "flowerpot",
						pot: "glazed",
						potRadius: 6,
						potHeight: 9,
						plantScale: 0.9,
						position: [W / 2 - 20, TOP + 74, 100]
					}
				]
			},
			carpentry: {
				parts: [
					// the top landing: a console table on the east wall (90 x 35, its top 74 up: legs 72,
					// a 4 thick top), under the mirror
					piece("table", W / 2 - 18.5, 100, TOP, -P2, { width: 90, depth: 35, legs: { length: 72, width: 4 } }),
					// the bottom landing: a leather settee on the south wall, facing the elevator
					piece("couch", 60, D / 2 - 38, LOW, P, { style: "leather", wear: null, width: 130 })
				]
			}
		},
		floor: { // persian rugs, in front of the gate on each landing
			stepper: "rug",
			texture: "/maps/one/rug2.jpg",
			parts: [{
				planeGeometry: true,
				position: [0, TOP + 0.5, 40],
				scale: [1.4, 1.8, 1]
			}, {
				planeGeometry: true,
				position: [0, LOW + 0.5, 40],
				scale: [1.4, 1.8, 1]
			}]
		},
		obstacle: {
			parts: [].concat(
				slab(TOP), // the top landing's floor (obstacle0 - in front of the shaft - 1, 2)
				slab(LOWCEIL + SLAB, { // the bottom landing's ceiling (cream underneath)
					texture: null,
					repeat: null,
					material: CREAM
				})
			)
		},
		wall: {
			parts: [].concat(
				landing(TOP, true), landing(LOW), // (the bottom landing: no door, for now)
				[{ // the top landing's ceiling (cream - over the shell's claret)
					texture: null,
					material: CREAM,
					state: "nobump",
					position: [0, TOPCEIL - 1, 0],
					dimensions: [W, 2, D]
				}, { // the shaft's front, in the gap between the landings (the slabs' edges: z -60) - dark
					texture: null,
					material: { color: 0x1a1410 },
					position: [0, (LOWCEIL + SLAB + TOP - SLAB) / 2, HZ + 2],
					dimensions: [2 * HX, TOP - SLAB - LOWCEIL - SLAB, 4]
				}]
			)
		}
	};
})();
