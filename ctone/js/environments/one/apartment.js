environments.one.apartment = {
	texture: "/maps/one/yellowcloth.jpg",
	shadows: true,
	shell: {
		dimensions: [500, 600, 500]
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
				}]
			},
			washer: {
				circuit: "building",
				parts: [{
					variety: "white",
					position: [-200, -265, 0]
				}]
			},
			dryer: {
				circuit: "building",
				parts: [{
					variety: "white",
					position: [-110, -265, 0]
				}]
			}
		}
	},
	fixtures: { // unpowered built-ins (no circuit)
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
			}]
		},
		sink: {
			parts: [{ // bottom level, back against the outer wall, in front of the washer and past
				// the end of the inner wall (x=-155, ends at z=50) so it opens onto the floor
				variety: "laundry",
				position: [-225, -300, 190], // base (floor level), not center
				rotation: [0, Math.PI / 2, 0]
			}]
		},
		carpentry: {
			parts: [{ // bottom level laundry table - against the front wall, beside the sink
				variety: "table",
				texture: "/maps/one/white.jpg",
				width: 90,
				depth: 50,
				legs: { length: 72, width: 3 },
				position: [-150, -264, 225] // center: floor (-300) + half the leg length
			}, { // bottom level storage cabinet - against the right wall, opposite the sink and table,
				// facing into the room. (5 levels, 20 apart: 80 tall, no legs - center 40 up)
				variety: "cabinet",
				texture: "/maps/one/white.jpg",
				width: 90,
				position: [234, -260, 190], // x: the wall (250) - half the depth (30) - 1
				rotation: [0, -Math.PI / 2, 0]
			}]
		}
	},
	clutter: {
		parts: [{ // boxes piled in the mouth of the bottom side passage beside the stairs (right
			// side: x 160-250, behind the inner wall, which ends at z=50). a 2x2 pile of 40s, 3
			// high, centered at x 185/225, z 50/90 (a pile's columns start a size back from it)
			position: [225, -278, 90],
			size: 40,
			layers: 3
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