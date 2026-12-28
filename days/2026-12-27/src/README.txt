How the pictures and films on this page were made. Everything is modelled in code; nothing is a photo.
1. fonts: Besley and Libre Franklin (SIL Open Font Licence) as .ttf in ../fonts next to this folder.
2. python tex.py               prints the bill, the slip and the stamp mark (PIL)
3. blender -b -P hero.py -- wide still      and the other scenes: dater, ballot, pump, cuba, darts, sea, popcorn, bits
   Usage is at the top of each file. Q=0.4 gives a quick draft. Blender 5.3, Cycles.
4. blender -b -P encode.py -- FOLDER NAME 24 LOW 48     frames to H.264
5. python pack.py              renders to the webp files in stills/
geo.mjs simplifies the coast lines for chart.js (npm: us-atlas, world-atlas, topojson-client).
