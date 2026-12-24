// styx - the river between: a vast cavern (7000 wide (x), 9000 deep (z), 1600 tall), the river across its north end
// (east to west, 600 wide: z -3000 to -2400 - dark, still, misty; swum in: it's a Pool - see zero.core.Room's builtins)
// - the near bank (north, z -4500 to -3000): cold gray stone (its top at y -650, 150 off the cavern floor), boulders, a
//   few pale dead trees, wolves; a wooden dock out into the river, the ferryman's boat moored at its end (a punt, with a pole, a
//   lantern - ride it, like a horse: see zero.core.Boat), a sign on a post: the fare
// - the far bank (south, z -2400 to 4500): hell - rust-red rock, rising away from the river in three terraces (the shore,
//   y -650 - critters; the middle, -490 - arachnids; the high ground, -310 - cliffs between, ramps up them), black spires
//   (some hanging from the roof), fire pits all over (lighting it - there are no bank lights), smoke. its lava: pouring from the back wall into a
//   crater (deep - down to the cavern floor), flowing down channels (sloped, between levees - the inferno strip, running
//   downhill) through a pool on the middle terrace, into a lake on the shore, and on into the river (steaming)
// lights: a dim, cold ambient; the ferry's lantern; the fires; the crater's and lake's glow (the river's self-lit: faint green).
// (each point light's paid for on every lit surface, every pixel, however short its reach - and takes shader uniforms:
// keep the total under ~15.) north is -z (see worlds). spawning (no portal - at the origin): the middle terrace
environments.one.styx = (function() {
	const P = Math.PI, P2 = P / 2, FL = -800, TOP = -650, RIVER = TOP - 20,
		W = 3500, // (half the cavern's width)
		RZ = -2700, // (the river's middle - its banks: RZ -+ 300)
		L0 = TOP, L1 = TOP + 160, L2 = TOP + 340, // (hell's terraces: the shore, the middle, the high ground)
		Z01 = -500, Z12 = 2400, // (where they meet: the cliffs)
		levelTop = z => (z < Z01) ? L0 : (z < Z12) ? L1 : L2,
		NEAR = { color: 0x8a9096 }, // (cold gray - tinting the stone)
		FAR = { color: 0xb8523a, emissive: 0x1c0602 }, // (rust red - warm even in the dark)
		DARK = { color: 0x6a2c20, emissive: 0x140402 }, // (the levees, lava beds, hell's boulders: darker)
		MOLTEN = { emissive: 0xa02800 }, // (lava: its own light)
		// smoke and mist: matte, self-lit a little - soft puffs (the defaults' shiny spheres read as glass bubbles, here).
		// opacity: smoke's, as it's released (then fading - dissolve); fog's, for good (it doesn't fade)
		puff = (color, glow, opacity, more, fog) => CT.merge(more, fog ? {} : { opacity: opacity }, {
			matcat: "Lambert", // (matte: no highlights)
			pmat: { opacity: fog ? opacity : 0, alphaTest: 0.01, color: color, emissive: glow, transparent: true, depthWrite: false }
		}),
		SMOKE = puff(0x8a7c74, 0x4a1c0c, 0.65, { // (small puffs, rising - spreading as they go, thinning out: a column.
			count: 9, // each puff's a draw call: few, biggish)
			size: 8,
			sizeVariance: 7,
			grow: 4,
			dissolve: 0.09,
			velocity: [0, 30, 0],
			velVariance: [6, 8, 6]
		}),
		STEAM = puff(0xd8d4d0, 0x302a28, 0.5, { // (lava meeting the river: white, billowing)
			count: 12,
			size: 12,
			sizeVariance: 10,
			grow: 6,
			dissolve: 0.08,
			velocity: [0, 40, 0],
			velVariance: [20, 10, 20]
		}),
		// the lava's way down (x 1900 to 2300 - see flow()), its pools (each a hole in its terrace - see cover())
		CX = [1900, 2300],
		CRATER = [1400, 2800, 3000, 4500], POOL = [1500, 2700, 1000, 1800], LAKE = [1500, 2900, -1800, -900], // [x0, x1, z0, z1]
		RAMPS = [ // walkable: [x0, x1, z0 (low end), z1 (high end), low y, high y]
			[-600, 600, Z01, Z01 + 400, L0, L1], [-2900, -2300, Z01, Z01 + 400, L0, L1], [400, 1000, Z01, Z01 + 400, L0, L1],
			[-2400, -1600, Z12, Z12 + 400, L1, L2], [-200, 600, Z12, Z12 + 400, L1, L2]
		],
		notch = r => [r[0], r[1], r[2], r[3]], // (a ramp's hole, in the terrace above)
		// a rect's cover, but for its holes: boxes (rows of cells, merged) - [[x0, x1, z0, z1]...]
		cover = (x0, x1, z0, z1, holes) => {
			const cut = (a, b, i) => [...new Set([a, b].concat(holes.flatMap(h => [h[i], h[i + 1]]).filter(v => v > a && v < b)))].sort((m, n) => m - n),
				xs = cut(x0, x1, 0), zs = cut(z0, z1, 2), inHole = (x, z) => holes.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]);
			let rows = [], out = [];
			for (let j = 0; j < zs.length - 1; j++) {
				const strips = [];
				for (let i = 0; i < xs.length - 1; i++) {
					if (inHole((xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2)) continue;
					const last = strips[strips.length - 1];
					if (last && last[1] == xs[i]) last[1] = xs[i + 1];
					else strips.push([xs[i], xs[i + 1]]);
				}
				rows.push(strips.map(s => [s[0], s[1], zs[j], zs[j + 1]]));
			}
			rows.forEach(strips => strips.forEach(s => { // (and down: strips the same as the row before's)
				const above = out.find(o => o[0] == s[0] && o[1] == s[1] && o[3] == s[2]);
				if (above) above[3] = s[3];
				else out.push(s);
			}));
			return out;
		},
		// a box, from the cavern floor up to top, over a rect
		ground = (r, top, material, texture) => ({
			texture: texture || "/maps/one/rock5.jpg",
			position: [(r[0] + r[1]) / 2, (FL + top) / 2, (r[2] + r[3]) / 2],
			dimensions: [r[1] - r[0], top - FL, r[3] - r[2]],
			material: material || FAR
		}),
		// a slope (a Ramp - walkable: its top's interpolated along z), from (zHi, yHi) down to (zLo, yLo) - its plane's
		// +y downhill (the inferno strip's flames rise up its frames: on a slope, they run down it)
		slope = (x0, x1, zHi, yHi, zLo, yLo, more) => {
			const run = zHi - zLo, drop = yHi - yLo, a = Math.atan2(drop, run);
			return CT.merge(more, {
				planeGeometry: [x1 - x0, Math.hypot(run, drop)],
				position: [(x0 + x1) / 2, (yHi + yLo) / 2, (zHi + zLo) / 2],
				rotation: [-(P2 + a), 0, 0]
			});
		},
		// a lava channel: from (zHi, yHi) down to (zLo, yLo), in segments (each a slope, playing the strip - one frame
		// a segment: not too stretched), a bed under each (stone - a gap under its high end, hidden by...) and levees
		// either side (a little over its high end)
		flow = (zHi, yHi, zLo, yLo) => {
			const n = Math.ceil((zHi - zLo) / 450), dz = (zHi - zLo) / n, dy = (yHi - yLo) / n, out = { ramps: [], ground: [] };
			for (let i = 0; i < n; i++) {
				const zs = zHi - i * dz, ze = zs - dz, ys = yHi - i * dy, ye = ys - dy;
				out.ramps.push(slope(CX[0], CX[1], zs, ys, ze, ye, {
					vstrip: "templates.one.vstrip.inferno",
					material: CT.merge({ side: THREE.DoubleSide }, MOLTEN)
				}));
				out.ground.push(ground([CX[0], CX[1], ze, zs], ye - 3, DARK));
				out.ground.push(ground([CX[0] - 40, CX[0], ze, zs], ys + 14, DARK), ground([CX[1], CX[1] + 40, ze, zs], ys + 14, DARK));
			}
			return out;
		},
		// the lava: crater (on the high ground, fed from the wall) -> pool (the middle) -> lake (the shore) -> the river
		YC = L2 - 20, YP = L1 - 20, YL = L0 - 20,
		FLOWS = [flow(CRATER[2], YC, POOL[3], YP), flow(POOL[2], YP, LAKE[3], YL), flow(LAKE[2], YL, RZ + 300, RIVER - 16)],
		CHANNELS = [[CX[0], CX[1], POOL[3], CRATER[2]], [CX[0], CX[1], LAKE[3], POOL[2]], [CX[0], CX[1], RZ + 300, LAKE[2]]],
		// hell's terraces: each a cover, around its pools, channels, ramps (the notches up into it)
		TERRACES = [
			[L0, RZ + 300, Z01, [LAKE].concat(CHANNELS)],
			[L1, Z01, Z12, [POOL].concat(CHANNELS, RAMPS.filter(r => r[5] == L1).map(notch))],
			[L2, Z12, 4500, [CRATER].concat(CHANNELS, RAMPS.filter(r => r[5] == L2).map(notch))]
		],
		HOLES = [CRATER, POOL, LAKE].concat(CHANNELS, RAMPS.map(notch)),
		// a deep lava pool, sunk 20 in its hole (a Pool's sides run down to the cavern floor): r its rect
		lava = (name, r, y, glow) => ({
			name: name,
			kind: "elemental",
			thing: "Pool",
			lava: true,
			fog: false,
			smokeOpts: SMOKE, // (its smoke: see puff())
			bubblesOpts: { count: 12 }, // (not 50 - each a draw call)
			glow: glow ? 0xff3a10 : false, // (a light of its own - or not: it's self-lit anyway)
			glowDistance: glow,
			material: MOLTEN,
			plane: [r[1] - r[0], r[3] - r[2], Math.round((r[1] - r[0]) / 100), Math.round((r[3] - r[2]) / 100)],
			position: [(r[0] + r[1]) / 2, y, (r[2] + r[3]) / 2],
			rotation: [-P2, 0, 0]
		}),
		fire = (name, x, z, size) => ({ // (a fire pit: flames, sparks, smoke, its own (flickering) light)
			name: name,
			kind: "elight",
			thing: "Fire",
			style: "campfire",
			flameGlow: true,
			lightColor: 0xff5a1c, // (its light: hell's light - see lights)
			lightRange: 420, // (x its size: ~850 - lighting the ground round it)
			moths: false, // (not here)
			smokeOpts: SMOKE,
			sparksOpts: { count: 8 }, // (not 20 - each a draw call)
			position: [x, levelTop(z), z],
			scale: [size, size, size]
		}),
		FIRES = [ // [x, z, size] - the shore, the middle, the high ground
			[-1200, -1700, 2], [300, -1500, 2.2], [-2600, -1100, 1.8], [900, -1000, 2], [3100, -1500, 1.6],
			[-1500, 300, 2.2], [-300, 900, 2], [1000, 500, 1.8], [-2700, 1600, 2], [600, 1900, 2.4],
			[-800, 3300, 2.6], [-2800, 3900, 2]
		],
		// spires (stalas - cones): scattered over hell (clear of its holes, its fires) - and hanging from the roof
		spire = (x, z, r, h, hanging) => ({
			coneGeometry: r,
			geomult: h / r, // (its height: r * geomult - see Thing)
			position: [x, hanging ? 800 - h / 2 : levelTop(z) + h / 2, z],
			rotation: hanging ? [P, 0, 0] : [0, (x * 7 % 3), 0],
			material: { color: 0x3a1a12, emissive: 0x2a0800, shininess: 30, specular: 0x601808 } // (embers in the cracks)
		}),
		rand = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(1717), // (seeded: the same every load)
		clear = (x, z, pad) => !HOLES.some(h => x > h[0] - pad && x < h[1] + pad && z > h[2] - pad && z < h[3] + pad)
			&& !FIRES.some(f => Math.hypot(f[0] - x, f[1] - z) < 300)
			&& Math.abs(z - Z01) > pad && Math.abs(z - Z12) > pad, // (nor on a cliff's edge)
		scatter = (count, pad, make) => {
			const out = [];
			while (out.length < count) {
				const x = -W + 200 + rand() * (2 * W - 400), z = RZ + 500 + rand() * (4300 - RZ - 500);
				clear(x, z, pad) && out.push(make(x, z));
			}
			return out;
		},
		// outcrops: hell's terraces broken up - flat-topped rocks (mesas, solid), stood on its ground, at odd angles
		OUTCROPS = scatter(14, 300, (x, z) => {
			const w = 150 + rand() * 300, d = 120 + rand() * 260, h = 40 + rand() * 200, top = levelTop(z);
			return {
				texture: "/maps/one/rock4.jpg",
				position: [x, (top + h + FL) / 2, z],
				dimensions: [w, top + h - FL, d],
				rotation: [0, rand() * P, 0],
				material: DARK
			};
		}),
		SPIRES = scatter(32, 150, (x, z) => { const r = 25 + rand() * 90; return spire(x, z, r, Math.min(r * (3 + rand() * 4), 900)); })
			.concat(scatter(10, 0, (x, z) => { const r = 40 + rand() * 80; return spire(x, z, r, 200 + rand() * 300, true); })),
		tree = (name, x, z, h, lean) => ({ // (dead: a pale trunk, two bare limbs)
			name: name,
			thing: "Thing",
			cylinderGeometry: [3, 7, h, 8],
			position: [x, TOP + h / 2, z],
			rotation: [lean, 0, lean / 2],
			material: { color: 0x9a968c, shininess: 4 },
			parts: [{
				cylinderGeometry: [1.2, 3, h * 0.45, 6],
				position: [h * 0.08, h * 0.22, 0],
				rotation: [0, 0, -0.9]
			}, {
				cylinderGeometry: [1, 2.5, h * 0.35, 6],
				position: [-h * 0.06, h * 0.1, h * 0.04],
				rotation: [0.4, 0, 0.8]
			}]
		}),
		DOCK = -500; // (the dock's x)
	return {
		matcat: "Phong",
		boxGeometry: [2 * W, 1600, 9000],
		texture: "/maps/one/rock2.jpg",
		material: { side: THREE.BackSide, color: 0x3a3a40 }, // (the cavern: dark stone, all round)
		fog: true, // (a thin haze, high up)
		fogOpts: puff(0x7a6462, 0x3a1a16, 0.18, { count: 24, scale: [120, 12, 240] }, true),
		lights: [{
			variety: "ambient",
			color: 0x8090a8,
			intensity: 0.38
		}], // (no bank lights, no river light: hell's lit by its fires and lava, the near bank by the ambient, the river by
		// itself - a faint green, from nowhere. every light's paid for on every lit surface, every pixel, however short its reach)
		obstacle: {
			texture: "/maps/one/rock3.jpg",
			parts: [{ // the near bank
				position: [0, (FL + TOP) / 2, (-4500 + RZ - 300) / 2],
				dimensions: [2 * W, TOP - FL, RZ - 300 + 4500],
				material: NEAR
			}, { // the riverbed (the river's floor - under its dark water)
				texture: "/maps/one/rock4.jpg",
				position: [0, FL + 40, RZ],
				dimensions: [2 * W, 80, 600],
				material: { color: 0x202826 }
			}, { // the dock: out from the near bank (its deck at the bank's top)
				texture: "/maps/one/hardwood.jpg",
				position: [DOCK, TOP - 5, RZ - 260],
				dimensions: [110, 10, 180],
				material: { color: 0x6a5440 }
			}, { // the fare's post, at the dock's foot
				texture: "/maps/one/hardwood.jpg",
				position: [DOCK - 100, TOP + 80, RZ - 360],
				dimensions: [8, 160, 8],
				material: { color: 0x4a3a2c }
			}].concat( // hell: its terraces, its lava's beds and levees
				TERRACES.flatMap(t => cover(-W, W, t[1], t[2], t[3]).map(r => ground(r, t[0]))),
				FLOWS.flatMap(f => f.ground), OUTCROPS
			)
		},
		ramp: { // up hell's cliffs (walkable), and its lava's channels (walkable too)
			texture: "/maps/one/rock5.jpg",
			parts: RAMPS.map(r => slope(r[0], r[1], r[3], r[5], r[2], r[4], {
				material: CT.merge({ side: THREE.DoubleSide }, FAR)
			})).concat(FLOWS.flatMap(f => f.ramps))
		},
		boulder: {
			texture: "/maps/one/rock3.jpg",
			parts: [{ // the near bank: a few, gray
				sphereGeometry: 40,
				position: [600, TOP + 20, RZ - 700],
				scale: [1.6, 1, 1.2],
				material: NEAR
			}, {
				sphereGeometry: 30,
				position: [700, TOP + 15, RZ - 560],
				material: NEAR
			}, {
				sphereGeometry: 55,
				position: [-1300, TOP + 25, RZ - 900],
				scale: [1.4, 0.9, 1],
				material: NEAR
			}, {
				sphereGeometry: 25,
				position: [-200, TOP + 10, RZ - 1250],
				material: NEAR
			}, {
				sphereGeometry: 60,
				position: [-2600, TOP + 25, RZ - 1000],
				scale: [1.2, 0.8, 1.4],
				material: NEAR
			}, {
				sphereGeometry: 45,
				position: [2400, TOP + 20, RZ - 800],
				material: NEAR
			}].concat(scatter(10, 150, (x, z) => ({ // hell's: dark red, half sunk
				sphereGeometry: 30 + rand() * 50,
				texture: "/maps/one/rock5.jpg",
				position: [x, levelTop(z) + 10, z],
				scale: [1 + rand() * 0.8, 0.7, 1 + rand() * 0.6],
				material: DARK
			})))
		},
		stala: {
			texture: "/maps/one/rock6.jpg",
			parts: SPIRES
		},
		menageries: { // (see zero.core.Room.buildEnvFauna() - each in its region: [x0, x1, z0, z1, its ground's y]; hell's
			// clear of the lava: west of x 1400)
			wolves: { kinds: ["wolf"], count: 3, area: [-3300, 3300, -4400, RZ - 400, TOP] }, // (the near bank - back from the water)
			critters: { kinds: ["ant", "centipede", "lizard", "rat", "snake", "bat"], count: 2, air: 350, area: [-3300, 1300, RZ + 400, Z01 - 50, L0] }, // (the shore - bats up to 350 over it)
			arachnids: { kinds: ["arachnid", "spider"], count: 3, area: [-3300, 1300, Z01 + 450, Z12 - 50, L1] } // (the middle terrace)
		},
		objects: [{ // (built in - see zero.core.Room's builtins)
			name: "styx", // the river: dark, still, misty - no fish (but...)
			kind: "elemental",
			thing: "Pool",
			plane: [2 * W, 600, 120, 12],
			position: [0, RIVER, RZ],
			rotation: [-P2, 0, 0],
			amplitude: 1.2,
			watermat: false,
			creatures: false,
			bubbles: false,
			fog: true, // (a low mist on it - see puff())
			fogOpts: puff(0x9aaaa4, 0x2a3a36, 0.22, { // (low, flat, along it - just over the water: z, up, here)
				count: 20,
				scale: [60, 6, 30], // (its spread, below, is in these units - 60 across, ...: about 3000 by 210)
				posVariance: [50, 1, 7],
				position: [0, 0, 18]
			}, true),
			material: { color: 0x1a2622, emissive: 0x0c2a1c, transparent: true, opacity: 0.9, shininess: 120, specular: 0x334a40 } // (self-lit: faint green)
		},
		lava("crater", CRATER, YC, 1600), lava("pool", POOL, YP), lava("lake", LAKE, YL, 1300), {
			name: "lavafall", // out of the back wall, into the crater (the strip's flames rise - upside down: falling)
			thing: "Thing",
			planeGeometry: [300, 600 - YC],
			position: [(CRATER[0] + CRATER[1]) / 2, (600 + YC) / 2, 4490],
			rotation: [P, 0, 0],
			vstrip: "templates.one.vstrip.inferno",
			material: CT.merge({ side: THREE.DoubleSide }, MOLTEN)
		}, {
			name: "steam", // where the lava meets the river (a sliver of lava, steaming)
			kind: "elemental",
			thing: "Pool",
			lava: true,
			fog: false,
			bubbles: false,
			glow: false,
			smokeOpts: STEAM,
			material: MOLTEN,
			plane: [CX[1] - CX[0], 80, 4, 1],
			position: [(CX[0] + CX[1]) / 2, RIVER + 1, RZ + 260],
			rotation: [-P2, 0, 0]
		}].concat(FIRES.map((f, i) => fire("pit" + i, f[0], f[1], f[2])), [
			tree("tree0", 900, RZ - 1000, 260, 0.12), tree("tree1", -1000, RZ - 600, 200, -0.18),
			tree("tree2", 1500, RZ - 500, 300, 0.08), tree("tree3", -2200, RZ - 700, 240, -0.1), tree("tree4", 2900, RZ - 1100, 220, 0.15), {
				name: "dockpost0", // the dock's end posts: tall, up past the deck - decorations (not solid: nothing to bump on,
				thing: "Thing", // walking out to the ferry)
				boxGeometry: [10, TOP - FL + 30, 10],
				position: [DOCK - 50, (FL + TOP + 30) / 2, RZ - 175],
				texture: "/maps/one/hardwood.jpg",
				material: { color: 0x4a3a2c }
			}, {
				name: "dockpost1",
				thing: "Thing",
				boxGeometry: [10, TOP - FL + 30, 10],
				position: [DOCK + 50, (FL + TOP + 30) / 2, RZ - 175],
				texture: "/maps/one/hardwood.jpg",
				material: { color: 0x4a3a2c }
			}, {
				name: "ferry", // the ferryman's punt, moored along the dock's end - ride it (see zero.core.Boat): across, or up
				// and down the river; off, onto the nearer bank
				thing: "Boat",
				water: "styx",
				shores: [{ z: RZ - 390, y: TOP }, { z: RZ + 390, y: TOP }], // (well onto each bank - its edge: RZ -+ 300)
				lantern: 70,
				position: [DOCK, RIVER, RZ - 120]
			}
		]),
		fixtures: {
			sign: {
				parts: [{ // the fare, on its post (facing the near bank - read on the way to the dock)
					style: "board",
					width: 50,
					height: 34,
					text: {
						bg: "#d8d0bc",
						header: { text: "FERRY", bg: "#2a2420", color: "#e8dcc0" },
						lines: [{ text: "ONE OBOL, ONE WAY", bold: true, size: 0.09 }, "",
							{ text: "no returns", size: 0.07, color: "#8a1a10" }]
					},
					position: [DOCK - 100, TOP + 130, RZ - 364], // (the post's north face)
					rotation: [0, P, 0]
				}]
			}
		}
	};
})();
