#!/bin/bash
# Builds the Work-section tiles in public/work/<slug>/ from media/raw. Run from anywhere.
# Stills: shot.jpg (1662x1080). Videos: tile.mp4 (source resolution and frame rate, muted).
set -e
cd "$(dirname "$0")/../raw"; PUB=../../public/work; BG=0x0a0a0a
R() { ls -d $1-[0-9]* | head -1; }   # folder names carry an order number, e.g. satgaze-2
still() { ffmpeg -y -loglevel error "$@"; }
loop() { # loop <in> <slug> <canvas w:h> [start dur] : whole frame, never cropped
  # Best quality: the source's own frame rate, its full resolution (canvas = 1662:1080 for 1080p
  # sources, 1108:720 for 720p ones, so nothing is scaled down), and a near-lossless encode.
  mkdir -p $PUB/$2
  ffmpeg -y -loglevel error ${4:+-ss $4 -t $5} -i "$1" -an -vf "scale=$3:force_original_aspect_ratio=decrease:flags=lanczos,pad=$3:-1:-1:color=$BG,setsar=1" -c:v libx264 -crf ${CRF:-18} -preset slower -pix_fmt yuv420p -movflags +faststart $PUB/$2/tile.mp4
  # preview.mp4 is what the grid plays: small and 30 fps, because four full-size 60 fps videos
  # made the page scroll badly. The full-quality tile.mp4 loads on hover and in the detail view.
  ffmpeg -y -loglevel error -i $PUB/$2/tile.mp4 -an -vf "scale=696:-2:flags=lanczos,fps=30" -c:v libx264 -crf 24 -preset slower -pix_fmt yuv420p -movflags +faststart $PUB/$2/preview.mp4
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $PUB/$2/tile.mp4)
  ffmpeg -y -loglevel error -ss $(echo "$D*0.3" | bc) -i $PUB/$2/tile.mp4 -frames:v 1 -q:v 1 $PUB/$2/shot.jpg
}
# Hardware shows only the traces view, never a 3D or solder-mask render.
# Tile still = white-on-black traces (pcb-recolor.py), hover / detail view = KiCad's red and blue.
P=$(R sensei-puck)/pcb; O=$(R openchess)/pcb
mkdir -p $PUB/sensei-puck $PUB/openchess
fit() { # fit <in> <out> : any image onto a 1662x1080 tile, never cropped
  still -f lavfi -i color=$BG:s=1662x1080 -i "$1" -filter_complex "[1]scale=1582:1000:force_original_aspect_ratio=decrease[a];[0][a]overlay=(W-w)/2:(H-h)/2" -frames:v 1 -q:v 1 "$2"
}
board() { # board <pcb prefix> <slug> <out prefix>
  python3 ../tools/pcb-recolor.py $1-traces-top.svg $(dirname $1)/palettes >/dev/null
  fit $(dirname $1)/palettes/$(basename $1)-traces-top-mono-dark.png $PUB/$2/${3}shot.jpg
  fit $1-traces-top.png $PUB/$2/${3}traces.jpg
  fit $1-traces-bottom.png $PUB/$2/${3}traces-bottom.jpg
}
board $P/puck sensei-puck ""
board $O/board openchess ""
board $O/controller openchess ctrl-
# Tapescope stills for the detail view
mkdir -p $PUB/tapescope; T=$(R tapescope)
fit $T/cells-3d-IM2.webp $PUB/tapescope/cells.jpg; fit $T/landing.webp $PUB/tapescope/landing.jpg
# Demo videos: full frame, same 277:180 shape (16:9 and 16:10 clips get thin black bars)
# Satgaze: the opening zoom from the whole Earth into the satellite cloud
loop $(R satgaze)/x-2026-05-18.mp4 satgaze 1108:720 0.3 4.4
loop stickerz/launch-16x9-IM1.mp4 stickerz 1662:1080
# Tapescope is very dense; CRF 23 keeps it visually clean at half the size of the source
CRF=23 loop $(R tapescope)/tapescope-x-clip-34-42-IM1.mp4 tapescope 1662:1080
# Pathfinding: the stretch where Dijkstra floods a binary-tree maze and draws the path
loop $(R pathfinding)/youtube.mp4 pathfinding 1662:1080 60.5 11.5
ls -la $PUB/*/
