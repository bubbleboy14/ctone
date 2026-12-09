import os
mdir = os.path.join("js", "morphs")
cdir = os.path.join("js", "custom")
tdir = os.path.join("js", "templates")
edir = os.path.join("js", "environments")
wdir = os.path.join("js", "worlds")

syms = {
	mdir: ["one"],
	cdir: ["one"],
	tdir: ["one"],
	edir: ["one"],
	wdir: ["one"],
	"maps": ["one"],
	"models": ["one"],
	"audio": ["one"]
}
routes = {
	"/audio": "audio"
}
requires = ["ctzero"]