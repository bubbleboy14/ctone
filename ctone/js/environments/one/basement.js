// basement - one low room (400 x 800, 160 tall: floor y=-80), poured concrete, chainlink storage
// cages down the right side (x 100 to 200: the back one, z -400 to -100, has the subscape
// circuit's power lever - the backhalls'; the front one, z 100 to 400, gates into the front
// utility area - water heater, boxes - behind the fence at z=100). utility shelves along the
// left wall and in the cages, a workbench by them. (the building world's doors: the west wall -
// the backhalls; and the hole in the south wall - the splitroom)
var P = Math.PI, P2 = P / 2;

environments.one.basement = {
	texture: "/maps/one/cement.jpg", // (poured concrete walls and ceiling - see shell.floor)
	scuff: "worn", // (lightly - see zero.core.util.scuff())
	shadows: true,
	shell: {
		dimensions: [400, 160, 800],
		floor: { // bare cement, a little darker than the walls
			texture: "/maps/one/cement.jpg",
			repeat: [3.2, 6.4], // (~125 units a tile)
			material: { color: 0xb8b5ae }
		}
	},
	electrical: {
		circuits: {
			default: {
				building: {
					subscape: {} // (the backhalls', and what's off them - see the lever)
				}
			}
		},
		appliances: {
			panel: {
				parts: [{ // the back cage's lever: subscape (the backhalls and what's off them - their lights,
					// the back elevator...). sticky: it shows the circuit as it is (it might've been cut
					// elsewhere - eg the machine room's breaker - see zero.core.Panel.Flipper)
					position: [160, 0, -400],
					lever: [{ circuit: "subscape", sticky: true }]
				}, {
					position: [-200, 0, -200],
					rotation: [0, P2, 0],
					switch: [{ circuit: "bulb0" }]
				}, { // left wall, just outside the front utility area's fence (z 100) - its light
					position: [-200, 0, 70],
					rotation: [0, P2, 0],
					switch: [{ circuit: "bulb1", off: true }] // (starts off)
				}]
			},
			gate: {
				parts: [{
					position: [150, -30, -100],
					rotation: [0, P, 0],
					variety: "chain"
				}, {
					position: [100, -30, 350],
					rotation: [0, P2, 0],
					variety: "chain"
				}]
			},
			bulb: {
				circuit: "building",
				parts: [{
					invariance: 2,
					intensity: 0.3,
					position: [0, 76, 0],
					rotation: [P, 0, 0]
				}, { // over the front utility area (water heater, boxes) - dim, and it flickers
					flickRate: 3,
					invariance: 3,
					intensity: 0.25,
					position: [-80, 76, 250],
					rotation: [P, 0, 0]
				}]
			},
			waterheater: {
				circuit: "building",
				parts: [{
					variety: "rusty",
					position: [-30, -20, 350],
					rotation: [0, Math.PI, 0]
				}]
			}
		}
	},
	fixtures: { // unpowered built-ins (no circuit)
		carpentry: {
			parts: [{ // left wall: two utility shelves (130 tall: center = floor + 65), facing in
				variety: "utilityshelf",
				style: "steel",
				scuff: "worn",
				position: [-179, -15, -350],
				rotation: [0, P2, 0]
			}, {
				variety: "utilityshelf",
				style: "steel",
				scuff: "worn",
				position: [-179, -15, -255], // (just past the light switch, at z -200)
				rotation: [0, P2, 0]
			}, { // ... and a workbench (72 tall: center = floor + 36)
				variety: "table",
				style: "wood",
				wear: "dingy",
				scuff: "scuffed",
				width: 120,
				depth: 50,
				legs: { length: 72, width: 5 },
				position: [-174, -44, -60],
				rotation: [0, P2, 0]
			}, { // back cage: a shelf on its right wall
				variety: "utilityshelf",
				style: "wood",
				wear: "dingy",
				scuff: "worn",
				position: [179, -15, -250],
				rotation: [0, -P2, 0]
			}, { // front cage: black wire shelving on its right wall - a hammer on its middle shelf
				// (for the boards over the hole - see the building world, zero.core.Boards)
				variety: "utilityshelf",
				style: "black",
				scuff: "worn",
				items: [{
					thing: "Tool", kind: "tool", name: "hammer",
					position: [0, 7.6, 0] // (the middle board's top: 6)
				}],
				position: [179, -15, 250],
				rotation: [0, -P2, 0]
			}]
		}
	},
	clutter: { // (presets - see zero.base.clutter)
		parts: [{ // cardboard boxes, by the water heater
			variety: "boxes",
			position: [-100, 0, 350]
		}, { // back cage, by the power lever
			variety: "boxes",
			position: [150, 0, -350],
			size: 30
		}]
	},
	wall: {
		material: {
			transparent: true,
			side: THREE.DoubleSide
		},
		parts: [{
			texture: "/maps/one/chainlink6.png",
			planeGeometry: true,
			noshad: true,
			scale: [3, 1, 1],
			rotation: [0, P2, 0],
			position: [100, -30, -250]
		}, {
			texture: "/maps/one/chainlink6.png",
			planeGeometry: true,
			noshad: true,
			scale: [3, 1, 1],
			position: [-50, -30, 100]
		}, {
			texture: "/maps/one/chainlink5.png",
			planeGeometry: true,
			noshad: true,
			scale: [2, 1, 1],
			rotation: [0, P2, 0],
			position: [100, -30, 200]
		}]
	}
};