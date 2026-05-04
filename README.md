# Reel — Video Editor Portfolio

A minimal, Apple-inspired single-page portfolio. Plain HTML, CSS, JS. No build step.

## Open in VS Code
1. Open the `video-portfolio` folder in VS Code.
2. Install the **Live Server** extension (right-click `index.html` → "Open with Live Server").
   - Or just double-click `index.html` to open in a browser.

## Add / replace your videos
1. Drop your `.mp4` files into the `/videos` folder.
2. (Optional) Drop a poster image (jpg/png) for each video into `/thumbs`.
3. Open **`videos.js`** and edit the list:

```js
{
  title: "Project Name",
  category: "Commercial · 2025",
  src: "videos/your-file.mp4",
  poster: "thumbs/your-file.jpg"  // optional
}
```

That's it. The grid, hover-to-play, and lightbox all wire up automatically.

## Customize
- Colors / fonts → `styles.css` (top `:root` block)
- Hero text, About, Contact email → `index.html`
- Brand name "Reel" → `index.html` (`.brand`)

## Files
- `index.html` — page structure
- `styles.css` — all styling and animations
- `videos.js` — **your video list (edit this)**
- `app.js` — interactions (don't need to touch)
- `videos/` — your .mp4 files
- `thumbs/` — your poster images
