# 📸 How to Add Screenshots to README.md

## Quick Guide

### Step 1: Create a Screenshots Folder

```bash
mkdir screenshots
```

### Step 2: Take Screenshots

Take screenshots of your app and save them in the `screenshots/` folder with descriptive names:

```
screenshots/
├── 01-landing-page.png
├── 02-analysis-results.png
├── 03-map-zoom.png
├── 04-layer-control.png
├── 05-sidebar-collapsed.png
└── 06-arcgis-map.png
```

---

## Method 1: Simple Markdown (Recommended)

### Basic Syntax

```markdown
![Alt Text](path/to/image.png)
```

### Example in README.md

```markdown
## Screenshots

### Landing Page
![Landing Page](screenshots/01-landing-page.png)

### Analysis Results
![Analysis Results](screenshots/02-analysis-results.png)

### Map with Selected Road
![Map Zoom](screenshots/03-map-zoom.png)
```

---

## Method 2: HTML (More Control)

### With Size Control

```markdown
## Screenshots

<img src="screenshots/01-landing-page.png" alt="Landing Page" width="800">
```

### Centered Image

```markdown
<p align="center">
  <img src="screenshots/01-landing-page.png" alt="Landing Page" width="800">
</p>
```

### With Caption

```markdown
<p align="center">
  <img src="screenshots/01-landing-page.png" alt="Landing Page" width="800">
  <br>
  <em>Figure 1: Landing page with Leaflet map</em>
</p>
```

---

## Method 3: Side-by-Side Images

### Two Images Side by Side

```markdown
## Compare Map Providers

<p align="center">
  <img src="screenshots/leaflet-map.png" alt="Leaflet" width="400">
  <img src="screenshots/arcgis-map.png" alt="ArcGIS" width="400">
</p>
```

---

## Method 4: Clickable Images (Lightbox Effect)

### Make Image Link to Full Size

```markdown
[![Thumbnail](screenshots/01-landing-page.png)](screenshots/01-landing-page.png)
```

### Link to External URL

```markdown
[![Screenshot](screenshots/demo.png)](https://your-live-demo-url.com)
```

---

## Complete README.md Example

Here's how to structure your README with screenshots:

```markdown
# Best Burger Teramat Viral - Frontend

A React-based frontend application for analyzing optimal burger joint locations.

## 📸 Screenshots

### Landing Page
The application opens with a full-screen map and collapsible sidebar.

![Landing Page](screenshots/01-landing-page.png)

---

### Filter Controls
Select city, road type, and minimum lanes to filter results.

<p align="center">
  <img src="screenshots/02-filters.png" alt="Filter Controls" width="300">
</p>

---

### Analysis Results
View top 10 roads ranked by traffic and accessibility.

![Analysis Results](screenshots/03-results.png)

---

### Auto-Zoom Feature
Click any road to automatically zoom to its location.

![Auto Zoom](screenshots/04-zoom.png)

---

### Map Provider Toggle
Switch between Leaflet and ArcGIS map providers.

<p align="center">
  <img src="screenshots/05-leaflet.png" alt="Leaflet" width="400">
  <img src="screenshots/06-arcgis.png" alt="ArcGIS" width="400">
</p>

---

### Layer Control
Choose from 6 different map styles.

![Layer Control](screenshots/07-layers.png)

---

### Sidebar Collapsed
Full-screen map view when sidebar is collapsed.

![Collapsed Sidebar](screenshots/08-collapsed.png)

---

## ✨ Features

- Full-screen interactive map
- Dual map providers (Leaflet & ArcGIS)
- ...rest of your README...
```

---

## Best Practices

### 1. Image Size
- **Keep files under 500KB** each
- Use PNG for screenshots (better quality)
- Or JPEG for photographs (smaller size)
- Compress images before adding to repo

### 2. Image Dimensions
- Recommended width: 800-1200px
- For thumbnails: 300-400px
- For full-width: 1200px+

### 3. Naming Convention
```
screenshots/
├── 01-feature-name.png       ← Sequential numbering
├── 02-another-feature.png
├── feature-name.png          ← Or descriptive names
└── mobile-view.png
```

### 4. Alt Text
Always include descriptive alt text:
```markdown
![Dashboard showing top 10 roads](screenshots/dashboard.png)
```

---

## Quick Commands to Take Screenshots

