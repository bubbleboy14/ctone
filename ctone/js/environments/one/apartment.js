environments.one.apartment = {
	texture: "/maps/one/yellowcloth.jpg",
	shadows: true,
	shell: {
		dimensions: [500, 600, 500],
		floor: { // the bottom (laundry) level's bare cement (y=-300)
			texture: "/maps/one/cement.jpg",
			repeat: [4, 4] // (~125 units a tile)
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
				parts: [{
					position: [0, -200, 250],
					rotation: [0, Math.PI, 0],
					switch: [{ circuit: "bulb2", off: true }] // the laundry room light - starts off
				}, {
					position: [0, -50, 250],
					rotation: [0, Math.PI, 0],
					button: [{ appliance: "elevator0", order: "floor0" }]
				}, {
					position: [0, 150, 250],
					rotation: [0, Math.PI, 0],
					button: [{ appliance: "elevator0", order: "floor1" }]
				}, { // the top floor's bathroom (the west hallway's north end - see fixtures): its light's
					// switch, on the inner wall (x -160), just inside the door
					position: [-160, 175, -175],
					rotation: [0, -Math.PI / 2, 0],
					switch: [{ circuit: "bulb3", off: true }]
				}]
			},
			elevator: {
				parts: [{
					variety: "spooky",
					circuit: "building",
					position: [0, 0, -20]
				}]
			},
			bulb: {
				circuit: "building",
				parts: [{
					delay: 1000,
					timeout: 10,
					invariance: 6,
					intensity: 0.6,
					position: [0, 295, 150],
					rotation: [Math.PI, 0, 0]
				}, {
					delay: 1000,
					timeout: 10,
					flickRate: 3,
					invariance: 4,
					intensity: 0.6,
					position: [0, 65, 150],
					rotation: [Math.PI, 0, 0]
				}, {
					flickRate: 2,
					invariance: 2,
					intensity: 0.2,
					position: [0, -135, 150],
					rotation: [Math.PI, 0, 0]
				}, { // the top floor's bathroom: a bare bulb, mid-ceiling (see its switch, by the door)
					flickRate: 2,
					invariance: 3,
					intensity: 0.35,
					position: [-205, 295, -205],
					rotation: [Math.PI, 0, 0]
				}]
			},
			washer: {
				circuit: "building",
				parts: [{
					variety: "dingy", // (the laundry room's seen better days - see templates.one.appliance)
					position: [-200, -265, 0]
				}]
			},
			dryer: {
				circuit: "building",
				parts: [{
					variety: "dingy",
					position: [-110, -265, 0]
				}]
			},
			// the little top room (floor at y=171: x -150 to 150, z -250 to -90 - the curtained
			// doorway's at the front right, x ~110), see also carpentry
			fridge: {
				circuit: "building",
				parts: [{ // front left corner, against the left wall, door facing into the room
					variety: "miniworn", // (lightly scuffed - see templates.one.appliance)
					contents: [{ name: "soda" }, { name: "ice cream" }], // (look inside - see zero.core.Appliance.stow())
					position: [-127, 208, -120], // center: floor + half its height (74)
					rotation: [0, Math.PI / 2, 0]
				}]
			},
			microwave: {
				circuit: "building",
				parts: [{ // on top of the minifridge (top at y 245), facing the same way. 48 wide,
					// so it overhangs the fridge's 42 a little on each side; back near the wall
					variety: "worn",
					position: [-130, 259, -120], // center: the fridge top + half its height (28)
					rotation: [0, Math.PI / 2, 0]
				}]
			},
			computer: {
				circuit: "building",
				parts: [{ // on the desk (its top's at y ~222), monitor facing the chair
					variety: "beige", // (an old crt, yellowed and scuffed)
					position: [95, 223, -232]
				}]
			}
		}
	},
	fixtures: { // unpowered built-ins (no circuit)
		vent: { // the air handler's (see zero.core.Appliance.Vent - and one.airroom): the east hallways' outer wall (x 250),
			// up high, north of the radiators - 2nd floor (its ceiling's at y 65) and 3rd (its, the roof - 300)
			parts: [35, 240].map(y => ({
				position: [249.5, y, -40],
				rotation: [0, -Math.PI / 2, 0]
			}))
		},
		radiator: { // the boiler's (see zero.core.Appliance.Radiator): the east hallways' outer wall (x 250), partway
			// down - 2nd floor (its floor's top: y -125) and 3rd (75)
			parts: [-125, 75].map(y => ({
				sections: 10,
				position: [238, y, -120], // base (floor level) - its back 9 behind that, off the wall
				rotation: [0, -Math.PI / 2, 0]
			}))
		},
		gate: {
			parts: [{
				variety: "wood",
				position: [-110, -55, 50]
			}, {
				variety: "wood",
				position: [110, -55, 50]
			}, {
				variety: "wood",
				position: [-110, 150, 50]
			}, {
				variety: "wood",
				position: [110, 150, 50]
			}, { // the top floor's bathroom door: across the west hallway (x -250 to -160, its floor's
				// top at y 75), near its north end (z -160) - the bathroom behind it, x -250 to -160, z
				// -250 to -160. (80 wide, like the others) against the outer wall - hinged there, it swings
				// out, into the hallway (a strip of wall beside it - see wall)
				variety: "wood",
				position: [-210, 155, -160]
			}]
		},
		chutehatch: { // the trash chute's hatches (see zero.core.Appliance.ChuteHatch): the west
			// hallway's outer wall (x -250 - the chute's on the building's west side, over the trash
			// room, which is west of the backhalls), partway down - one on each floor (the 2nd: its
			// top at y -125 - the 3rd: 75), stacked over the chute. down it goes - to the compactor,
			// at the bottom of the building (see one.trashroom)
			parts: [{
				position: [-250, -35, -60],
				rotation: [0, Math.PI / 2, 0]
			}, {
				position: [-250, 165, -60],
				rotation: [0, Math.PI / 2, 0]
			}]
		},
		toilet: {
			parts: [{ // the top floor's bathroom: back against its north wall (z -250), in the east
				// corner (by the inner wall), facing the door
				variety: "grimy", // (stained)
				position: [-183, 75, -216] // base (floor level), not center - its tank's back is ~32.5 behind that
			}]
		},
		paperroll: {
			parts: [{ // the top floor's bathroom: on the inner wall (its face at x -160), beside the
				// toilet, just ahead of its seat - about spent, on a little holder (see zero.core.PaperRoll)
				holder: true,
				left: 0.1,
				strip: 5,
				position: [-160, 135, -181], // (at the wall, 60 up)
				rotation: [0, -Math.PI / 2, 0]
			}]
		},
		mirror: {
			parts: [{ // the top floor's bathroom: on the north wall, over the sink
				width: 36,
				height: 50,
				position: [-225, 194, -246.5] // (its frame's back flush with the wall - like the studio's)
			}]
		},
		sink: {
			parts: [{ // the top floor's bathroom: back against its north wall (z -250), in the west
				// corner - beside the toilet, both facing the door
				variety: "grimy", // (a stained pedestal sink)
				clog: "clogged", // (it won't drain - plunge it: see zero.core.Appliance.Leaker.drainage())
				position: [-225, 75, -224.4] // base (floor level), not center
			}, { // bottom level, back against the outer wall, in front of the washer and past
				// the end of the inner wall (x=-155, ends at z=50) so it opens onto the floor
				variety: "utility", // (a grimy laundry tub)
				position: [-225, -300, 190], // base (floor level), not center
				rotation: [0, Math.PI / 2, 0]
			}]
		},
		carpentry: {
			parts: [{ // bottom level laundry table - against the front wall, beside the sink
				variety: "table",
				style: "white",
				wear: "dingy",
				scuff: "scuffed",
				width: 90,
				depth: 50,
				legs: { length: 72, width: 3 },
				position: [-150, -264, 225] // center: floor (-300) + half the leg length
			}, { // bottom level storage cabinet - against the right wall, opposite the sink and table,
				// facing into the room. (5 levels, 20 apart: 80 tall, no legs - center 40 up)
				variety: "cabinet",
				style: "white",
				wear: "dingy",
				scuff: "scuffed",
				width: 90,
				position: [234, -260, 190], // x: the wall (250) - half the depth (30) - 1
				rotation: [0, -Math.PI / 2, 0]
			}, { // top room: a cot along the back wall, on the left (165 long, 60 wide, 31 high)
				variety: "cot",
				style: "fabric",
				wear: "dingy",
				scuff: { kind: "dirty", amount: 0.5 }, // (a stained old mattress)
				position: [-65, 186, -218], // center: floor (171) + half the height
				rotation: [0, Math.PI / 2, 0] // (long along its z - turned along the wall, head to the left)
			}, { // top room: a desk against the back wall, on the right (90x45, top at ~222)
				variety: "desk",
				style: "white",
				wear: "dingy",
				scuff: "worn",
				width: 90,
				depth: 45,
				position: [95, 201, -226]
			}, { // ... and a chair at it, facing the desk
				variety: "chair",
				style: "white",
				wear: "dingy",
				scuff: "worn",
				position: [95, 206, -188],
				rotation: [0, Math.PI, 0]
			}]
		}
	},
	clutter: {
		parts: [{ // boxes piled in the mouth of the bottom side passage beside the stairs (right
			// side: x 160-250, behind the inner wall, which ends at z=50). a 2x2 pile of 40s, 3
			// high, centered at x 185/225, z 50/90 (a pile's columns start a size back from it)
			variety: "boxes", // (old cardboard boxes - see zero.base.clutter)
			position: [225, -278, 90],
			size: 40,
			layers: 3
		}, { // laundry, heaped on the bottom level's table (its top's at y -228) - thrust into it to
			// stir it up (see zero.core.Clutter.disturb())
			variety: "laundry",
			position: [-150, -228, 225]
		}]
	},
	curtain: {
		parts: [{
			position: [110, 295, -80]
		}]
	},
	floor: {
		stepper: "rug",
		texture: "/maps/one/rug4.jpg",
		material: {
			side: THREE.DoubleSide
		},
		parts: [{
			planeGeometry: true,
			position: [0, -130, 150],
			scale: [5, 2, 1],
			onupon: { circuit: "bulb1" }
		}, {
			planeGeometry: true,
			position: [0, 70, 150],
			scale: [5, 2, 1],
			onupon: { circuit: "bulb0" }
		}]
	},
	wall: {
		texture: "/maps/one/yellowcloth.jpg",
		material: {
			side: THREE.DoubleSide
		},
		parts: [{
			planeGeometry: true,
			scale: [0.8, 1.3, 1],
			position: [-110, 235, -90]
		}, {
			planeGeometry: true,
			scale: [3, 0.65, 1],
			position: [0, 270, 50],
			state: "nobump"
		}, {
			planeGeometry: true,
			scale: [3, 0.45, 1],
			position: [0, 48, 51],
			state: "nobump"
		}, { // the top floor's bathroom (see the gate): a strip of wall beside its door (x -170 to
			// -160), floor (75) to ceiling (300)...
			planeGeometry: [10, 225],
			position: [-165, 187.5, -160]
		}, { // ... and over the door (its top: 235)
			planeGeometry: [80, 65],
			position: [-210, 267.5, -160],
			state: "nobump"
		}]
	},
	obstacle: {
		stepper: "rug",
		texture: "/maps/one/rug4.jpg",
		parts: [{
			position: [-205, -130, -100],
			dimensions: [90, 10, 300]
		}, {
			position: [205, -130, -100],
			dimensions: [90, 10, 300]
		}, {
			position: [-205, 70, -100],
			dimensions: [90, 10, 300]
		}, {
			position: [205, 70, -100],
			dimensions: [90, 10, 300]
		}, {
			position: [0, -270, -170],
			dimensions: [300, 60, 160]
		}, {
			position: [0, -30, -170],
			dimensions: [300, 10, 160]
		}, {
			position: [0, 170, -170],
			dimensions: [300, 2, 160]
		}, {
			texture: "/maps/one/yellowcloth.jpg",
			position: [-155, 0, -100],
			dimensions: [10, 600, 300]
		}, {
			texture: "/maps/one/yellowcloth.jpg",
			position: [155, 0, -100],
			dimensions: [10, 600, 300]
		}]
	},
	stairs: {
		stepper: "wood",
		texture: "/maps/one/bluefab.jpg",
		parts: [{
			height: 15,
			position: [110, 120, -20]
		}, {
			height: 15,
			position: [-110, 18, -20],
			rotation: [0, Math.PI, 0]
		}, {
			height: 16,
			position: [110, -80, -20]
		}, {
			height: 15,
			position: [-110, -190, -20],
			rotation: [0, Math.PI, 0]
		}, {
			steps: 4,
			height: 15,
			position: [110, -270, -50]
		}]
	}
};