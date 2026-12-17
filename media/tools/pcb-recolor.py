#!/usr/bin/env python3
"""Recolour a KiCad traces SVG (from pcb-shots.sh) into black-and-white site-theme palettes.
Usage: pcb-recolor.py <traces-top.svg> <out-dir>   -> <name>-<palette>.png + .svg"""
import sys, os, re, subprocess, tempfile
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
g = lambda l: f"oklch({l} 0 0)"
# keys: front copper, back copper, inner layers, silkscreen, white marks, board edge, background
P = {
 # White traces on the tile black, greys for the layers behind: matches the site's dot art.
 "mono-dark":  dict(f=g(1),  b=g(.4),  i=g(.58), s=g(.72), w=g(1), e=g(.5),  bg="#0a0a0a"),
 "mono-light": dict(f=g(0),  b=g(.74), i=g(.55), s=g(.5),  w=g(0), e=g(.42), bg="#ffffff"),
}
ROLE = {"C83434":"f","4D7FC4":"b","CE7D2C":"i","7FC87F":"i","F2EDA1":"s","FFFFFF":"w","D0D2CD":"e"}
src, out = sys.argv[1], sys.argv[2]
bottom = "bottom" in os.path.basename(src)
name = os.path.basename(src)[:-4]; svg = open(src).read(); os.makedirs(out, exist_ok=True)
for pal, c in P.items():
    def sub(m):
        r = ROLE.get(m.group(1).upper())
        if bottom and r in "fb": r = "b" if r == "f" else "f"   # the side facing you is the bright one
        return c[r] if r else m.group(0)
    s = re.sub(r"#([0-9A-Fa-f]{6})\b", sub, svg)
    p = os.path.join(out, f"{name}-{pal}.svg"); open(p, "w").write(s)
    with tempfile.TemporaryDirectory() as t:
        h = os.path.join(t, "p.html")
        open(h, "w").write(f'<body style="margin:0;background:{c["bg"]};display:grid;place-items:center;height:100vh"><img src="file://{os.path.abspath(p)}" style="width:90vmin;height:90vmin;object-fit:contain">')
        subprocess.run([CHROME,"--headless=new","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=2","--window-size=1000,1000",f"--screenshot={os.path.join(out, name+'-'+pal+'.png')}","file://"+h], stderr=subprocess.DEVNULL, check=True)
