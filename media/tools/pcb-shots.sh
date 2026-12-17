#!/bin/bash
# Usage: pcb-shots.sh <board.kicad_pcb> <out-dir> <name>
# Makes matching images of a KiCad board: bare black board (top/bottom, transparent),
# angled 3D view with components, and a traces view (copper fills removed) on black.
set -e
PCB="$1"; OUT="$2"; NAME="$3"
K=/Applications/KiCad/KiCad.app/Contents/MacOS/kicad-cli
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd); W=$(mktemp -d)
cp "$PCB" "$W/full.kicad_pcb"; PRO="${PCB%.kicad_pcb}.kicad_pro"
python3 -I - "$W" <<'PY'
import sys
w=sys.argv[1]; s=open(w+'/full.kicad_pcb').read()
def strip(s,tag):
    out=[];i=0
    while True:
        j=s.find('('+tag,i)
        while j!=-1 and s[j+len(tag)+1] not in ' \n\t)': j=s.find('('+tag,j+1)
        if j==-1: out.append(s[i:]);break
        out.append(s[i:j]);d=0;k=j;q=False
        while True:
            c=s[k]
            if c=='"' and s[k-1]!='\\': q=not q
            elif not q:
                if c=='(':d+=1
                elif c==')':
                    d-=1
                    if d==0:break
            k+=1
        i=k+1
    return ''.join(out)
import re
# make sure the 3D render uses black solder mask + white silkscreen, like a real black PCB
def setcolor(s,typ,col):
    s=re.sub(r'(\(type "%s"\)\n)\s*\(color "[^"]*"\)\n'%typ, r'\1', s)  # drop any existing colour
    return re.sub(r'(\(type "%s"\)\n)'%typ, lambda m: m.group(1)+'\t\t\t\t(color "%s")\n'%col, s)
if '(stackup' not in s:  # board has no stackup: add a plain 2-layer one so colours can be set
    s=s.replace('(setup\n','(setup\n\t\t(stackup\n\t\t\t(layer "F.SilkS"\n\t\t\t\t(type "Top Silk Screen")\n\t\t\t)\n\t\t\t(layer "F.Mask"\n\t\t\t\t(type "Top Solder Mask")\n\t\t\t\t(thickness 0.01)\n\t\t\t)\n\t\t\t(layer "F.Cu"\n\t\t\t\t(type "copper")\n\t\t\t\t(thickness 0.035)\n\t\t\t)\n\t\t\t(layer "dielectric 1"\n\t\t\t\t(type "core")\n\t\t\t\t(thickness 1.51)\n\t\t\t\t(material "FR4")\n\t\t\t\t(epsilon_r 4.5)\n\t\t\t\t(loss_tangent 0.02)\n\t\t\t)\n\t\t\t(layer "B.Cu"\n\t\t\t\t(type "copper")\n\t\t\t\t(thickness 0.035)\n\t\t\t)\n\t\t\t(layer "B.Mask"\n\t\t\t\t(type "Bottom Solder Mask")\n\t\t\t\t(thickness 0.01)\n\t\t\t)\n\t\t\t(layer "B.SilkS"\n\t\t\t\t(type "Bottom Silk Screen")\n\t\t\t)\n\t\t\t(copper_finish "None")\n\t\t\t(dielectric_constraints no)\n\t\t)\n',1)
for t in ('Top Solder Mask','Bottom Solder Mask'): s=setcolor(s,t,'Black')
for t in ('Top Silk Screen','Bottom Silk Screen'): s=setcolor(s,t,'White')
open(w+'/full.kicad_pcb','w').write(s)
open(w+'/bare.kicad_pcb','w').write(strip(s,'model'))
open(w+'/traces.kicad_pcb','w').write(strip(s,'zone'))
PY
for v in full bare traces; do [ -f "$PRO" ] && cp "$PRO" "$W/$v.kicad_pro"; done
cd "$W"
$K pcb render -o "$OUT/$NAME-black-top.png" -w 2000 -h 2000 --quality high --preset follow_pcb_editor --background transparent --side top bare.kicad_pcb >/dev/null
$K pcb render -o "$OUT/$NAME-black-bottom.png" -w 2000 -h 2000 --quality high --preset follow_pcb_editor --background transparent --side bottom bare.kicad_pcb >/dev/null
$K pcb render -o "$OUT/$NAME-3d.png" -w 2400 -h 1800 --quality high --preset follow_pcb_editor --background transparent --perspective --rotate '-35,0,30' --zoom ${ZOOM:-0.85} full.kicad_pcb >/dev/null
CU=$(grep -o '"[A-Za-z0-9]*\.Cu"' full.kicad_pcb | sort -u | tr -d '"' | grep -v '^F.Cu$' | grep -v '^B.Cu$' | tr '\n' ',')
$K pcb export svg -o t-top.svg --mode-single --layers "B.Cu,${CU}F.Cu,F.SilkS,Edge.Cuts" --page-size-mode 2 --exclude-drawing-sheet traces.kicad_pcb >/dev/null
$K pcb export svg -o t-bottom.svg --mode-single --mirror --layers "F.Cu,${CU}B.Cu,B.SilkS,Edge.Cuts" --page-size-mode 2 --exclude-drawing-sheet traces.kicad_pcb >/dev/null
for s in top bottom; do
  printf '<body style="margin:0;background:#0a0a0a;display:grid;place-items:center;height:100vh"><img src="t-%s.svg" style="width:90vmin;height:90vmin;object-fit:contain">' $s > t-$s.html
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=1000,1000 --screenshot="$OUT/$NAME-traces-$s.png" "file://$W/t-$s.html" 2>/dev/null
  cp t-$s.svg "$OUT/$NAME-traces-$s.svg"
done
rm -rf "$W"; ls "$OUT" | grep "^$NAME-"
