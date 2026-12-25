# KaijuWolf Worlds

A site where friends can download my Minecraft worlds.

| File | Job |
|---|---|
| `index.html` | The bones: what is on the page |
| `style.css` | The paint: colors, sizes, layout |
| `script.js` | The brain: reads the list and builds the cards |
| `worlds.json` | The list of worlds. **This is the one you edit most.** |

## Add a world

1. Close the world in Minecraft. Copy its folder from `%appdata%\.minecraft\saves`.
2. Zip the **copy**, with a simple name like `sky-base.zip`.
   - If other people played in it, delete their files from the copy's `playerdata` folder first.
   - Check signs and books for real names or addresses.
3. Under 25 MB: put the zip in `downloads`. Bigger: upload it to Google Drive and use the share link.
4. Put a screenshot in `pictures`. (F2 takes one. They save in `%appdata%\.minecraft\screenshots`.)
5. Add the world to `worlds.json`:

```json
{
  "name": "Sky Base",
  "version": "1.21.11",
  "size": "18 MB",
  "mods": "",
  "story": "What is cool about it, in your words.",
  "picture": "pictures/sky-base.png",
  "download": "downloads/sky-base.zip"
}
```

Put a comma between worlds, but not after the last one. Leave `mods` as `""` if the world is plain Minecraft. Leave `download` as `""` to show "Coming soon".

## Try it on your computer

Double-clicking `index.html` will not load the worlds. Open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then go to http://localhost:8000
