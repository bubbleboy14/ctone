// character presets: whole looks and temperaments, applied to a character from the base menu (see
// vu.base.preset()) - which copies whichever blocks are picked into it, to tweak from there. all
// blocks are optional (what a preset leaves out is left alone):
//   morphs: head morphs (any other animal's are zeroed - see animals)
//   bodymorphs: likewise, the body's
//   skin: the head's color (multiplies its texture)
//   eyes: their color - brown (as they start), dark, hazel, blue, green, gray, amber, violet, red, gold, void (black, an ember's glint: maps/one/eye_*.jpg)
//   face: the head's own texture, instead of its skin (eg a skull: maps/one/skull.jpg - see harness/morphs/skull.py)
//   fur: the head's (zero.core.fur's opts - length 0 for none)
//   outfit: what it wears - see zero.core.outfit, templates.one.outfit (puts the body on its "default" uv map)
//   texture: the body's own, instead of an outfit - on its "legacy" uv map
//   bodyfur: the body's, where it's bare - true for like the head's, or zero.core.fur's opts (length 0 for none)
//   hair, beard, tail: a zero.base.body[kind] variety ("bald" for none) - or { variety, color, and opts over the
//     variety's: eg strand }
//   wings: likewise (a zero.base.body.wings variety) - left out, another preset's come off
//   voice
//   mood: its default one (and default vibe)
//   vibes: more of them, by name
//   size: the default mod - eg { body: { scale: { height, width, depth } } }
//   gear: worn and held - { worn: { spine: { neck: key } } }, with procedural keys (eg "procedural.worn_neck.collar" -
//     or on a side, "procedural.worn_shoulder.spikes.left": see zero.core.Body.gear())
// variance: anything (a whole block, or any value in one) may be a spec instead, rolled each time it's applied (see
// vu.base._.roll()):
//   { $pick: [a, b, ...], $weights: [3, 1, ...] }: one of them (weights optional: eg the first three times as often)
//   { $chance: 0.3, $value: v, $else: w }: v, that often - or else w (no $else: left out - eg wings, so they come off)
//   { $range: [lo, hi] }: a number between
//   { $color: [c1, c2] }: a color between
//   any of them with $as: "name" - each with that name comes out the same way (eg fur and tail the same color)
templates.one.person = {
	cat: {
		morphs: { cat: 1 },
		eyes: { $pick: ["amber", "green", "gold"] },
		bodymorphs: { buff: 0, chubby: 0 }, // (in case it was a bulldog or a pig)
		fur: { length: 1, density: 300, color: { $pick: [0xc98a4b, 0x8c8c90, 0x2e2a28, 0xe8dcc2, 0x8a6a48], $as: "coat" } },
		hair: "bald",
		beard: "whiskers",
		tail: {
			variety: "cat",
			color: { $pick: [0xc98a4b, 0x8c8c90, 0x2e2a28, 0xe8dcc2, 0x8a6a48], $as: "coat" },
			strand: {
				length: 4,
				segments: 12,
				taper: [0.93, 0.95, 0.93],
				fur: { length: 1.5, part: [0, -100, 0], droop: 0 }
			}
		},
		outfit: { bottom: { style: "shorts", color: 0x7c2f3c, color2: 0xe8c98a } },
		bodyfur: true,
		voice: "af_nicole",
		mood: { // aloof, nosy, unimpressed
			mad: 0,
			happy: 0.2,
			sad: 0,
			ego: 0.9,
			pitch: 0.75,
			rate: 0.25,
			energy: 0.3,
			suspicion: 0.8,
			curiosity: 0.9
		},
		vibes: {
			playful: { happy: 0.8, energy: 1, curiosity: 1, suspicion: 0.2 },
			hunting: { mad: 0.2, happy: 0, energy: 0.8, curiosity: 1, suspicion: 1 },
			sleepy: { happy: 0.4, energy: 0.1, rate: 0, curiosity: 0.1, suspicion: 0.1 }
		},
		size: { body: { scale: { width: { $range: [0.836, 0.924], $as: "build" }, height: { $range: [0.855, 0.945] }, depth: { $range: [0.836, 0.924], $as: "build" } } } },
		gear: { worn: { spine: { neck: { $chance: 0.6, $value: "procedural.worn_neck.collar", $else: null } } } }
	},
	bulldog: {
		morphs: { bulldog: 1 },
		bodymorphs: { buff: 1, chubby: 0 },
		fur: { length: 0.2, density: 450, color: { $pick: [0xc49a70, 0x6e5440, 0xeae4da], $as: "coat" }, root: 0.65 }, // (short: so its wrinkles show)
		hair: "bald",
		beard: "bald",
		tail: { // just a stub
			variety: "dog",
			color: { $pick: [0xc49a70, 0x6e5440, 0xeae4da], $as: "coat" },
			strand: {
				girth: 4,
				length: 3,
				segments: 3,
				fur: { length: 0.6, part: [0, -100, 0], droop: 0 }
			}
		},
		outfit: { // a boxer, what else
			top: { style: "tank", color: 0xf0ece4, color2: 0xa82626 },
			bottom: { style: "shorts", color: 0xa82626, color2: 0xf2e6c8 },
			gloves: { style: "wraps", color: 0xf0ece4 }
		},
		bodyfur: true,
		voice: "am_onyx",
		mood: { // gruff, stubborn - and a softy
			mad: 0.35,
			happy: 0.3,
			sad: 0.1,
			ego: 0.7,
			pitch: 0,
			rate: 0.25,
			energy: 0.35,
			suspicion: 0.6,
			curiosity: 0.4
		},
		vibes: {
			guarding: { mad: 0.8, happy: 0, ego: 1, energy: 0.7, suspicion: 1 },
			slobbery: { mad: 0, happy: 1, energy: 0.9, suspicion: 0, curiosity: 0.8 },
			napping: { mad: 0, happy: 0.3, energy: 0.05, rate: 0, curiosity: 0 }
		},
		size: { body: { scale: { width: { $range: [1.092, 1.208], $as: "build" }, height: { $range: [0.836, 0.924] }, depth: { $range: [1.092, 1.208], $as: "build" } } } },
		gear: { worn: { spine: { neck: { $pick: ["procedural.worn_neck.spikecollar", "procedural.worn_neck.collar"], $weights: [3, 1] } } } }
	},
	pig: {
		morphs: { pig: 1 },
		bodymorphs: { buff: 0, chubby: 1 },
		skin: { $color: [0xffc4c4, 0xf29aa4], $as: "pink" },
		fur: { length: 0 },
		hair: "bald",
		beard: "bald",
		tail: {
			variety: "pig",
			color: { $color: [0xf0aab0, 0xe08890], $as: "pink" },
			position: [0, 1, -13], // (rooted in its chubby behind)
			offx: -2.7, // (starts downward, so that the curl comes around outside of the body)
			strand: {
				geokind: "sphereGeometry",
				length: 1.5,
				yoff: 1.5,
				segments: 18,
				flex: 0.1,
				curl: [0.5, 0.25],
				taper: [0.95, 0.95, 0.95]
			}
		},
		outfit: {
			top: { style: "tee", color: 0xf0d9a8, color2: 0xb0443c, pattern: "stripes" },
			bottom: { style: "jeans", color: 0x4c6da0, color2: 0xd89a4c }
		},
		bodyfur: { length: 0 },
		voice: "am_puck",
		mood: { // jolly, hungry, unbothered
			mad: 0,
			happy: 0.8,
			sad: 0,
			ego: 0.4,
			pitch: 0.5,
			rate: 0.5,
			energy: 0.45,
			suspicion: 0.1,
			curiosity: 0.6
		},
		vibes: {
			hungry: { happy: 0.6, energy: 0.8, curiosity: 1 },
			wallowing: { happy: 1, energy: 0.1, rate: 0, curiosity: 0.1 },
			squealing: { mad: 0.6, happy: 0, energy: 1, pitch: 1, rate: 1, suspicion: 0.9 }
		},
		size: { body: { scale: { width: { $range: [1.026, 1.134], $as: "build" }, height: { $range: [0.874, 0.966] }, depth: { $range: [1.026, 1.134], $as: "build" } } } },
		gear: { worn: { spine: { neck: null } } } // (no collars on pigs)
	},
	bunny: {
		morphs: { bunny: 1 },
		bodymorphs: { buff: 0, chubby: 0 },
		fur: { length: 1.2, density: 300, color: { $pick: [0xf2eee8, 0x9a7656, 0x9a9898, 0x302c2a], $as: "coat" }, root: 0.75 },
		hair: "bald",
		beard: "whiskers",
		tail: { // a puff
			variety: "bunny",
			color: { $pick: [0xf2eee8, 0x9a7656, 0x9a9898, 0x302c2a], $as: "coat" },
			strand: {
				geokind: "sphereGeometry",
				length: 4,
				yoff: 1,
				sphereSegs: 12,
				fur: { length: 2.5, root: 0.75, part: [0, -100, 0], droop: 0, comb: 0.3 }
			}
		},
		outfit: { bottom: { style: "trousers", color: 0x23232c, color2: 0x101014 } }, // (to go with the bowtie)
		bodyfur: true,
		voice: "af_sky",
		mood: { // skittish, sweet, quick
			mad: 0,
			happy: 0.6,
			sad: 0,
			ego: 0.2,
			pitch: 1,
			rate: 0.75,
			energy: 0.85,
			suspicion: 0.7,
			curiosity: 0.8
		},
		vibes: {
			binky: { happy: 1, energy: 1, suspicion: 0, curiosity: 1 }, // (a bunny's happy leap)
			startled: { happy: 0, energy: 1, suspicion: 1, curiosity: 0.5 },
			nibbling: { happy: 0.7, energy: 0.3, suspicion: 0.4, curiosity: 0.3 }
		},
		size: { body: { scale: { width: { $range: [0.76, 0.84], $as: "build" }, height: { $range: [0.76, 0.84] }, depth: { $range: [0.76, 0.84], $as: "build" } } } },
		gear: { worn: { spine: { neck: { $chance: 0.7, $value: "procedural.worn_neck.bowtie", $else: null } } } }
	},
	bat: { // (a person-sized one)
		morphs: { bat: 1 },
		bodymorphs: { buff: 0, chubby: 0 },
		skin: 0x8a625c,
		fur: { length: 0.8, density: 320, color: { $color: [0x6a5040, 0x2a2224] } },
		hair: "bald",
		beard: "bald",
		tail: "bald",
		wings: { variety: "bat", color: { $color: [0x4a2a2e, 0x1e1416] }, size: { $range: [1.1, 1.4] } },
		outfit: { bottom: { style: "trousers", color: 0x2a2230, color2: 0x14101a } },
		bodyfur: true,
		voice: "am_echo",
		mood: { // nocturnal, dramatic, a good listener
			mad: 0.1,
			happy: 0.4,
			sad: 0.1,
			ego: 0.5,
			pitch: 0.9,
			rate: 0.6,
			energy: 0.6,
			suspicion: 0.5,
			curiosity: 0.9
		},
		vibes: {
			echolocating: { happy: 0.2, pitch: 1, energy: 0.7, curiosity: 1, suspicion: 0.6 },
			swooping: { mad: 0.3, happy: 0.8, ego: 0.9, energy: 1, rate: 0.9 },
			roosting: { happy: 0.4, energy: 0.05, rate: 0, curiosity: 0.1, suspicion: 0.2 }
		},
		size: { body: { scale: { width: { $range: [0.836, 0.924], $as: "build" }, height: { $range: [0.836, 0.924] }, depth: { $range: [0.836, 0.924], $as: "build" } } } },
		gear: { worn: { spine: { head: null, neck: null } } }
	},
	devil: {
		morphs: { devil: 1 }, // (horns and all)
		eyes: "red",
		bodymorphs: { buff: 0, chubby: 0 },
		skin: { $color: [0xe03020, 0x901410], $as: "red" },
		fur: { map: "/maps/one/horns.png", length: 0.0001, lift: 0, layers: 1, least: 1, color: 0x2a1c1a, root: 1 }, // (just a dark coat on the horns)
		hair: "bald",
		beard: { variety: "goatee", color: 0x140c0c },
		tail: { variety: "devil", color: { $color: [0xc01c14, 0x780c0a], $as: "red" } },
		wings: { $chance: 0.75, $value: { variety: "bat", color: 0x5c100c, size: { $range: [1, 1.3] } } }, // (left out, they come off)
		outfit: {
			top: { style: "shirt", color: 0x1c1618, color2: 0xc02418 },
			bottom: { style: "trousers", color: 0x5a1014, color2: 0x120c0c },
			shoes: { style: "shoes", color: 0x1c1416, color2: 0xa01c14 }
		},
		bodyfur: { length: 0 },
		voice: "bm_lewis",
		mood: { // suave, scheming, pleased with himself
			mad: 0.2,
			happy: 0.5,
			sad: 0,
			ego: 1,
			pitch: 0,
			rate: 0.25,
			energy: 0.4,
			suspicion: 0.5,
			curiosity: 0.7
		},
		vibes: {
			tempting: { mad: 0, happy: 0.8, ego: 0.8, energy: 0.3, rate: 0.1, curiosity: 1 },
			wrathful: { mad: 1, happy: 0, ego: 1, energy: 1, rate: 0.7, suspicion: 0.8 },
			gloating: { mad: 0.1, happy: 1, ego: 1, energy: 0.6, suspicion: 0 }
		},
		size: { body: { scale: { width: { $range: [0.95, 1.05], $as: "build" }, height: { $range: [1.007, 1.113] }, depth: { $range: [0.95, 1.05], $as: "build" } } } },
		gear: {
			worn: { spine: { head: null, neck: null } }, // (no hats: the horns would go through)
			held: { right: { $pick: ["procedural.held.pitchfork", "procedural.held.torch"], $weights: [3, 1] } }
		}
	},
	goblin: { // small, green, up to something
		morphs: { goblin: 1 },
		eyes: { $pick: ["gold", "amber"] },
		bodymorphs: { buff: 0, chubby: 0 },
		skin: { $color: [0x7ac040, 0x4a9a50] },
		fur: { length: 0 },
		hair: "bald",
		beard: "bald",
		tail: "bald",
		outfit: {
			top: { style: "tunic", color: 0x7a6240, color2: 0x3c2a1a },
			gloves: { style: "wraps", color: 0x9a8a66 }
		},
		bodyfur: { length: 0 },
		voice: "bm_fable",
		mood: { // greedy, jumpy, delighted by trouble
			mad: 0.2,
			happy: 0.6,
			sad: 0,
			ego: 0.4,
			pitch: 1,
			rate: 0.8,
			energy: 0.9,
			suspicion: 0.9,
			curiosity: 1
		},
		vibes: {
			sneaking: { happy: 0.3, energy: 0.4, rate: 0.2, suspicion: 1, curiosity: 1 },
			cackling: { mad: 0.2, happy: 1, ego: 0.8, energy: 1, rate: 1 },
			cowering: { mad: 0, happy: 0, sad: 0.6, ego: 0, energy: 0.7, suspicion: 1, curiosity: 0 }
		},
		size: { body: { scale: { width: { $range: [0.741, 0.819], $as: "build" }, height: { $range: [0.665, 0.735] }, depth: { $range: [0.741, 0.819], $as: "build" } } } },
		gear: {
			worn: { spine: { neck: null } },
			held: { right: { $pick: ["procedural.held.dagger", "procedural.held.dagger", "procedural.held.mallet", "procedural.held.torch", "procedural.held.key", "procedural.held.screwdriver", "procedural.held.wrench"] } }
		}
	},
	orc: { // big, green, not up for discussion
		morphs: { orc: 1 },
		bodymorphs: { buff: 1, chubby: 0 },
		skin: { $color: [0x7aa04a, 0x5a7a56] },
		fur: { length: 0 },
		hair: { variety: "warhawk", color: 0x1c1512 },
		beard: "tusks",
		tail: "bald",
		outfit: { // (nothing in the way of the pauldrons)
			bottom: { style: "trousers", color: 0x4a3626, color2: 0x1f1712 },
			shoes: { style: "boots", color: 0x3a2a20, color2: 0x1a1411 },
			gloves: { style: "wraps", color: 0x6e5a42 }
		},
		bodyfur: { length: 0 },
		voice: "am_adam",
		mood: { // blunt, proud, quick to anger
			mad: 0.6,
			happy: 0.1,
			sad: 0,
			ego: 0.9,
			pitch: 0,
			rate: 0.2,
			energy: 0.6,
			suspicion: 0.6,
			curiosity: 0.1
		},
		vibes: {
			warpath: { mad: 1, happy: 0.2, ego: 1, energy: 1, rate: 0.6 },
			feasting: { mad: 0, happy: 1, energy: 0.7, suspicion: 0.1 },
			brooding: { mad: 0.5, happy: 0, sad: 0.3, energy: 0.1, rate: 0, suspicion: 0.8 }
		},
		size: { body: { scale: { width: { $range: [1.159, 1.281], $as: "build" }, height: { $range: [1.064, 1.176] }, depth: { $range: [1.159, 1.281], $as: "build" } } } },
		gear: {
			worn: {
				spine: { neck: "procedural.worn_neck.spikecollar" },
				left: { arm: { shoulder: { $chance: 0.7, $value: "procedural.worn_shoulder.pauldron.left", $else: null, $as: "pauldrons" } } },
				right: { arm: { shoulder: { $chance: 0.7, $value: "procedural.worn_shoulder.pauldron.right", $else: null, $as: "pauldrons" } } }
			},
			held: { right: { $pick: ["procedural.held.battleaxe", "procedural.held.battleaxe", "procedural.held.warhammer", "procedural.held.club", "procedural.held.mallet"] } }
		}
	},
	elf: { // tall, slender, has seen centuries of this
		morphs: { elf: 1 },
		eyes: { $pick: ["green", "blue", "gray"] },
		bodymorphs: { buff: 0, chubby: 0 },
		skin: 0xffece0,
		fur: { length: 0 },
		hair: { variety: "longhair", color: { $pick: [0xc4a468, 0xd8d8dc, 0x8a3c1c, 0x1c1618] } },
		beard: "bald",
		tail: "bald",
		outfit: {
			top: { style: "tunic", color: 0x4d7358, color2: 0xb79a5a },
			bottom: { style: "leggings", color: 0xcfc6b0, color2: 0x8a7a58 },
			shoes: { style: "boots", color: 0x77583a, color2: 0x4a3522 }
		},
		bodyfur: { length: 0 },
		voice: "bf_emma",
		mood: { // serene, wry, a little superior
			mad: 0,
			happy: 0.4,
			sad: 0.2,
			ego: 0.8,
			pitch: 0.5,
			rate: 0.2,
			energy: 0.4,
			suspicion: 0.4,
			curiosity: 0.6
		},
		vibes: {
			stargazing: { happy: 0.6, sad: 0.3, energy: 0.1, rate: 0, curiosity: 0.9, suspicion: 0 },
			vigilant: { mad: 0.2, happy: 0, energy: 0.7, rate: 0.5, curiosity: 0.8, suspicion: 1 },
			disdainful: { mad: 0.4, happy: 0, ego: 1, energy: 0.2, curiosity: 0 }
		},
		size: { body: { scale: { width: { $range: [0.893, 0.987], $as: "build" }, height: { $range: [1.045, 1.155] }, depth: { $range: [0.893, 0.987], $as: "build" } } } },
		gear: {
			worn: { spine: { head: { $chance: 0.75, $value: "procedural.worn_head.circlet", $else: null }, neck: null } },
			held: { right: { $pick: ["procedural.held.longbow", "procedural.held.kingsfoil", "procedural.held.torch"], $weights: [4, 1, 1] } }
		}
	},
	dwarf: { // short, stout, mostly beard
		morphs: { dwarf: 1 },
		bodymorphs: { buff: 1, chubby: 0.4 },
		skin: 0xffc9ae,
		fur: { length: 0 },
		hair: { variety: "longhair", color: { $pick: [0x9a3d14, 0x5a3820, 0x1e1a18, 0x8a8682, 0xe8e4de], $as: "beard" }, fur: { length: 2 } },
		beard: { variety: "dwarven", color: { $pick: [0x9a3d14, 0x5a3820, 0x1e1a18, 0x8a8682, 0xe8e4de], $as: "beard" } },
		tail: "bald",
		outfit: {
			top: { style: "tunic", color: 0x7c2c24, color2: 0x4a3018 },
			bottom: { style: "trousers", color: 0x4c4236, color2: 0x2a2018 },
			shoes: { style: "boots", color: 0x4a3222, color2: 0x221812 },
			gloves: { style: "gloves", color: 0x5c4028, color2: 0x33241a }
		},
		bodyfur: { length: 0 },
		voice: "bm_george",
		mood: { // gruff, loyal, holds a grudge
			mad: 0.4,
			happy: 0.4,
			sad: 0,
			ego: 0.8,
			pitch: 0,
			rate: 0.4,
			energy: 0.6,
			suspicion: 0.7,
			curiosity: 0.3
		},
		vibes: {
			carousing: { mad: 0, happy: 1, ego: 0.9, energy: 1, rate: 0.7, suspicion: 0 },
			prospecting: { mad: 0, happy: 0.5, energy: 0.6, curiosity: 1, suspicion: 0.4 },
			grudging: { mad: 0.9, happy: 0, sad: 0.2, ego: 1, energy: 0.5, suspicion: 1 }
		},
		size: { body: { scale: { width: { $range: [0.969, 1.071], $as: "build" }, height: { $range: [0.741, 0.819] }, depth: { $range: [0.969, 1.071], $as: "build" } } } },
		gear: {
			worn: { spine: { head: { $chance: 0.7, $value: "procedural.worn_head.dwarfhelm", $else: null }, neck: null } },
			held: { right: { $pick: ["procedural.held.warhammer", "procedural.held.warhammer", "procedural.held.battleaxe", "procedural.held.mallet", "procedural.held.torch"] } }
		}
	},
	hobbit: { // small, merry, wondering about lunch
		morphs: { hobbit: 1 },
		bodymorphs: { buff: 0, chubby: 0.5 },
		skin: 0xffe2cc,
		fur: { length: 0 },
		hair: { variety: "mop", color: { $pick: [0x6b3f1d, 0x8a4a24, 0xb8905a, 0x2a1e18] } },
		beard: "bald",
		tail: "bald",
		outfit: { // (breeches - and never any shoes)
			top: { style: "shirt", color: 0xf0e6cc, color2: 0x8a6a3a },
			bottom: { style: "shorts", color: 0x5f6b3a, color2: 0x4c562e }
		},
		bodyfur: { length: 0 },
		voice: "bm_daniel",
		mood: { // cheerful, homely, braver than expected
			mad: 0,
			happy: 0.9,
			sad: 0,
			ego: 0.2,
			pitch: 0.7,
			rate: 0.5,
			energy: 0.5,
			suspicion: 0.2,
			curiosity: 0.7
		},
		vibes: {
			"second breakfast": { happy: 1, energy: 0.7, curiosity: 0.8, suspicion: 0 },
			homesick: { happy: 0.1, sad: 0.8, energy: 0.2, rate: 0.2, curiosity: 0.1 },
			plucky: { mad: 0.4, happy: 0.3, ego: 0.6, energy: 1, suspicion: 0.5 }
		},
		size: { body: { scale: { width: { $range: [0.741, 0.819], $as: "build" }, height: { $range: [0.627, 0.693] }, depth: { $range: [0.741, 0.819], $as: "build" } } } },
		gear: {
			worn: {
				spine: { head: null, neck: null },
				left: { leg: { ankle: "procedural.worn_ankle.hobbitfoot.left" } }, // (big and hairy)
				right: { leg: { ankle: "procedural.worn_ankle.hobbitfoot.right" } }
			},
			held: { right: { $pick: ["procedural.held.fryingpan", "procedural.held.fryingpan", "procedural.held.candle", "procedural.held.bouquet", "procedural.held.key"] } }
		}
	},
	troll: { // enormous, slow, hungry
		morphs: { troll: 1 },
		bodymorphs: { buff: 1, chubby: 0.6 },
		skin: { $color: [0x86a070, 0x8a8c88] },
		fur: { length: 0 },
		hair: { variety: "mop", color: 0x3a3f26, fur: { length: 3.4, density: 90, curl: 0, sparse: true } }, // (more moss than hair)
		beard: "bald",
		tail: "bald",
		outfit: {
			bottom: { style: "shorts", color: 0x5a4a34, color2: 0x3c3022 },
			gloves: { style: "wraps", color: 0x7a6c50 }
		},
		bodyfur: { length: 0 },
		voice: "am_eric",
		mood: { // dim, grumpy, easily distracted
			mad: 0.4,
			happy: 0.2,
			sad: 0.1,
			ego: 0.5,
			pitch: 0,
			rate: 0,
			energy: 0.2,
			suspicion: 0.4,
			curiosity: 0.3
		},
		vibes: {
			smashing: { mad: 1, happy: 0.5, ego: 0.8, energy: 1, rate: 0.4 },
			"under the bridge": { mad: 0.3, happy: 0, energy: 0.1, rate: 0, suspicion: 1 },
			befuddled: { mad: 0, happy: 0.3, ego: 0.1, energy: 0.2, rate: 0, curiosity: 1, suspicion: 0.2 }
		},
		size: { body: { scale: { width: { $range: [1.33, 1.47], $as: "build" }, height: { $range: [1.254, 1.386] }, depth: { $range: [1.33, 1.47], $as: "build" } } } },
		gear: {
			worn: { spine: { head: null, neck: null } },
			held: { right: { $pick: ["procedural.held.club", "procedural.held.mallet"], $weights: [3, 1] } }
		}
	},
	skeleton: { // a skeleton: all bones, no worries - rattly, jaunty, a bit of a show-off
		morphs: { skull: 1, bony: 0.4 },
		face: "/maps/one/skull.jpg",
		eyes: { $pick: ["void", "dark"], $weights: [3, 1] },
		bodymorphs: { skeleton: 1, buff: 0, chubby: 0, curvy: 0 },
		skin: { $color: [0xffffff, 0xe0d6bc] }, // (bone - fresh, or old)
		fur: { length: 0 },
		hair: "bald",
		beard: "bald",
		tail: "bald",
		outfit: { skinmap: "skeleton" }, // (bones - and nothing else)
		bodyfur: { length: 0 },
		voice: "am_puck",
		mood: { // cheerful, restless, nosy
			mad: 0.05,
			happy: 0.6,
			sad: 0.05,
			ego: 0.5,
			pitch: 0.1,
			rate: 0.2,
			energy: 0.7,
			suspicion: 0.1,
			curiosity: 0.6
		},
		vibes: {
			rattling: { happy: 0.8, energy: 1, rate: 0.4, ego: 0.6 },
			spooky: { mad: 0.2, happy: 0.4, pitch: -0.2, rate: -0.2, energy: 0.5, suspicion: 0.5 },
			"funny bone": { happy: 1, ego: 0.8, energy: 0.8, curiosity: 0.4 }
		},
		size: { body: { scale: { width: { $range: [0.85, 0.92], $as: "build" }, height: { $range: [0.98, 1.06] }, depth: { $range: [0.85, 0.92], $as: "build" } } } },
		gear: {
			worn: { spine: { head: null, neck: null } },
			held: { right: null, left: null }
		}
	},
	vlad: { // a classic count: old-world charm, a velvet voice, and a very long memory
		morphs: { vlad: 1 },
		eyes: "red",
		bodymorphs: { buff: 0, chubby: 0 },
		skin: 0xf2ece8, // (pale)
		fur: { length: 0 },
		hair: { variety: "slick", color: { $pick: [0x0e0d12, 0xc8c8cc], $weights: [4, 1] } },
		beard: "fangs",
		tail: "bald",
		wings: { $chance: 0.3, $value: { variety: "bat", color: 0x141216, size: 1.2 } }, // (left out, they come off)
		outfit: {
			skin: 0xf2ece8,
			top: { style: "shirt", color: 0x18161c, color2: 0xe8e4dc },
			bottom: { style: "trousers", color: 0x141218, color2: 0x0c0a0e },
			shoes: { style: "shoes", color: 0x101012, color2: 0x08080a },
			gloves: { style: "gloves", color: 0xf0ece4, color2: 0xd8d2c6 }
		},
		bodyfur: { length: 0 },
		voice: "bm_george",
		mood: { // courtly, cold, hungry under it all
			mad: 0.15,
			happy: 0.35,
			sad: 0.2,
			ego: 0.9,
			pitch: 0,
			rate: 0.15,
			energy: 0.35,
			suspicion: 0.6,
			curiosity: 0.6
		},
		vibes: {
			welcoming: { mad: 0, happy: 0.7, ego: 0.8, energy: 0.3, rate: 0.1, suspicion: 0.2, curiosity: 0.8 },
			thirsting: { mad: 0.6, happy: 0.2, ego: 1, energy: 0.8, rate: 0.3, suspicion: 0.4, curiosity: 1 },
			brooding: { mad: 0.2, happy: 0, sad: 0.7, energy: 0.1, rate: 0, curiosity: 0.1 }
		},
		size: { body: { scale: { width: { $range: [0.921, 1.018], $as: "build" }, height: { $range: [1.007, 1.113] }, depth: { $range: [0.921, 1.018], $as: "build" } } } },
		gear: {
			worn: { spine: { head: null, neck: "procedural.worn_neck.vampcloak" } },
			held: { right: { $chance: 0.25, $value: "procedural.held.candle", $else: null } }
		}
	},
	orloc: { // a classic nosferatu: gaunt, bald, ratlike - and patient
		morphs: { orloc: 1 },
		eyes: "dark",
		bodymorphs: { buff: 0, chubby: 0 },
		skin: { $color: [0xe4e0d0, 0xc4c8a8] }, // (corpse-pale, a little green)
		fur: { length: 0 },
		hair: "bald",
		beard: "ratfangs",
		tail: "bald",
		outfit: {
			skin: 0xd8d6c4,
			top: { style: "jacket", color: 0x1a1a1c, color2: 0x2a2a2e },
			bottom: { style: "trousers", color: 0x161618, color2: 0x0c0c0e },
			shoes: { style: "boots", color: 0x121214, color2: 0x0a0a0a },
			gloves: { style: "gloves", color: 0xd8d6c4, color2: 0xc8c4b0 } // (bare-looking: long, pale fingers)
		},
		bodyfur: { length: 0 },
		voice: "am_onyx",
		mood: { // silent, creeping, uncanny
			mad: 0.3,
			happy: 0.05,
			sad: 0.3,
			ego: 0.4,
			pitch: 0,
			rate: 0,
			energy: 0.15,
			suspicion: 0.8,
			curiosity: 0.5
		},
		vibes: {
			creeping: { mad: 0.2, happy: 0, energy: 0.2, rate: 0, suspicion: 1, curiosity: 0.7 },
			plaguebearing: { mad: 0.6, happy: 0.3, ego: 0.8, energy: 0.5, rate: 0.2, curiosity: 0.3 },
			"in the coffin": { mad: 0, happy: 0, sad: 0.4, energy: 0, rate: 0, curiosity: 0 }
		},
		size: { body: { scale: { width: { $range: [0.817, 0.903], $as: "build" }, height: { $range: [1.026, 1.134] }, depth: { $range: [0.817, 0.903], $as: "build" } } } },
		gear: {
			worn: { spine: { head: null, neck: null } },
			held: { right: { $chance: 0.4, $value: "procedural.held.candle", $else: null } }
		}
	},
	eric: { // a grim reaper: hooded, robed, scythe in hand - and sometimes, the hourglass. not unkind about it
		morphs: { skull: 1, bony: 0.6, long: 0.4 }, // (a skull - see face)
		face: "/maps/one/skull.jpg", // (bone: sockets, a nasal cavity, teeth)
		eyes: "void", // (black - an ember's glint, deep in)
		bodymorphs: { skeleton: 1, buff: 0, chubby: 0, curvy: 0 }, // (bones, under the cloak)
		skin: { $color: [0xffffff, 0xe4ded0] }, // (over the face: bone - old, or older)
		fur: { length: 0 },
		hair: "bald",
		beard: "bald",
		tail: "bald",
		outfit: { skinmap: "skeleton" }, // (bones: bare - the cloak's enough)
		bodyfur: { length: 0 },
		voice: "bm_george",
		mood: { // patient, unhurried, inevitable - a little wry
			mad: 0,
			happy: 0.15,
			sad: 0.3,
			ego: 0.6,
			pitch: 0,
			rate: 0.1,
			energy: 0.2,
			suspicion: 0.3,
			curiosity: 0.35
		},
		vibes: {
			collecting: { mad: 0.1, happy: 0, sad: 0.2, ego: 0.8, energy: 0.4, rate: 0.1, curiosity: 0.1 },
			waiting: { happy: 0.1, sad: 0.3, energy: 0, rate: 0, curiosity: 0.2 },
			"off the clock": { happy: 0.6, sad: 0, ego: 0.3, energy: 0.5, rate: 0.4, curiosity: 0.8 }
		},
		size: { body: { scale: { width: { $range: [0.83, 0.9], $as: "build" }, height: { $range: [1.08, 1.16] }, depth: { $range: [0.83, 0.9], $as: "build" } } } },
		gear: {
			worn: { spine: { head: "procedural.worn_head.hood", neck: "procedural.worn_neck.reapercloak" } },
			held: {
				right: "procedural.held.scythe",
				left: { $chance: 0.5, $value: "procedural.held.hourglass", $else: null }
			}
		}
	},
	frank: { // a classic frankenstein's monster: huge, flat-headed, stitched together, bolts in the neck - gentle, lonely, afraid of fire
		morphs: { frank: 1, chiseled: 0.7, long: 0.35, bony: 0.3 }, // (flat-topped and boxy, a heavy brow, a long jaw)
		face: "/maps/one/frank.jpg", // (scars and stitches, heavy brows, shadowed eyes - see harness/morphs/frankface.py)
		eyes: { $pick: ["gray", "dark"], $weights: [2, 1] },
		bodymorphs: { buff: 0.6, chubby: 0, curvy: 0 },
		skin: { $color: [0x9cc4a4, 0x86aa90], $as: "green" }, // (a gray-green - multiplied over the face's own)
		fur: { length: 0 },
		hair: { variety: "crewcut", color: 0x16130f }, // (cropped black, flat on top)
		beard: "bald",
		tail: "bald",
		outfit: { // a black suit, too small for him, and heavy boots
			skin: { $color: [0x9cc4a4, 0x86aa90], $as: "green" },
			top: { style: "jacket", color: 0x1e1d20, color2: 0x2c2a2e },
			bottom: { style: "trousers", color: 0x1a191c, color2: 0x101012 },
			shoes: { style: "boots", color: 0x121112, color2: 0x08080a }
		},
		bodyfur: { length: 0 },
		voice: "am_onyx",
		mood: { // slow, gentle, bewildered - and quick to frighten
			mad: 0.2,
			happy: 0.15,
			sad: 0.5,
			ego: 0.15,
			pitch: -0.1,
			rate: -0.2,
			energy: 0.25,
			suspicion: 0.4,
			curiosity: 0.6
		},
		vibes: {
			"fire bad": { mad: 0.9, happy: 0, sad: 0.2, ego: 0.5, energy: 1, rate: 0.2, suspicion: 1 },
			"friend good": { mad: 0, happy: 0.9, sad: 0, ego: 0.2, energy: 0.5, rate: -0.1, suspicion: 0, curiosity: 0.8 },
			lonely: { mad: 0, happy: 0, sad: 1, energy: 0.1, rate: -0.3, curiosity: 0.2 },
			"it's alive": { mad: 0.3, happy: 0.4, ego: 0.6, energy: 0.8, rate: 0, suspicion: 0.6, curiosity: 1 }
		},
		size: { body: { scale: { width: { $range: [1.14, 1.24], $as: "build" }, height: { $range: [1.2, 1.3] }, depth: { $range: [1.1, 1.2], $as: "build" } } } },
		gear: {
			worn: { spine: { head: null, neck: "procedural.worn_neck.bolts" } },
			held: { right: null, left: null }
		}
	},
	biff: { // (not an animal)
		morphs: { chiseled: 1 },
		bodymorphs: { buff: 1, chubby: 0 },
		fur: { length: 0 },
		hair: { variety: "crewcut", color: { $pick: [0x9a7440, 0x4a3020, 0x1a1614, 0xa8501c], $as: "hair" } },
		beard: { variety: "handlebar", color: { $pick: [0x9a7440, 0x4a3020, 0x1a1614, 0xa8501c], $as: "hair" } },
		tail: "bald",
		outfit: {
			top: { style: "tank", color: { $pick: [0xf2f2f2, 0x1c1c20, 0xc8302a, 0x3a66a8] }, color2: 0xd8d8d8 },
			bottom: { style: "jeans", color: 0x3f5f92, color2: 0xc98b45 },
			shoes: { style: "sneakers", color: 0xc03028, color2: 0xf6f6f6 }
		},
		bodyfur: { length: 0 },
		voice: "am_fenrir",
		mood: { // cocky, loud, not a deep thinker
			mad: 0.25,
			happy: 0.5,
			sad: 0,
			ego: 1,
			pitch: 0.1,
			rate: 0.5,
			energy: 0.8,
			suspicion: 0.2,
			curiosity: 0.15
		},
		vibes: {
			pumped: { mad: 0.2, happy: 0.9, ego: 1, energy: 1, rate: 0.8 },
			flexing: { happy: 0.7, ego: 1, energy: 0.5, rate: 0.3, curiosity: 0 },
			"tough guy": { mad: 0.9, happy: 0, ego: 1, energy: 0.8, suspicion: 0.7 }
		},
		size: { body: { scale: { width: { $range: [1.045, 1.155], $as: "build" }, height: { $range: [0.997, 1.103] }, depth: { $range: [1.045, 1.155], $as: "build" } } } },
		gear: { worn: { spine: { head: { $chance: 0.8, $value: "procedural.worn_head.sunglasses", $else: null }, neck: null } } } // (nor any pet's collar)
	},
	sassy: { // the original: how new characters used to start out (but curvier)
		morphs: {}, // (so, any other preset's come off)
		bodymorphs: { buff: 0, curvy: 1, chubby: 0 },
		fur: { length: 0 },
		hair: "pony",
		beard: "bald",
		tail: "bald",
		texture: "/maps/one/shirt.jpg",
		bodyfur: { length: 0 },
		voice: "af_heart",
		mood: { // (nothing in particular)
			mad: 0,
			happy: 0,
			sad: 0,
			ego: 0.5,
			pitch: 0.5,
			rate: 0.5,
			energy: 0.5,
			suspicion: 0.5,
			curiosity: 0.5
		},
		size: { body: { scale: { width: 1, height: 1, depth: 1 } } },
		gear: { worn: { spine: { head: null, neck: null } } }
	}
};

