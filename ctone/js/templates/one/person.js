// character presets: whole looks and temperaments, applied to a character from the base menu (see
// vu.base.preset()) - which copies whichever blocks are picked into it, to tweak from there. all
// blocks are optional (what a preset leaves out is left alone):
//   morphs: head morphs (any other animal's are zeroed - see animals)
//   bodymorphs: likewise, the body's
//   fur: the head's (zero.core.fur's opts - length 0 for none)
//   hair, beard, tail: a zero.base.body[kind] variety ("bald" for none) - or { variety, color, and opts over the
//     variety's: eg strand }
//   voice
//   mood: its default one (and default vibe)
//   vibes: more of them, by name
//   size: the default mod - eg { body: { scale: { height, width, depth } } }
//   gear: worn and held - { worn: { spine: { neck: key } } }, with procedural keys (eg "procedural.worn_neck.collar")
templates.one.person = {
	cat: {
		morphs: { cat: 1 },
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
	}
};
