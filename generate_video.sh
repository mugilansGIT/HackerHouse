#!/bin/bash
set -e

mkdir -p public src/assets/images

# Generate high energy teaser video matching user request
ffmpeg -y \
  -f lavfi -i "color=c=0x0b5431:s=1280x720:d=24" \
  -f lavfi -i "sine=f=130:b=4:d=24,volume=0.8" \
  -f lavfi -i "sine=f=260:b=4:d=24,volume=0.5" \
  -filter_complex "
    [1][2]amix=inputs=2[aout];
    [0]drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='WTF IS HACKER HOUSE GOA\?':fontcolor=0xecee25:fontsize=52:x=(w-text_w)/2:y=(h-text_h)/2:enable='between(t,0,3)',
       drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='THE MOST REFERRED CASE STUDY':fontcolor=0xffffff:fontsize=46:x=(w-text_w)/2:y=(h-text_h)/2-30:enable='between(t,3,7)',
       drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='OF HACKER HOUSES':fontcolor=0xecee25:fontsize=52:x=(w-text_w)/2:y=(h-text_h)/2+30:enable='between(t,3,7)',
       drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='HHG 2 • THIS DIWALI':fontcolor=0xecee25:fontsize=60:x=(w-text_w)/2:y=(h-text_h)/2:enable='between(t,7,11)',
       drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='2\:47 PM STUDIO':fontcolor=0xffffff:fontsize=56:x=(w-text_w)/2:y=(h-text_h)/2-40:enable='between(t,11,15)',
       drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='x NUKELANCERS PRODUCTIONS':fontcolor=0xecee25:fontsize=42:x=(w-text_w)/2:y=(h-text_h)/2+30:enable='between(t,11,15)',
       drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='BUILD • SCALE • LAUNCH • PARTY':fontcolor=0xffffff:fontsize=48:x=(w-text_w)/2:y=(h-text_h)/2:enable='between(t,15,19)',
       drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='DEMO DAY • GOA 2026':fontcolor=0xecee25:fontsize=56:x=(w-text_w)/2:y=(h-text_h)/2:enable='between(t,19,24)'
    [vout]" \
  -map "[vout]" -map "[aout]" \
  -c:v libx264 -pix_fmt yuv420p -r 30 -c:a aac -b:a 128k public/Prehype.mp4

cp public/Prehype.mp4 src/assets/images/Prehype.mp4
echo "Video created successfully!"
