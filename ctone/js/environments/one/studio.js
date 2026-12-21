// studio apartment - one big room (~8m x 7m, 3m ceiling @ ~1.15cm/unit)
// floor: y=-130; walls: x=+/-350, z=+/-300
// - kitchen: narrow galley along the left (-x) wall (back counter split around the
//   sink, which is its own counter section), separated from the main
//   space by a built-in peninsula attached to the back (-z) wall
// - bathroom: walled off in the front-right (+x, +z) corner (x 75-350, z 85-300), wood
//   door facing the room; tub along the front wall, toilet + sink along the other walls
// - fridge in the alcove at the front end of the back counter (z -10 to 60); an electric
//   (coil) range at the wall end of the peninsula
// - living: a futon against the back wall, facing an entertainment center (tv) against the
//   bathroom's back wall, right of its door
environments.one.studio = (function() { // (scoped so the helpers below aren't globals)
	const P = Math.PI, P2 = P / 2,
		cab = function(variety, x, y, z, width, rot, extra) { // kitchen carpentry fixture (white - see templates.one.carpentry)
			return CT.merge(extra, {
				variety: variety,
				style: "white",
				wear: "dingy", // (an unfancy studio - see templates.one.carpentry)
				scuff: "worn", // (lightly - see zero.core.util.scuff())
				width: width,
				doors: width >= 70 ? 2 : 1,
				position: [x, y, z],
				rotation: [0, rot, 0]
			});
		},
		counter = function(z, width) { // back counter unit, along the left wall, facing the galley
			return cab("counter", -322.5, -90, z, width, P2, {
				style: "kitchen", // (white cabinets, a stone top)
				top: { thickness: 5, overhang: 5 }
			});
		},
		cupboard = function(z, width) { // wall cupboard over the back counter (bottom at y=15)
			return cab("cupboard", -332.5, 50, z, width, P2);
		},
		peninsula = function(z) { // peninsula unit - doors face the galley, top overhangs the main space
			return cab("counter", -172.5, -90, z, 80, -P2, {
				style: "kitchen",
				top: { thickness: 5, overhang: 3, backOverhang: 20 }
			});
		};
	return {
		texture: "/maps/one/yellowcloth.jpg",
		scuff: "worn", // walls, ceiling, floors, lightly (see zero.core.util.scuff()) - an unfancy studio
		shadows: true,
		shell: {
			dimensions: [700, 260, 600],
			floor: { // cheap wall-to-wall carpet (under the kitchen and bathroom tile, and the rug)
				texture: "/maps/one/carpet.jpg",
				repeat: [7, 6] // (~100 units a tile)
			}
		},
		electrical: {
			circuits: {
				default: {
					building: {}
				}
			},
			appliances: {
				panel: {
					parts: [{ // main room, front wall, between kitchen and bathroom
						position: [-60, -30, 300],
						rotation: [0, P, 0],
						// the kitchen light; the fan and its light (the main space's - starts off)
						switch: [{ circuit: "bulb0" }, { circuit: "fan0", off: true }]
					}, { // bathroom, inside face of its back wall
						position: [330, -30, 86],
						switch: [{ circuit: "bulb1", off: true }] // the bathroom light - starts off
					}]
				},
				fridge: {
					circuit: "building",
					parts: [{ // kitchen alcove at the front end of the back counter, facing the galley
						variety: "worn", // (lightly scuffed - see templates.one.appliance)
						contents: [{ name: "soda" }, { name: "pizza" }, { name: "apple" }, { name: "ice cream" }], // (look inside - see zero.core.Appliance.stow(): the ice cream goes in the freezer)
						position: [-317.5, -45, 25],
						rotation: [0, P / 2, 0]
					}]
				},
				oven: {
					circuit: "building",
					parts: [{ // an electric (coil) range, in place of the peninsula's first section (by the back
						// wall), facing the galley - 80 body + 5 cooktop, its top lined up with the
						// peninsula's (3 in front, 20 behind, over the main space side)
						variety: "worn", // (dulled, lightly scuffed steel - see templates.one.appliance)
						fuel: "electric",
						width: 80,
						topThickness: 5,
						topOverhang: 3,
						topBack: 20,
						position: [-172.5, -90, -260],
						rotation: [0, -P2, 0]
					}]
				},
				microwave: {
					circuit: "building",
					parts: [{ // back counter, near the fridge end, facing the galley
						variety: "worn",
						contents: [{ name: "burger" }], // (leftovers)
						position: [-330, -31, -45],
						rotation: [0, P / 2, 0]
					}]
				},
				computer: {
					circuit: "building",
					parts: [{ // the tv, on the entertainment center's media shelf (its top at y -71.5),
						// facing the futon
						variety: "tv",
						position: [148, -71.5, 54],
						rotation: [0, P, 0]
					}]
				},
				vcr: {
					circuit: "building",
					parts: [{ // in the entertainment center's media shelf slot, under the tv (its floor at
						// y -82.5, 8 tall: center + 4), at its front (z 34) - plays tapes on the nearest
						// tv (see zero.core.Appliance.Vcr)
						variety: "black",
						position: [148, -78.5, 46],
						rotation: [0, P, 0]
					}]
				},
				fan: {
					circuit: "building",
					parts: [{ // main space, centered over the rug
						variety: "wood",
						globe: true, // (a light kit: a globe and a light, on the fan's switch - see zero.core.Appliance.Fan)
						position: [90, 130, -110]
					}]
				},
				bulb: {
					circuit: "building",
					parts: [{ // kitchen (the main space's light is the fan's - see fan.globe)
						invariance: 4,
						intensity: 0.5,
						position: [-250, 125, -130],
						rotation: [P, 0, 0]
					}, { // bathroom
						flickRate: 2,
						invariance: 2,
						intensity: 0.3,
						position: [212.5, 125, 192.5],
						rotation: [P, 0, 0]
					}]
				}
			}
		},
		fixtures: { // unpowered built-ins (no circuit)
			vent: { // the air handler's (see zero.core.Appliance.Vent - and one.airroom): the back wall, up high, over
				// the futon - tissue strips on it, blowing (or not)
				parts: [{
					position: [80, 100, -299.5]
				}]
			},
			radiator: { // the boiler's (see zero.core.Appliance.Radiator): the front wall, between the switches and
				// the bathroom - air-locked (it bangs, and only gets lukewarm, till it's bled with a screwdriver)
				parts: [{
					airlocked: true,
					position: [0, -130, 288], // base (floor level) - its back 9 behind that, off the wall
					rotation: [0, P, 0]
				}]
			},
			gate: {
				parts: [{ // bathroom door (swings into the bathroom)
					variety: "wood",
					width: 80,
					height: 200,
					thickness: 6,
					position: [262.5, -30, 80]
				}]
			},
			sink: {
				parts: [{ // kitchen, in the back counter's gap (z -255 to -185), facing the galley
					variety: "kitchen",
					position: [-320, -130, -220], // base (floor level), not center
					rotation: [0, P / 2, 0]
				}, { // bathroom, back against its back wall, left of the door (clear of its swing)
					variety: "grimy", // (a stained pedestal sink - see templates.one.appliance)
					position: [160, -130, 110.6] // base (floor level), not center
				}]
			},
			toilet: {
				parts: [{ // bathroom, back against its side wall, beside the tub's foot
					variety: "grimy", // (stained)
					clog: "slow", // (it takes its time - plunge it: see zero.core.Appliance.Leaker.drainage())
					position: [107.5, -130, 245], // base (floor level), not center
					rotation: [0, P / 2, 0]
				}]
			},
			mirror: {
				parts: [{ // bathroom, on the back wall over the sink (frame back flush w/ the wall, z=85)
					width: 40,
					height: 60,
					position: [160, -11, 88.5] // ~20 over the faucet; center ~119 above the floor
				}]
			},
			paperroll: { // (see zero.core.PaperRoll)
				parts: [{ // bathroom, on the front (south) wall, beside the toilet, just ahead of its
					// seat: about spent, on a little holder (position: at the wall, ~60 up)
					holder: true,
					left: 0.1,
					strip: 7,
					position: [142, -70, 300],
					rotation: [0, P, 0]
				}, { // bathroom, a full one, on the toilet's tank (its lid's top ~69.5 up)
					position: [82.2, -60.5, 254]
				}, { // kitchen, paper towels, partly used: standing on the back counter (its top at y
					// -45), between the microwave (z -69 to -21) and the sink (z -255 to -185)
					paper: "towel",
					left: 0.5,
					strip: 5,
					position: [-334, -45, -125],
					rotation: [0, P2, 0]
				}]
			},
			bathtub: {
				parts: [{ // bathroom, back against the front wall (x 200-350), faucet end in the corner
					variety: "grimy", // (stained)
					position: [275, -130, 265], // base (floor level), not center
					rotation: [0, P, 0]
				}]
			},
			carpentry: {
				parts: [
					// back counter, around the sink (its own counter section, z -255 to -185)
					counter(-277.5, 45), // z -300 to -255
					counter(-152.5, 65), // z -185 to -120
					counter(-65, 110), // z -120 to -10 (fridge alcove after)
					// wall cupboards over the back counter
					cupboard(-250, 100), // z -300 to -200
					cupboard(-150, 100), // z -200 to -100
					cupboard(-55, 90), // z -100 to -10
					// peninsula, attached to the back wall, z -300 to 20 (its first section, by the
					// wall, is the oven - see electrical)
					peninsula(-180), peninsula(-100), peninsula(-20),
					{ // main space: a futon against the back wall (opposite the bathroom door), facing
						// the entertainment center - a couch (80 tall: center = floor + 40), or unfolded,
						// a bed reaching out into the room (see zero.base.carpentry.futon)
						variety: "futon",
						style: "metal", // (on a cheap black metal frame)
						wear: "dingy",
						scuff: "worn",
						position: [148, -90, -261.5] // z: the wall (-300) + half its depth (75) + 1
					}, { // an entertainment center against the bathroom's back wall (z 75), right of its
						// door (x 83-213), facing the futon. (an ensemble: position at floor level)
						variety: "entcenter",
						style: "black", // (cheap black laminate, gone dull)
						wear: "dingy",
						scuff: "worn",
						items: [{ // (on its first tower's third shelf, spine out - take it, play it in
							// the vcr: see zero.core.Tape)
							thing: "Tape", kind: "tape", name: "ww", label: "blue", video: "tlchan:ww",
							position: [0, -6.5, 12]
						}],
						position: [148, -130, 54],
						rotation: [0, P, 0]
					}
				]
			}
		},
		floor: {
			stepper: "rug",
			texture: "/maps/one/white.jpg",
			material: {
				side: THREE.DoubleSide
			},
			parts: [{ // kitchen tile (galley + under peninsula)
				planeGeometry: true,
				position: [-247.5, -129.5, -110],
				scale: [2.05, 3.8, 1]
			}, { // bathroom tile - ~23cm (20 unit) squares with dark grout (the grid texture,
				// repeated), tinted sage green, so the white tub, toilet and sink stand out
				texture: "/maps/one/grid.png",
				repeat: [13.75, 10.75], // (275 x 215)
				material: {
					color: 0x9fb7a8,
					side: THREE.DoubleSide
				},
				planeGeometry: true,
				position: [212.5, -129.5, 192.5],
				scale: [2.75, 2.15, 1]
			}, { // main space rug - a cheap, dirty old shag
				texture: "/maps/one/rug4.jpg",
				repeat: [3, 2.4],
				scuff: "dirty",
				material: {
					color: 0xd2cab4, // (dulled)
					side: THREE.DoubleSide
				},
				planeGeometry: true,
				position: [80, -129.5, -80],
				scale: [3, 2.4, 1]
			}]
		},
		obstacle: {
			stepper: "wood",
			texture: "/maps/one/white.jpg",
			parts: [{ // bathroom - side wall (faces main space)
				texture: "/maps/one/yellowcloth.jpg",
				position: [70, 0, 187.5],
				dimensions: [10, 260, 225]
			}, { // bathroom - back wall, left of door
				texture: "/maps/one/yellowcloth.jpg",
				position: [148.75, 0, 80],
				dimensions: [147.5, 260, 10]
			}, { // bathroom - back wall, right of door
				texture: "/maps/one/yellowcloth.jpg",
				position: [326.25, 0, 80],
				dimensions: [47.5, 260, 10]
			}, { // bathroom - header over door
				texture: "/maps/one/yellowcloth.jpg",
				position: [262.5, 102.5, 80],
				dimensions: [80, 55, 10]
			}]
		}
	};
})();