// not a preset: anyone at all - every block rolled fresh, over (most of) what there is (see vu.base: "random everything",
// in the base menu's presets and for a new character). mostly human (now and then a bit of elf, dwarf or hobbit; rarely fur,
// a tail, wings); written like a preset, so the next preset clears what this one put on, the same way
templates.one.random = (function() {
	const range = (lo, hi) => ({ $range: [lo, hi] }),
		some = (odds, lo, hi) => ({ $chance: odds, $value: range(lo, hi), $else: 0 }), // (a morph: now and then, some of it)
		pick = (...a) => ({ $pick: a }),
		HAIRCOLOR = [0x1a1614, 0x2e2018, 0x4a3020, 0x6a4a2c, 0x9a7440, 0xc8a060, 0xe0c890, 0xa8501c, 0x8a8a8a, 0xe8e8e8],
		hair = { $pick: HAIRCOLOR, $as: "hair" }, // (hair and beard alike)
		COLORS = [0xf2f2f2, 0x1c1c20, 0x55555c, 0xc8302a, 0x7c2f3c, 0xe08a2a, 0xe8c840, 0x5c7a45, 0x2f6a4a, 0x3a66a8,
			0x35507a, 0x24304a, 0x7a4ea8, 0xd87aa0, 0x7a4e2c, 0xc9b48a],
		color = () => ({ $pick: COLORS }),
		furry = { $pick: [false, true], $weights: [12, 1], $as: "furry" }, // (head and body alike - see fur, bodyfur)
		COAT = [0xc98a4b, 0x8c8c90, 0x2e2a28, 0xe8dcc2, 0x8a6a48];
	return {
		morphs: {
			bony: some(0.3, 0.2, 0.9), chubby: some(0.3, 0.2, 0.9), chiseled: some(0.3, 0.2, 1),
			delicate: some(0.3, 0.2, 1), long: some(0.25, 0.2, 0.8),
			elf: some(0.06, 0.3, 0.8), dwarf: some(0.05, 0.3, 0.8), hobbit: some(0.05, 0.3, 0.8)
		},
		bodymorphs: { buff: some(0.35, 0.2, 1), curvy: some(0.4, 0.2, 1), chubby: some(0.3, 0.2, 1) },
		skin: { $color: [0xffffff, 0x70482e] }, // (multiplies the skin texture: as is, down to deep brown)
		eyes: { $pick: ["brown", "dark", "hazel", "blue", "green", "gray", "amber", "violet", "red", "gold"],
			$weights: [8, 6, 4, 5, 3, 2, 1, 0.3, 0.3, 0.3] },
		fur: { $pick: [{ length: 0 }, { length: range(0.6, 1.2), density: 300, color: { $pick: COAT, $as: "coat" } }],
			$weights: [12, 1], $as: "furry" },
		bodyfur: { $pick: [{ length: 0 }, true], $weights: [12, 1], $as: "furry" },
		hair: { $pick: ["bald", { variety: pick("afro", "pony", "aragorn", "beehive", "braids", "buzz", "crewcut", "warhawk",
			"longhair", "slick", "mop", "eighties", "fomenko", "gem", "jean", "mohawk", "medusa", "opera", "tonsure", "quacto"),
			color: hair }], $weights: [1, 7] },
		beard: { $pick: ["bald", { variety: pick("scruff", "mustache", "handlebar", "goatee", "muttonchops", "fullbeard",
			"longbeard", "stubble", "santa", "origen", "don"), color: hair }], $weights: [3, 2] },
		tail: { $pick: ["bald", pick("cat", "dog", "devil", "lizard", "horse", "pig", "bunny")], $weights: [14, 1] },
		wings: { $chance: 0.04, $value: pick("bat", "bird", "bug") }, // (else left out: any preset's come off)
		outfit: {
			top: { style: pick("tee", "vneck", "tank", "crop", "longsleeve", "shirt", "sweater", "jacket", "tunic"),
				color: color(), color2: color(), trim: color(),
				pattern: { $chance: 0.25, $value: pick("stripes", "plaid", "dots", "camo", "scales", "star") } },
			bottom: { style: pick("jeans", "trousers", "shorts", "leggings"), color: color(), color2: color() },
			shoes: { style: pick("sneakers", "shoes", "boots", "socks"), color: color(), color2: color() },
			gloves: { $chance: 0.1, $value: { style: pick("gloves", "fingerless", "wraps"), color: color(), color2: color() } }
		},
		voice: pick("af_heart", "af_bella", "af_nicole", "af_aoede", "af_kore", "af_sarah", "af_nova", "af_sky", "af_alloy",
			"af_jessica", "af_river", "am_michael", "am_fenrir", "am_puck", "am_echo", "am_eric", "am_liam", "am_onyx", "am_santa",
			"am_adam", "bf_emma", "bf_isabella", "bf_alice", "bf_lily", "bm_george", "bm_fable", "bm_lewis", "bm_daniel"),
		mood: { mad: range(0, 0.5), happy: range(0, 1), sad: range(0, 0.5), ego: range(0, 1), pitch: range(0, 1),
			rate: range(0.1, 0.9), energy: range(0.1, 1), suspicion: range(0, 1), curiosity: range(0, 1) },
		size: { body: { scale: { width: { $range: [0.9, 1.12], $as: "build" }, height: range(0.9, 1.1),
			depth: { $range: [0.9, 1.12], $as: "build" } } } },
		gear: { worn: { spine: { head: { $chance: 0.12, $value: "procedural.worn_head.sunglasses", $else: null }, neck: null } } }
	};
})();
