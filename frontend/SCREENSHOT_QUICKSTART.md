# 📸 Quick Screenshot Guide

## TL;DR

1. **Create folder:** `screenshots/`
2. **Take screenshots** and save with descriptive names
3. **Add to README:**
   ```markdown
   ![Description](screenshots/filename.png)
   ```
4. **Commit:**
   ```bash
   git add screenshots/ README.md
   git commit -m "docs: add screenshots"
   ```

---

## Take Screenshots (macOS)

```bash
# Full screen → saves to Desktop
Cmd + Shift + 3

# Select area → saves to Desktop  
Cmd + Shift + 4

# Copy to clipboard (no file)
Add Ctrl to above commands
```

---

## Take Screenshots (Windows)

```bash
# Full screen → saves to Pictures/Screenshots
Win + PrtScn

# Select area → opens in Snipping Tool
Win + Shift + S

# Active window
Alt + PrtScn
```

---

## What to Capture

### Must-Have Screenshots:

1. **Landing Page** - First view of app
2. **Analysis Results** - Top 10 roads list
3. **Map Views** - Both Leaflet and ArcGIS
4. **Features in Action** - Zoom, layer control, etc.

### Nice-to-Have:

5. **Filter Controls** - Dropdown menus
6. **Sidebar Collapsed** - Full-screen map
7. **Different Map Styles** - Satellite, dark mode
8. **Mobile View** (optional)

---

## Add to README.md

### Basic (Markdown)
```markdown
## Screenshots

### Main Interface
![Main Interface](screenshots/main.png)
```

### With Size Control (HTML)
```markdown
<img src="screenshots/main.png" alt="Main Interface" width="800">
```

### Centered
```markdown
<p align="center">
  <img src="screenshots/main.png" alt="Main Interface" width="800">
</p>
```

### Side by Side
```markdown
<p align="center">
  <img src="screenshots/leaflet.png" alt="Leaflet" width="400">
  <img src="screenshots/arcgis.png" alt="ArcGIS" width="400">
</p>
```

---

## File Structure

```
frontend/
├── screenshots/
│   ├── 01-main-interface.png
│   ├── 02-analysis-results.png
│   ├── 03-leaflet-map.png
│   ├── 04-arcgis-map.png
│   ├── 05-layer-control.png
│   ├── 06-auto-zoom.png
│   └── 07-sidebar-collapsed.png
├── README.md  ← Add references here
└── ...
```

---

## Git Commands

```bash
# Create screenshots folder
mkdir screenshots

# Take screenshots and save them in screenshots/

# Add to git
git add screenshots/

# Check what's added
git status

# Commit
git commit -m "docs: add application screenshots"

# Push
git push
```

---

## Tips

✅ **DO:**
- Use descriptive filenames
- Keep files under 500KB
- Use PNG for screenshots
- Add alt text for accessibility
- Number files for ordering (01-, 02-, etc.)

❌ **DON'T:**
- Upload huge files (>1MB)
- Use random filenames (screenshot123.png)
- Forget alt text
- Take blurry screenshots
- Include sensitive data

---

## Compress Images (Optional)

If files are too large:

### Online Tools
- [TinyPNG](https://tinypng.com)
- [Squoosh](https://squoosh.app)

### Command Line (macOS)
```bash
# Install ImageMagick
brew install imagemagick

# Compress
mogrify -resize 1200x -quality 85 screenshots/*.png
```

---

## Example README Section

```markdown
## 📸 Screenshots

### Landing Page
![Landing Page](screenshots/01-landing.png)

### Analysis Results  
![Results](screenshots/02-results.png)

### Map Providers
<p align="center">
  <img src="screenshots/03-leaflet.png" width="400">
  <img src="screenshots/04-arcgis.png" width="400">
</p>
```

---

## Done! ✅

Your screenshots are now:
- ✅ In the `screenshots/` folder
- ✅ Referenced in README.md
- ✅ Committed to git
- ✅ Visible on GitHub

---

**Need more help?** See [HOW_TO_ADD_SCREENSHOTS.md](HOW_TO_ADD_SCREENSHOTS.md)
