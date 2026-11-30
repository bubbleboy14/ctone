var P = Math.PI;

// studio apartment - one big room (~8m x 7m, 3m ceiling @ ~1.15cm/unit)
// floor: y=-130; walls: x=+/-350, z=+/-300
// - kitchen: narrow galley along the left (-x) wall (back counter split around the
//   sink, which is its own counter section), separated from the main
//   space by a built-in peninsula attached to the back (-z) wall
// - bathroom: walled off in the front-right (+x, +z) corner, wood door facing the room
// - fridge in the alcove at the front end of the back counter (z -10 to 60)
environments.one.studio = {
	texture: "/maps/one/yellowcloth.jpg",
	shadows: true,
	shell: {
		dimensions: [700, 260, 600]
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
					switch: [{ circuit: "bulb0" }, { circuit: "bulb1" }, { circuit: "fan0" }]
				}, { // bathroom, inside face of its back wall
					position: [330, -30, 116],
					switch: [{ circuit: "bulb2" }]
				}]
			},
			gate: {
				parts: [{ // bathroom door (swings into the bathroom)
					variety: "wood",
					width: 80,
					height: 200,
					thickness: 6,
					position: [262.5, -30, 110]
				}]
			},
			fridge: {
				circuit: "building",
				parts: [{ // kitchen alcove at the front end of the back counter, facing the galley
					variety: "white",
					position: [-317.5, -45, 25],
					rotation: [0, P / 2, 0]
				}]
			},
			sink: {
				parts: [{ // kitchen, in the back counter's gap (z -255 to -185), facing the galley
					variety: "kitchen",
					position: [-320, -130, -220], // base (floor level), not center
					rotation: [0, P / 2, 0]
				}, { // bathroom, back against its side wall, facing the toilet side
					variety: "bathroom",
					position: [201, -130, 240], // base (floor level), not center
					rotation: [0, P / 2, 0]
				}]
			},
			toilet: {
				parts: [{ // bathroom, back against the front wall, facing into the bathroom
					variety: "white",
					position: [315, -130, 267], // base (floor level), not center
					rotation: [0, P, 0]
				}]
			},
			microwave: {
				circuit: "building",
				parts: [{ // back counter, near the fridge end, facing the galley
					variety: "white",
					position: [-330, -31, -45],
					rotation: [0, P / 2, 0]
				}]
			},
			fan: {
				circuit: "building",
				parts: [{ // main space, centered over the rug
					variety: "wood",
					position: [90, 130, -110]
				}]
			},
			bulb: {
				circuit: "building",
				parts: [{ // main space (front half - fan's over the rug)
					invariance: 4,
					intensity: 0.6,
					position: [30, 125, 120],
					rotation: [P, 0, 0]
				}, { // kitchen
					invariance: 4,
					intensity: 0.5,
					position: [-250, 125, -130],
					rotation: [P, 0, 0]
				}, { // bathroom
					flickRate: 2,
					invariance: 2,
					intensity: 0.3,
					position: [262.5, 125, 207.5],
					rotation: [P, 0, 0]
				}]
			}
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
		}, { // bathroom tile
			planeGeometry: true,
			position: [262.5, -129.5, 207.5],
			scale: [1.75, 1.85, 1]
		}, { // main space rug
			texture: "/maps/one/rug2.jpg",
			planeGeometry: true,
			position: [80, -129.5, -80],
			scale: [3, 2.4, 1]
		}]
	},
	obstacle: {
		stepper: "wood",
		texture: "/maps/one/white.jpg",
		parts: [{ // back counter - base cabinets along left wall, back end (behind the sink)
			position: [-322.5, -90, -277.5],
			dimensions: [55, 80, 45]
		}, { // back counter - countertop, back end
			texture: "/maps/one/rock4.jpg",
			position: [-320, -47.5, -277.5],
			dimensions: [60, 5, 45]
		}, { // back counter - base cabinets, front end (sink -> fridge alcove)
			position: [-322.5, -90, -97.5],
			dimensions: [55, 80, 175]
		}, { // back counter - countertop, front end
			texture: "/maps/one/rock4.jpg",
			position: [-320, -47.5, -97.5],
			dimensions: [60, 5, 175]
		}, { // upper cabinets over back counter
			position: [-332.5, 50, -155],
			dimensions: [35, 70, 290]
		}, { // peninsula - base cabinets (attached to back wall)
			position: [-172.5, -90, -140],
			dimensions: [55, 80, 320]
		}, { // peninsula - countertop, overhangs main-space side for stools
			texture: "/maps/one/rock4.jpg",
			position: [-164, -47.5, -140],
			dimensions: [78, 5, 320]
		}, { // bathroom - side wall (faces main space)
			texture: "/maps/one/yellowcloth.jpg",
			position: [170, 0, 202.5],
			dimensions: [10, 260, 195]
		}, { // bathroom - back wall, left of door
			texture: "/maps/one/yellowcloth.jpg",
			position: [198.75, 0, 110],
			dimensions: [47.5, 260, 10]
		}, { // bathroom - back wall, right of door
			texture: "/maps/one/yellowcloth.jpg",
			position: [326.25, 0, 110],
			dimensions: [47.5, 260, 10]
		}, { // bathroom - header over door
			texture: "/maps/one/yellowcloth.jpg",
			position: [262.5, 102.5, 110],
			dimensions: [80, 55, 10]
		}]
	}
};
