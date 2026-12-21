templates.one.appliance = (function() { // (scoped so the helper below isn't a global)
	// grimy looks - still white (they shouldn't blend into the walls), just a touch off and a
	// little dull, with some minor scuffs (see zero.core.util.scuff()) - for a laundry room
	// that's seen better days
	const grimy = function(extra) {
		return Object.assign({
			texture: "/maps/one/white.jpg",
			material: { color: 0xf4f1ea, shininess: 15, specular: 0x222222 },
			scuff: { kind: "scuffed", amount: 0.25 }
		}, extra);
	};
	// ... and for a bathroom: light stains and rings (the dirty scuff kind), not scrapes
	const stained = function() {
		return grimy({
			material: { color: 0xf0ebe0, shininess: 25, specular: 0x333333 },
			scuff: { kind: "dirty", amount: 0.35 }
		});
	};
	const tz = {
		waterheater: {
			rusty: {
				tank: {
					texture: "/maps/one/watheat.jpg"
				}
			}
		},
		washer: {
			white: {
				cabinet: {
					texture: "/maps/one/white.jpg"
				}
			},
			dingy: {
				cabinet: grimy(),
				lid: grimy()
			}
		},
		dryer: {
			white: {
				cabinet: {
					texture: "/maps/one/white.jpg"
				}
			},
			dingy: {
				cabinet: grimy(),
				door: grimy()
			}
		},
		bathtub: {
			white: {
				basin: {
					texture: "/maps/one/white.jpg"
				}
			},
			grimy: { // (stained - see stained())
				basin: stained()
			}
		},
		sink: {
			kitchen: {
				style: "counter",
				cabinet: {
					texture: "/maps/one/white.jpg"
				},
				top: {
					texture: "/maps/one/rock4.jpg"
				}
			},
			laundry: {
				style: "tub",
				basin: {
					texture: "/maps/one/white.jpg"
				}
			},
			utility: { // a slightly grimy laundry tub, on dull grey legs
				style: "tub",
				basin: grimy(),
				legs: {
					material: { color: 0x7f7a72, shininess: 15 },
					scuff: { kind: "scuffed", amount: 0.25 }
				}
			},
			bathroom: {
				style: "pedestal",
				pedestal: {
					texture: "/maps/one/white.jpg"
				},
				basin: {
					texture: "/maps/one/white.jpg"
				},
				rim: {
					texture: "/maps/one/white.jpg"
				},
				deck: {
					texture: "/maps/one/white.jpg"
				}
			},
			grimy: { // a stained pedestal sink
				style: "pedestal",
				pedestal: stained(),
				basin: stained(),
				rim: stained(),
				deck: stained()
			}
		},
		toilet: {
			white: {
				pedestal: {
					texture: "/maps/one/white.jpg"
				},
				bowl: {
					texture: "/maps/one/white.jpg"
				},
				seat: {
					texture: "/maps/one/white.jpg"
				},
				lid: {
					texture: "/maps/one/white.jpg"
				},
				tank: {
					texture: "/maps/one/white.jpg"
				},
				tanklid: {
					texture: "/maps/one/white.jpg"
				}
			},
			steel: { // a jail's: stainless steel, no seat to speak of
				pedestal: { material: { color: 0xb4b8bc, shininess: 110, specular: 0x999999 } },
				bowl: { material: { color: 0xb4b8bc, shininess: 110, specular: 0x999999 } },
				seat: { material: { color: 0xb4b8bc, shininess: 110, specular: 0x999999 } },
				lid: { material: { color: 0xb4b8bc, shininess: 110, specular: 0x999999 } },
				tank: { material: { color: 0xb4b8bc, shininess: 110, specular: 0x999999 } },
				tanklid: { material: { color: 0xb4b8bc, shininess: 110, specular: 0x999999 } }
			},
			grimy: { // a stained toilet
				pedestal: stained(),
				bowl: stained(),
				seat: stained(),
				lid: stained(),
				tank: stained(),
				tanklid: stained()
			}
		},
		microwave: {
			white: {
				cabinet: {
					texture: "/maps/one/white.jpg"
				},
				door: {
					texture: "/maps/one/white.jpg"
				}
			},
			worn: { // white, lightly scuffed (see grimy())
				cabinet: grimy(),
				door: grimy()
			}
		},
		vcr: { // (see zero.core.Appliance.Vcr)
			black: {
				cabinet: {
					material: { color: 0x1c1c1c, shininess: 50 }
				}
			},
			silver: {
				cabinet: {
					material: { color: 0xa8abae, shininess: 70, specular: 0x555555 }
				}
			}
		},
		oven: { // (fuel: gas by default - see zero.core.Appliance.Oven)
			white: {
				cabinet: {
					texture: "/maps/one/white.jpg"
				},
				door: {
					texture: "/maps/one/white.jpg"
				}
			},
			steel: {
				cabinet: {
					material: { color: 0xb4b8bc, shininess: 90 }
				},
				door: {
					material: { color: 0xb4b8bc, shininess: 90 }
				}
			},
			worn: { // steel gone a little dull, lightly scuffed (see zero.core.util.scuff()), over a
				// cooktop that's lost its shine
				cabinet: {
					material: { color: 0xa9acaf, shininess: 40, specular: 0x444444 },
					scuff: { kind: "scuffed", amount: 0.3 }
				},
				door: {
					material: { color: 0xa9acaf, shininess: 40, specular: 0x444444 },
					scuff: { kind: "scuffed", amount: 0.3 }
				},
				cooktop: {
					material: { color: 0x151515, shininess: 30 }
				}
			}
		},
		toaster: { // a toaster oven (see zero.core.Appliance.Toaster)
			steel: {
				cabinet: {
					material: { color: 0xb4b8bc, shininess: 90 }
				},
				door: {
					material: { color: 0xb4b8bc, shininess: 90 }
				}
			},
			black: {
				cabinet: {
					material: { color: 0x1c1c1c, shininess: 50 }
				},
				door: {
					material: { color: 0x1c1c1c, shininess: 50 }
				}
			},
			greasy: { // a cheap old one: its steel gone dull, crumbs and grease spatters (the dirty
				// scuff kind - see zero.core.util.scuff())
				cabinet: {
					material: { color: 0x989a9c, shininess: 30, specular: 0x333333 },
					scuff: { kind: "dirty", amount: 0.45 }
				},
				door: {
					material: { color: 0x989a9c, shininess: 30, specular: 0x333333 },
					scuff: { kind: "dirty", amount: 0.45 }
				}
			}
		},
		fridge: {
			white: {
				cabinet: {
					texture: "/maps/one/white.jpg"
				},
				door: {
					texture: "/maps/one/white.jpg"
				},
				freezer: {
					texture: "/maps/one/white.jpg"
				}
			},
			worn: { // white, lightly scuffed (see grimy())
				cabinet: grimy(),
				door: grimy(),
				freezer: grimy()
			},
			mini: { // under-counter size (~85cm tall at the counters' scale), one door, no freezer
				width: 42,
				height: 74,
				depth: 44,
				doorThickness: 3,
				freezerHeight: 0,
				lightIntensity: 0.08,
				cabinet: {
					texture: "/maps/one/white.jpg"
				},
				door: {
					texture: "/maps/one/white.jpg"
				}
			}
		},
		fan: {
			wood: {
				blade: {
					material: { color: 0x7a5230 }
				},
				motor: {
					material: { color: 0x2a2a2a, shininess: 60 }
				},
				rod: {
					material: { color: 0x2a2a2a, shininess: 60 }
				},
				canopy: {
					material: { color: 0x2a2a2a, shininess: 60 }
				}
			}
		},
		elevator: {
			spooky: {
				stepper: "hard",
				walltex: "/maps/one/bluefab.jpg",
				floortex: "/maps/one/bunny_teeth.jpg",
				light: {
					invariance: 5,
					intensity: 0.4
				},
				door: {
					texture: "/maps/one/edoor.png",
					material: {
						transparent: true
					}
				},
				floordoor: {
					texture: "/maps/one/rusty.jpg"
				}
			},
			gilded: { // a very fancy one (see one.secretelevator): a tall car, paneled in polished
				// walnut, a persian rug on the floor, a gilt ceiling - a crystal chandelier under it
				// (steady - no flicker), brass handrails, and polished brass scissor gates (its own,
				// the shaft's cage, and the landings')
				stepper: "rug",
				height: 220,
				walltex: "/maps/one/wood.jpg",
				wallLook: { color: 0x8a5c40, shininess: 90, specular: 0x555555 },
				floorLook: {
					texture: "/maps/one/rug2.jpg",
					material: { color: 0xffffff, shininess: 4, specular: 0x111111 }
				},
				ceilingLook: {
					texture: null,
					material: { color: 0xc9a243, specular: 0xfff0b0, shininess: 90 }
				},
				rails: {
					material: { color: 0xc9a243, specular: 0xfff0b0, shininess: 100 }
				},
				light: { // (hung from the ceiling - its 220 height: h2 110 - see Elevator.preassemble())
					lamp: "chandelier",
					drop: 22,
					position: [0, 86, 0],
					flickRate: 0,
					intensity: 0.7,
					distance: 300
				},
				door: {
					texture: "/maps/one/edoorgold.png",
					castShadow: false,
					material: {
						transparent: true,
						side: THREE.DoubleSide,
						shininess: 90,
						specular: 0x886633
					}
				},
				floordoor: {
					texture: "/maps/one/edoorgold.png",
					castShadow: false,
					material: {
						transparent: true,
						side: THREE.DoubleSide,
						shininess: 90,
						specular: 0x886633
					}
				}
			}
		},
		gate: {
			wood: {
				width: 80,
				height: 160,
				door: {
					texture: "/maps/one/woodoor.jpg"
				}
			},
			metal: {
				door: {
					texture: "/maps/one/metaldoor.png"
				}
			},
			bars: { // a jail cell's door: steel bars (it slides - see zero.core.Appliance.Gate)
				opener: "slide",
				thickness: 3,
				door: {
					texture: "/maps/one/bars.png",
					receiveShadow: false,
					castShadow: false,
					material: {
						transparent: true,
						alphaTest: 0.5,
						side: THREE.DoubleSide
					}
				}
			},
			chain: {
				door: {
					texture: "/maps/one/chainlink4.png",
					receiveShadow: false,
					castShadow: false,
					material: {
						transparent: true
					}
				}
			}
		},
		computer: {
			tablet: {
				keyboard: false,
				screenPos: [0, 0, 0],
				screenDims: [14, 18],
				parts: [{
					name: "base",
					position: [0, 0, -1],
					boxGeometry: [16, 20, 1]
				}]
			},
			lcd: {
				keyboard: true,
				screenPos: [0, 15, 12],
				screenDims: [22, 16],
				parts: [{
					name: "base",
					halfSphere: 8,
					position: [0, -1, 0]
				}, {
					name: "stem",
					coneGeometry: true,
					position: [0, 10, 0],
					scale: [5, 5, 2]
				}, {
					name: "ball",
					sphereGeometry: 3,
					position: [0, 15, 0]
				}, {
					name: "arm",
					coneGeometry: true,
					position: [0, 15, 5],
					rotation: [-Math.PI / 2, 0, 0],
					scale: [10, 5, 2]
				}, {
					name: "monitor",
					boxGeometry: [24, 18, 3],
					position: [0, 15, 10]
				}]
			},
			tv: { // a flat screen on a pedestal stand (front faces +z, origin at the foot's bottom)
				keyboard: false,
				screenPos: [0, 26, 1.6],
				screenDims: [62, 35],
				parts: [{
					name: "foot",
					boxGeometry: [24, 1, 12],
					position: [0, 0.5, 0]
				}, {
					name: "neck",
					boxGeometry: [4, 7, 2],
					position: [0, 4, -1]
				}, {
					name: "frame",
					boxGeometry: [66, 39, 3],
					position: [0, 26, 0]
				}]
			},
			widescreen: { // a big flat screen (~55") - 104x60, on a wider pedestal. 63 tall overall: under
				// an entcenterwide's bridge (78 over its console)
				keyboard: false,
				screenPos: [0, 33, 1.6],
				screenDims: [100, 56],
				parts: [{
					name: "foot",
					boxGeometry: [36, 1, 14],
					position: [0, 0.5, 0]
				}, {
					name: "neck",
					boxGeometry: [5, 6, 2],
					position: [0, 3.5, -1]
				}, {
					name: "frame",
					boxGeometry: [104, 60, 3],
					position: [0, 33, 0]
				}]
			},
			crt: {
				keyboard: true,
				screenPos: [0, 19, 11],
				screenDims: [15, 15],
				parts: [{
					name: "base",
					position: [0, 4, 0],
					boxGeometry: [30, 10, 30]
				}, {
					name: "back",
					halfSphere: 8,
					position: [0, 19, 0],
					rotation: [-Math.PI / 2, 0, 0]
				}, {
					name: "monitor",
					position: [0, 19, 5],
					boxGeometry: [20, 20, 12]
				}]
			}
		}
	};
	// (worn versions of others - the same, with a grimy look)
	tz.fridge.miniworn = Object.assign({}, tz.fridge.mini, { // a lightly scuffed mini fridge
		cabinet: grimy(),
		door: grimy()
	});
	tz.computer.beige = Object.assign({}, tz.computer.crt, { // an old crt, its plastic yellowed and scuffed
		casing: { // (see zero.core.Appliance.Computer.encase())
			material: { color: 0xd9cfb6, shininess: 8, specular: 0x111111 },
			scuff: { kind: "scuffed", amount: 0.4 }
		}
	});
	return tz;
})();

zero.core.Appliance.templates = templates.one.appliance;