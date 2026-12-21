// building - the first world: zones (one per environment) and the doors (portals) between them -
// imported by vu.build.world (the zone builder's "import world"): it makes the zones its importer
// doesn't have yet, adds each door (and syncs it with this, if it's changed), and links them up.
// directions: north is -z (the way the camera faces as a page loads), east +x. walls (see
// zero.core.Thing.wallStick()): 0 north, 1 east, 2 south, 3 west.
// links: two-way doors - a and b: each end's zone (by its id in zones) and spot on a wall (wall,
// position - its center; opts - eg a smaller planeGeometry, or block: boarded up - see
// zero.core.Boards), over door's defaults (a flat portal: planeGeometry [w, h], texture)
(function() {
const hole = { // a hole in the wall (a cracked-plaster edge around it - transparent beyond that)
	planeGeometry: [90, 90],
	texture: "/maps/one/hole.png",
	material: { transparent: true, color: 0xb8b5ae } // (tinted to the cement walls)
};
worlds.one.building = {
	name: "building",
	blurb: "the apartment building - its elevator's landings lead off to the suite and the studio, and its laundry room down to the splitroom (somebody's squatting in a corner of its top level, walled off from the main elevator's machine - its door from the apartment's boarded up, so the way in's a hole in the wall, crawling), which leads on to the backhalls - and, through a boarded-up hole in the wall, the basement, which has a back door to the backhalls. off the backhalls' other side are the machine room (behind the gate up top), the trash room (down at the bottom - the compactor, under the building's trash chute), the sewage room (beside it - the ejector every drain in the building runs to, and the grease trap), the air room (the air handler that feeds every vent), the gymjail (a fancy gym over a jail) and the back elevator's two-story machine room, with doors on the top level (right across from the basement's back door) and the level below. and behind the suite's trophy case, a secret door: a private elevator - three fancy landings, and a very fancy elevator - down to the gymjail's gym and its jail - and, at the bottom, the building's old incinerator (\"decommissioned\" - but somebody keeps it lit), which has a door to the backhalls' bottom level too",
	zones: {
		apartment: { environment: "one.apartment", name: "apartment" },
		suite: { environment: "one.suite", name: "suite" },
		studio: { environment: "one.studio", name: "studio" },
		splitroom: { environment: "one.splitroom", name: "splitroom" },
		backhalls: { environment: "one.backhalls", name: "backhalls" },
		basement: { environment: "one.basement", name: "basement" },
		machineroom: { environment: "one.machineroom", name: "machineroom" },
		elevatorroom: { environment: "one.elevatorroom", name: "elevatorroom" },
		trashroom: { environment: "one.trashroom", name: "trashroom" },
		sewageroom: { environment: "one.sewageroom", name: "sewageroom" },
		airroom: { environment: "one.airroom", name: "airroom" },
		gymjail: { environment: "one.gymjail", name: "gymjail" },
		secretelevator: { environment: "one.secretelevator", name: "secretelevator" },
		incineratorroom: { environment: "one.incineratorroom", name: "incineratorroom" }
	},
	door: { // (70 wide, 170 tall: ~80x195cm at the suite's and studio's ~1.15cm/unit)
		planeGeometry: [70, 170],
		texture: "/maps/one/woodoor.jpg"
	},
	links: [{
		name: "apartment-suite",
		// the apartment's 3rd floor (the elevator's top landing): the east hallway's north end (the
		// hallway: x 160 to 250, its floor's top at y 75)
		a: { zone: "apartment", wall: 0, position: [205, 160, -249] },
		// the suite's living room: the south wall's east side (between the fish tank, x 110-190, and
		// the ficus in the corner - left of the couch, behind it; floor y -130)
		b: { zone: "suite", wall: 2, position: [300, -45, 449] }
	}, {
		name: "apartment-studio",
		// the apartment's 2nd floor: the west hallway's north end (x -250 to -160, its top at y -125)
		a: { zone: "apartment", wall: 0, position: [-205, -40, -249] },
		// the studio: the south wall's west side (past the kitchen's galley, which ends at z 80;
		// floor y -130)
		b: { zone: "studio", wall: 2, position: [-230, -45, 299] }
	}, {
		name: "apartment-splitroom",
		// the apartment's laundry room (bottom level): the north end of its east side passage (x 160
		// to 250, behind the inner wall - its mouth blocked by boxes), under the 2nd floor's east
		// hallway (its underside at y -135: 165 of headroom over the floor, y -300), so a little
		// shorter door
		a: { zone: "apartment", wall: 0, position: [205, -220, -249], opts: { planeGeometry: [70, 160] } },
		// the splitroom's middle level: the small south room (behind the brick wall), the south
		// wall's east side. only 150 of headroom there (floor y -80, the top slab's underside at
		// 70), so a shorter door
		b: { zone: "splitroom", wall: 2, position: [130, -10, 399], opts: { planeGeometry: [60, 140] } }
	}, {
		name: "splitroom-backhalls",
		// the splitroom's middle level: the small south room's west wall (z 210 to 400 - its
		// headroom: 150, as above)
		a: { zone: "splitroom", wall: 3, position: [-299, -10, 305], opts: { planeGeometry: [60, 140] } },
		// the backhalls' top level (its floor's top at y 90, the ceiling at 250: 160 of headroom):
		// the east wall's south end, past the metal gate (z 180)
		b: { zone: "backhalls", wall: 1, position: [59, 165, 330], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "splitroom-backhalls-lower",
		// the same spots, a level down: the splitroom's bottom level (floor y -240, the middle
		// slab's underside at -90: 150 of headroom)...
		a: { zone: "splitroom", wall: 3, position: [-299, -170, 305], opts: { planeGeometry: [60, 140] } },
		// ... and the backhalls' middle level (its floor's top at y -80, the top level's underside
		// at 80: 160 of headroom)
		b: { zone: "backhalls", wall: 1, position: [59, -5, 330], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "apartment-splitroom-upper",
		// the same spots as apartment-splitroom, a level up on the apartment's end: its 2nd floor
		// (the first above the laundry room): the east hallway's north end (its top at y -125;
		// mirroring the studio's door, on the west hallway)...
		// boarded up, from this side (knock them off with a hammer - see zero.core.Boards)...
		a: { zone: "apartment", wall: 0, position: [205, -40, -249], opts: {
			block: { variety: "boards" }
		} },
		// ... and the splitroom's top level (floor y 80, the ceiling at 240: 160 of headroom): the
		// south wall's east side - into the squat (its south part, behind the brick wall: its way in's
		// a hole through that) - the boards' backs (the same boards)
		b: { zone: "splitroom", wall: 2, position: [130, 155, 399], opts: {
			planeGeometry: [70, 150],
			block: { variety: "boards", back: true }
		} }
	}, {
		name: "basement-splitroom",
		// not a door - a hole knocked in the wall (90 across: its dark middle ~45), low down
		// the basement's south wall, in the front utility area: west of the boxes by the water
		// heater (floor y -80) - boarded up (from this side: knock them off with a hammer - eg the
		// one in the front cage - see zero.core.Boards)...
		a: { zone: "basement", wall: 2, position: [-155, -35, 399], opts: Object.assign({
			block: { variety: "boards", width: 72, height: 62 }
		}, hole) },
		// ... and the splitroom's middle level (floor y -80): the north wall's west side (just
		// east of the foot of the flight up to the top) - the boards' backs, through the hole
		// (they're the same boards: knocked off over there, they're gone here too)
		b: { zone: "splitroom", wall: 0, position: [-120, -35, -399], opts: Object.assign({
			block: { variety: "boards", width: 72, height: 62, back: true }
		}, hole) }
	}, {
		name: "basement-backhalls",
		// the basement (floor y -80, ceiling 80: 160 of headroom): the west wall's north part,
		// between the light switch (z -200) and the workbench (z -120 to 0)...
		a: { zone: "basement", wall: 3, position: [-199, -10, -155], opts: { planeGeometry: [60, 140] } },
		// ... and the backhalls' top level (floor y 90, ceiling 250): the east wall's north part,
		// just south of the elevator's call button (z -200)
		b: { zone: "backhalls", wall: 1, position: [59, 165, -110], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "backhalls-machineroom",
		// the backhalls' top level: the west wall's south end, past the metal gate (z 180) - across
		// from the door to the splitroom (160 of headroom)...
		a: { zone: "backhalls", wall: 3, position: [-59, 165, 330], opts: { planeGeometry: [70, 150] } },
		// ... and the machine room's east wall, south side (floor y -120)
		b: { zone: "machineroom", wall: 1, position: [249, -35, 100] }
	}, {
		name: "backhalls-elevatorroom",
		// the backhalls' middle level (its floor's top at y -80: 160 of headroom): the west wall's
		// north part...
		a: { zone: "backhalls", wall: 3, position: [-59, -5, -110], opts: { planeGeometry: [70, 150] } },
		// ... and the elevator machine room's bottom story (floor y -170 - the machine's): the east
		// wall
		b: { zone: "elevatorroom", wall: 1, position: [199, -95, 120], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "backhalls-elevatorroom-upper",
		// the same spots, a level up: the backhalls' top level (floor y 90)...
		a: { zone: "backhalls", wall: 3, position: [-59, 165, -110], opts: { planeGeometry: [70, 150] } },
		// ... and the elevator machine room's top story (on the grate - its top at y 0)
		b: { zone: "elevatorroom", wall: 1, position: [199, 75, 120], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "backhalls-trashroom",
		// the backhalls' bottom level (floor y -250 - the middle level's underside at -90: 160 of
		// headroom): the west wall's south end - under the door to the machine room...
		a: { zone: "backhalls", wall: 3, position: [-59, -175, 330], opts: { planeGeometry: [70, 150] } },
		// ... and the trash room's east wall, south side (floor y -110)
		b: { zone: "trashroom", wall: 1, position: [199, -35, 100], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "backhalls-sewageroom",
		// the backhalls' bottom level: the west wall's north side (south of the elevator's panels, z -200)...
		a: { zone: "backhalls", wall: 3, position: [-59, -175, -100], opts: { planeGeometry: [70, 150] } },
		// ... and the sewage room's east wall, south side (floor y -110)
		b: { zone: "sewageroom", wall: 1, position: [179, -35, 60], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "backhalls-airroom",
		// the backhalls' middle level: the west wall's south end (between the machine room's door, over it, and the
		// trash room's, under it)...
		a: { zone: "backhalls", wall: 3, position: [-59, -5, 330], opts: { planeGeometry: [70, 150] } },
		// ... and the air room's east wall, south side (floor y -120)
		b: { zone: "airroom", wall: 1, position: [179, -45, 100], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "backhalls-gymjail",
		// the backhalls' middle level (floor y -80): the east wall's north part (under the basement's door)...
		a: { zone: "backhalls", wall: 1, position: [59, -5, -110], opts: { planeGeometry: [70, 150] } },
		// ... and the gymjail's top story - the gym, on the grate (its top at y 0): the west wall
		b: { zone: "gymjail", wall: 3, position: [-219, 75, 120], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "backhalls-gymjail-lower",
		// the same spot, a level down: the backhalls' bottom level (floor y -250)...
		a: { zone: "backhalls", wall: 1, position: [59, -175, -110], opts: { planeGeometry: [70, 150] } },
		// ... and the gymjail's bottom story - the jail (floor y -170)
		b: { zone: "gymjail", wall: 3, position: [-219, -95, 120], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "gymjail-secretelevator",
		// the gymjail's gym (on the grate - its top at y 0): the east wall, between the treadmills and the bike...
		a: { zone: "gymjail", wall: 1, position: [219, 80, 40], opts: { planeGeometry: [70, 160] } },
		// ... and the secret elevator's middle landing (its floor at y -130): the west wall, north part
		b: { zone: "secretelevator", wall: 3, position: [-209, -50, -100], opts: { planeGeometry: [70, 160] } }
	}, {
		name: "gymjail-secretelevator-lower",
		// the gymjail's jail (floor y -170): the east wall, between the cells and the guard's desk...
		a: { zone: "gymjail", wall: 1, position: [219, -90, 40], opts: { planeGeometry: [70, 160] } },
		// ... and the secret elevator's bottom landing (floor y -500): the west wall, north part
		b: { zone: "secretelevator", wall: 3, position: [-209, -420, -100], opts: { planeGeometry: [70, 160] } }
	}, {
		name: "backhalls-incineratorroom",
		// the backhalls' bottom level (floor y -250): the east wall, south of the jail's door...
		a: { zone: "backhalls", wall: 1, position: [59, -175, 110], opts: { planeGeometry: [70, 150] } },
		// ... and the incinerator room (floor y -150): its west wall, north part
		b: { zone: "incineratorroom", wall: 3, position: [-219, -75, -40], opts: { planeGeometry: [70, 150] } }
	}, {
		name: "incineratorroom-secretelevator",
		// the incinerator room: its east wall, north part...
		a: { zone: "incineratorroom", wall: 1, position: [219, -70, -140], opts: { planeGeometry: [70, 160] } },
		// ... and the secret elevator's bottom landing (floor y -500): the west wall, south part
		b: { zone: "secretelevator", wall: 3, position: [-209, -420, 100], opts: { planeGeometry: [70, 160] } }
	}, {
		name: "suite-secretelevator",
		// the suite's living room: the east wall, behind the trophy case (z 60 to 160 - floor y -130):
		// concealed (see zero.core.Thing.concealed()) - till the case is pushed aside (see
		// zero.core.Shelf.shove(): its conceals - the same key)...
		a: { zone: "suite", wall: 1, position: [549, -45, 110], opts: { concealed: "secretdoor" } },
		// ... and the secret elevator's top landing (its floor at y 240): the west wall, south part
		b: { zone: "secretelevator", wall: 3, position: [-209, 325, 100] }
	}]
};
})();