### macOS
```bash
# Full screen
Cmd + Shift + 3

# Select area
Cmd + Shift + 4

# Window only
Cmd + Shift + 4, then press Space
```

### Windows
```bash
# Full screen
PrtScn

# Active window
Alt + PrtScn

# Snipping Tool
Win + Shift + S
```

---

## Adding to Your README.md

Let me create a sample section for your README:

### Step 1: Add screenshots folder to .gitignore (optional)
If files are too large, you might want to host them externally:

```bash
# .gitignore
screenshots/*.png
```

### Step 2: Or commit screenshots to repo
```bash
git add screenshots/
git commit -m "docs: add screenshots"
```

### Step 3: Add section to README.md

Insert this after your main description:

```markdown
## 📸 Screenshots

### Main Interface
![Main Interface](screenshots/main-interface.png)

The application features a full-screen map with a collapsible sidebar for filters and results.

### Key Features

#### 1. Analysis Results
![Analysis Results](screenshots/analysis-results.png)
View top 10 roads ranked by traffic, accessibility, and infrastructure.

#### 2. Interactive Map
![Interactive Map](screenshots/interactive-map.png)
Click any road to zoom in and see details. Switch between Leaflet and ArcGIS providers.

#### 3. Multiple Map Styles
<p align="center">
  <img src="screenshots/map-style-1.png" alt="Standard" width="250">
  <img src="screenshots/map-style-2.png" alt="Satellite" width="250">
  <img src="screenshots/map-style-3.png" alt="Dark Mode" width="250">
</p>

Choose from 6 different map visualizations including satellite and dark mode.

#### 4. Responsive Design
![Collapsed Sidebar](screenshots/sidebar-collapsed.png)
Collapse the sidebar for a full-screen map experience.

---

## 🎥 Demo Video

[![Demo Video](screenshots/video-thumbnail.png)](https://youtu.be/your-video-id)

Watch a full walkthrough of the application features.
```

---

## Hosting Screenshots Externally (Optional)

If your screenshots are large, you can host them externally:

### Using GitHub Releases
1. Create a release on GitHub
2. Upload screenshots as release assets
3. Use the direct URLs in README

### Using Imgur
1. Upload to imgur.com
2. Get direct link
3. Use in README:
```markdown
![Screenshot](https://i.imgur.com/ABC123.png)
```

### Using GitHub Issues
1. Open a new issue (don't submit)
2. Drag and drop image
3. Copy generated URL
4. Use in README

---

## Pro Tips

### 1. Create a Screenshots Section
```markdown
## 📸 Screenshots

- [Landing Page](#landing-page)
- [Analysis Results](#analysis-results)
- [Map Features](#map-features)

### Landing Page
![Landing Page](screenshots/01-landing.png)
```

### 2. Add Captions
```markdown
![Results Table](screenshots/results.png)
*Top 10 roads ranked by score with detailed information*
```

### 3. Create a Gallery
```markdown
## Gallery

| Feature | Screenshot |
|---------|------------|
| Filters | ![Filters](screenshots/filters.png) |
| Results | ![Results](screenshots/results.png) |
| Map | ![Map](screenshots/map.png) |
```

### 4. Animated GIFs
For demos, use animated GIFs:
```markdown
![Feature Demo](screenshots/demo.gif)
```

Create GIFs with:
- **macOS:** Gifox, Kap
- **Windows:** ScreenToGif
- **Online:** ezgif.com

---

## Example Structure in Your README

```markdown
# Best Burger Teramat Viral

🍔 Location analyzer for optimal burger joint placement in Selangor.

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)

## 📸 Preview

![Main Interface](screenshots/preview.png)

## ✨ Features
...

## 🚀 Quick Start
...

## 📸 Screenshots

See our [Screenshots Guide](SCREENSHOTS_GUIDE.md) for more images.

### Core Features

#### Dashboard
![Dashboard](screenshots/dashboard.png)

#### Map Visualization  
![Map](screenshots/map.png)

#### Analysis Results
![Results](screenshots/results.png)

...rest of README...
```

---

## Summary

**Simplest way:**
```markdown
![Description](screenshots/image.png)
```

**With control:**
```markdown
<img src="screenshots/image.png" alt="Description" width="800">
```

**Centered:**
```markdown
<p align="center">
  <img src="screenshots/image.png" alt="Description" width="800">
</p>
```

That's it! 📸
