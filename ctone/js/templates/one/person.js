// character presets: whole looks and temperaments, applied to a character from the base menu (see
// vu.base.preset()) - which copies whichever blocks are picked into it, to tweak from there. all
// blocks are optional (what a preset leaves out is left alone):
//   morphs: head morphs (any other animal's are zeroed - see animals)
//   bodymorphs: likewise, the body's
//   skin: the head's color (multiplies its texture)
//   fur: the head's (zero.core.fur's opts - length 0 for none)
//   hair, beard, tail: a zero.base.body[kind] variety ("bald" for none) - or { variety, color, and opts over the
//     variety's: eg strand }
//   voice
//   mood: its default one (and default vibe)
//   vibes: more of them, by name
//   size: the default mod - eg { body: { scale: { height, width, depth } } }
//   gear: worn and held - { worn: { spine: { neck: key } } }, with procedural keys (eg "procedural.worn_neck.collar" -
//     or on a side, "procedural.worn_shoulder.spikes.left": see zero.core.Body.gear())
templates.one.person = {
	cat: {
		morphs: { cat: 1 },
		bodymorphs: { buff: 0, chubby: 0 }, // (in case it was a bulldog or a pig)
		fur: { length: 1, density: 300, color: 0xc98a4b },
		hair: "bald",
		beard: "whiskers",
		tail: {
			variety: "cat",
			color: 0xc98a4b,
			strand: {
				length: 4,
				segments: 12,
				taper: [0.93, 0.95, 0.93],
				fur: { length: 1.5, part: [0, -100, 0], droop: 0 }
			}
		},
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
		size: { body: { scale: { width: 0.88, height: 0.9, depth: 0.88 } } },
		gear: { worn: { spine: { neck: "procedural.worn_neck.collar" } } }
	},
	bulldog: {
		morphs: { bulldog: 1 },
		bodymorphs: { buff: 1, chubby: 0 },
		fur: { length: 0.2, density: 450, color: 0xc49a70, root: 0.65 }, // (short: so its wrinkles show)
		hair: "bald",
		beard: "bald",
		tail: { // just a stub
			variety: "dog",
			color: 0xb98d64,
			strand: {
				girth: 4,
				length: 3,
				segments: 3,
				fur: { length: 0.6, part: [0, -100, 0], droop: 0 }
			}
		},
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
		size: { body: { scale: { width: 1.15, height: 0.88, depth: 1.15 } } },
		gear: { worn: { spine: { neck: "procedural.worn_neck.spikecollar" } } }
	},
	pig: {
		morphs: { pig: 1 },
		bodymorphs: { buff: 0, chubby: 1 },
		skin: 0xffb3b8,
		fur: { length: 0 },
		hair: "bald",
		beard: "bald",
		tail: {
			variety: "pig",
			color: 0xe8949c,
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
		size: { body: { scale: { width: 1.08, height: 0.92, depth: 1.08 } } },
		gear: { worn: { spine: { neck: null } } } // (no collars on pigs)
	},
	bunny: {
		morphs: { bunny: 1 },
		bodymorphs: { buff: 0, chubby: 0 },
		fur: { length: 1.2, density: 300, color: 0xf2eee8, root: 0.75 },
		hair: "bald",
		beard: "whiskers",
		tail: { // a puff
			variety: "bunny",
			color: 0xf2eee8,
			strand: {
				geokind: "sphereGeometry",
				length: 4,
				yoff: 1,
				sphereSegs: 12,
				fur: { length: 2.5, root: 0.75, part: [0, -100, 0], droop: 0, comb: 0.3 }
			}
		},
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
		size: { body: { scale: { width: 0.8, height: 0.8, depth: 0.8 } } },
		gear: { worn: { spine: { neck: "procedural.worn_neck.bowtie" } } }
	},
	biff: { // (not an animal)
		morphs: { chiseled: 1 },
		bodymorphs: { buff: 1, chubby: 0 },
		fur: { length: 0 },
		hair: { variety: "crewcut", color: 0x9a7440 },
		beard: { variety: "handlebar", color: 0x9a7440 },
		tail: "bald",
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
		size: { body: { scale: { width: 1.1, height: 1.05, depth: 1.1 } } },
		gear: { worn: { spine: { head: "procedural.worn_head.sunglasses", neck: null } } } // (nor any pet's collar)
	},
	devil: {
		morphs: { devil: 1 }, // (horns and all)
		bodymorphs: { buff: 0, chubby: 0 },
		skin: 0xd02418,
		fur: { map: "/maps/one/horns.png", length: 0.0001, lift: 0, layers: 1, least: 1, color: 0x2a1c1a, root: 1 }, // (just a dark coat on the horns)
		hair: "bald",
		beard: { variety: "goatee", color: 0x140c0c },
		tail: { variety: "devil", color: 0xb01810 },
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
		size: { body: { scale: { width: 1, height: 1.06, depth: 1 } } },
		gear: {
			worn: { spine: { head: null, neck: null } }, // (no hats: the horns would go through)
			held: { right: "procedural.held.pitchfork" }
		}
	},
	goblin: { // small, green, up to something
		morphs: { goblin: 1 },
		bodymorphs: { buff: 0, chubby: 0 },
		skin: 0x62b840,
		fur: { length: 0 },
		hair: "bald",
		beard: "bald",
		tail: "bald",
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
		size: { body: { scale: { width: 0.78, height: 0.7, depth: 0.78 } } },
		gear: {
			worn: { spine: { neck: null } },
			held: { right: "procedural.held.dagger" }
		}
	},
	orc: { // big, green, not up for discussion
		morphs: { orc: 1 },
		bodymorphs: { buff: 1, chubby: 0 },
		skin: 0x6f9a4c,
		fur: { length: 0 },
		hair: { variety: "warhawk", color: 0x1c1512 },
		beard: "tusks",
		tail: "bald",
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
		size: { body: { scale: { width: 1.22, height: 1.12, depth: 1.22 } } },
		gear: {
			worn: {
				spine: { neck: "procedural.worn_neck.spikecollar" },
				left: { arm: { shoulder: "procedural.worn_shoulder.pauldron.left" } },
				right: { arm: { shoulder: "procedural.worn_shoulder.pauldron.right" } }
			},
			held: { right: "procedural.held.battleaxe" }
		}
	}
};
