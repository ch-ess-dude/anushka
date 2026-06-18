# Anushka Birthday Site

A simple editable one-page birthday website for Anushka, nicknamed “Miss CEO”. It uses plain HTML, CSS, and JavaScript with no heavy dependencies.

## Files

- `index.html` — main page content and modal message placeholder.
- `styles.css` — colors, layout, gift box design, and animations.
- `script.js` — ribbon drag/click interaction and modal controls.

## How to Open

Option 1: Double-click `index.html` and it will open in your browser.

Option 2: Run a small local server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## How to Edit

- Change the heading in `index.html` where it says `Happy Birthday, Miss CEO!`.
- Change the short line under it where it says `Have a great day`.
- Replace the modal placeholder text in the `messageModal` section of `index.html`.
- Edit theme colors in the `:root` section of `styles.css`.
- Adjust animation timing with `--float-speed`, `--sparkle-speed`, `DRAG_TO_OPEN`, and `MODAL_DELAY`.

## Interaction

Drag the bow/ribbon sideways to open the present. A simple click or tap also opens it, which keeps the experience reliable on phones and trackpads.
