// styx - the river between: a vast cavern (4000 wide (x), 3200 deep (z), 1600 tall), the river across its middle (east to
// west, 600 wide: z -300 to 300 - dark, still, misty; swum in: it's a Pool - see zero.core.Room's builtins), a bank either
// side (their tops at y -650, 150 off the cavern floor; the river's surface 20 below them)
// - the near bank (north, -z): cold gray stone, boulders, a few pale dead trees; a wooden dock out into the river, the
//   ferryman's boat moored at its end (a punt - stand in it - a pole, a lantern), a sign on a post: the fare
// - the far bank (south, +z): hell - rust-red rock, black spires (some hanging from the roof), lava pools (hot - a Pool
//   too: lava), fire pits, red light from below, smoke
// lights: a dim, cold ambient; a pale blue over the near bank, the ferry's lantern; deep red ones over the far bank (and
// each lava pool's own glow). north is -z (see worlds)
environments.one.styx = (function() {
	const P = Math.PI, P2 = P / 2, FL = -800, TOP = -650, RIVER = TOP - 20,
		NEAR = { color: 0x8a9096 }, // (cold gray - tinting the stone)
		FAR = { color: 0xb8523a, emissive: 0x1c0602 }, // (rust red - warm even in the dark)
		// a spire (a stala - a cone): its base on the far bank (or, hanging, on the roof), r its radius, h its height
		spire = (x, z, r, h, hanging) => ({
			coneGeometry: r,
			geomult: h / r, // (its height: r * geomult - see Thing)
			position: [x, hanging ? 800 - h / 2 : TOP + h / 2, z],
			rotation: hanging ? [P, 0, 0] : [0, (x * 7 % 3), 0],
			material: { color: 0x3a1a12, emissive: 0x2a0800, shininess: 30, specular: 0x601808 } // (embers in the cracks)
		}),
		// a lava pool, sunk in the far bank: its surface just over the bank's top
		lava = (name, x, z, w, d) => ({
			name: name,
			kind: "elemental",
			thing: "Pool",
			lava: true,
			fog: false, // (its smoke's enough)
			glowDistance: 650, // (its glow: just round it - not the whole cavern)
			material: { emissive: 0xa02800 }, // (molten: its own light)
			plane: [w, d, Math.round(w / 50), Math.round(d / 50)],
			position: [x, TOP + 1.5, z],
			rotation: [-P2, 0, 0]
		}),
		fire = (name, x, z, size) => ({ // (a fire pit: flames, sparks, smoke, its own light)
			name: name,
			kind: "elight",
			thing: "Fire",
			style: "campfire",
			flameGlow: true,
			moths: false, // (not here)
			position: [x, TOP, z],
			scale: [size, size, size]
		}),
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
		});
	return {
		matcat: "Phong",
		boxGeometry: [4000, 1600, 3200],
		texture: "/maps/one/rock2.jpg",
		material: { side: THREE.BackSide, color: 0x3a3a40 }, // (the cavern: dark stone, all round)
		lights: [{
			variety: "ambient",
			color: 0x8090a8,
			intensity: 0.38
		}, { // the near bank: pale, cold
			variety: "point",
			color: 0x9fb4d8,
			intensity: 0.9,
			distance: 1700,
			position: [-300, -300, -1100]
		}, { // the far bank: red, low, from the lava
			variety: "point",
			color: 0xff3a10,
			intensity: 1.6,
			distance: 1350,
			position: [-700, -520, 1450]
		}, {
			variety: "point",
			color: 0xff5a18,
			intensity: 1.4,
			distance: 1300,
			position: [900, -520, 1450]
		}, { // the river: a faint green, from nowhere
			variety: "point",
			color: 0x6a9a80,
			intensity: 0.6,
			distance: 1400,
			position: [0, -450, 0]
		}],
		obstacle: {
			texture: "/maps/one/rock3.jpg",
			parts: [{ // the near bank
				position: [0, (FL + TOP) / 2, -950],
				dimensions: [4000, TOP - FL, 1300],
				material: NEAR
			}, { // the far bank
				texture: "/maps/one/rock5.jpg",
				position: [0, (FL + TOP) / 2, 950],
				dimensions: [4000, TOP - FL, 1300],
				material: FAR
			}, { // the riverbed (the river's floor - under its dark water)
				texture: "/maps/one/rock4.jpg",
				position: [0, FL + 40, 0],
				dimensions: [4000, 80, 600],
				material: { color: 0x202826 }
			}, { // the dock: out from the near bank, x -500 (its deck at the bank's top)
				texture: "/maps/one/hardwood.jpg",
				position: [-500, TOP - 5, -260],
				dimensions: [110, 10, 180],
				material: { color: 0x6a5440 }
			}, { // ... its posts, down into the water
				texture: "/maps/one/hardwood.jpg",
				position: [-550, (FL + TOP) / 2, -175],
				dimensions: [10, TOP - FL + 30, 10],
				material: { color: 0x4a3a2c }
			}, {
				texture: "/maps/one/hardwood.jpg",
				position: [-450, (FL + TOP) / 2, -175],
				dimensions: [10, TOP - FL + 30, 10],
				material: { color: 0x4a3a2c }
			}, { // the ferryman's boat: a long, low punt, moored along the dock's end (stand in it: its floor's a surface)
				texture: "/maps/one/hardwood.jpg",
				position: [-500, RIVER + 2, -120],
				dimensions: [260, 8, 70],
				material: { color: 0x3a2e24 }
			}, {
				texture: "/maps/one/hardwood.jpg",
				position: [-500, RIVER + 14, -86],
				dimensions: [260, 24, 4],
				material: { color: 0x2e241c }
			}, {
				texture: "/maps/one/hardwood.jpg",
				position: [-500, RIVER + 14, -154],
				dimensions: [260, 24, 4],
				material: { color: 0x2e241c }
			}, {
				texture: "/maps/one/hardwood.jpg",
				position: [-630, RIVER + 18, -120],
				dimensions: [4, 30, 70],
				material: { color: 0x2e241c }
			}, {
				texture: "/maps/one/hardwood.jpg",
				position: [-370, RIVER + 18, -120],
				dimensions: [4, 30, 70],
				material: { color: 0x2e241c }
			}, { // the fare's post, at the dock's foot
				texture: "/maps/one/hardwood.jpg",
				position: [-600, TOP + 80, -360],
				dimensions: [8, 160, 8],
				material: { color: 0x4a3a2c }
			}]
		},
		boulder: {
			texture: "/maps/one/rock3.jpg",
			parts: [{ // the near bank: a few, gray
				sphereGeometry: 40,
				position: [600, TOP + 20, -700],
				scale: [1.6, 1, 1.2],
				material: NEAR
			}, {
				sphereGeometry: 30,
				position: [700, TOP + 15, -560],
				material: NEAR
			}, {
				sphereGeometry: 55,
				position: [-1300, TOP + 25, -900],
				scale: [1.4, 0.9, 1],
				material: NEAR
			}, {
				sphereGeometry: 25,
				position: [-200, TOP + 10, -1250],
				material: NEAR
			}]
		},
		stala: {
			texture: "/maps/one/rock6.jpg",
			parts: [
				spire(-1500, 1100, 70, 520), spire(-1350, 1250, 40, 300), spire(-300, 1300, 90, 680), spire(-150, 1180, 35, 260),
				spire(1100, 1250, 80, 600), spire(1300, 1050, 45, 340), spire(1650, 700, 60, 420), spire(400, 700, 30, 200),
				spire(-900, 600, 25, 160), spire(-200, 1000, 120, 500, true), spire(800, 1200, 90, 420, true),
				spire(-1200, 900, 70, 360, true), spire(1500, 400, 50, 300, true)
			]
		},
		objects: [{ // (built in - see zero.core.Room's builtins)
			name: "styx", // the river: dark, still, misty - no fish (but...)
			kind: "elemental",
			thing: "Pool",
			plane: [4000, 600, 80, 12],
			position: [0, RIVER, 0],
			rotation: [-P2, 0, 0],
			amplitude: 1.2,
			watermat: false,
			creatures: false,
			bubbles: false,
			material: { color: 0x1a2622, transparent: true, opacity: 0.9, shininess: 120, specular: 0x334a40 }
		},
		lava("lava0", -800, 1000, 500, 300), lava("lava1", 700, 1150, 380, 260), lava("lava2", 200, 550, 260, 160),
		tree("tree0", 900, -1000, 260, 0.12), tree("tree1", -1000, -600, 200, -0.18), tree("tree2", 1500, -500, 300, 0.08),
		fire("pit0", -400, 600, 2), fire("pit1", 1200, 600, 2), fire("pit2", -1600, 700, 1.6), fire("pit3", 400, 1000, 2.2), {
			name: "lantern", // the ferry's - a lamp on a pole, at its bow
			thing: "Thing",
			cylinderGeometry: [1.2, 1.2, 150, 8],
			position: [-390, RIVER + 80, -120],
			material: { color: 0x2e241c },
			parts: [{
				name: "lamp",
				cylinderGeometry: [4, 5, 10, 8],
				position: [0, 78, 0],
				material: { color: 0xffc070, emissive: 0xc07020 }
			}]
		}],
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
					position: [-600, TOP + 130, -364], // (the post's north face)
					rotation: [0, P, 0]
				}]
			}
		}
	};
})();
