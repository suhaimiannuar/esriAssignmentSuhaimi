# Screenshots & Demo Guide

## 📸 Visual Walkthrough

This document provides a guide for capturing screenshots or recording a demo video of the Best Burger Teramat Viral frontend application.

## 🎬 Recommended Demo Flow

### 1. Application Launch (0:00-0:15)
**What to show:**
- Run `npm run dev` in terminal
- Show the application loading at http://localhost:3000
- Display the initial state with empty sidebar

**Screenshot Notes:**
- Capture: Full browser window showing URL bar
- Highlight: Clean, professional UI with burger icon
- Features: Collapsed sidebar button visible

---

### 2. Map Provider Selection (0:15-0:30)
**What to show:**
- Default Leaflet map with OpenStreetMap tiles
- Sidebar showing map provider toggle buttons
- Click "ArcGIS" to switch providers
- Show smooth transition to ArcGIS basemap

**Screenshot Notes:**
- Capture: Side-by-side comparison (two screenshots)
- Highlight: Different map styles but same interface
- Features: Toggle buttons at top of sidebar

---

### 3. Filter Options Display (0:30-0:45)
**What to show:**
- City dropdown with all Selangor cities
- Road Type dropdown with three options
- Minimum Lanes slider (1-6)
- All controls are interactive and responsive

**Screenshot Notes:**
- Capture: Sidebar with all filter controls visible
- Highlight: Clean dropdown menus
- Features: Range slider with current value display

---

### 4. Basic Analysis (No Filters) (0:45-1:15)
**What to show:**
- Click "ANALYZE" button
- Show loading spinner
- Display top 10 results appearing in sidebar
- Roads appear on map with color coding

**Screenshot Notes:**
- Capture: Results section with ranked cards
- Highlight: Rank badges, road names, traffic indicators
- Features: Color-coded traffic badges

---

### 5. Road Selection & Highlighting (1:15-1:30)
**What to show:**
- Click on a road card in the sidebar
- Show road highlighting on map (thicker, more opaque)
- Other roads become semi-transparent
- Click another road to change selection

**Screenshot Notes:**
- Capture: Selected road (both sidebar and map)
- Highlight: Visual feedback on both components
- Features: Synchronized state between sidebar and map

---

### 6. Map Interaction (1:30-1:45)
**What to show:**
- Zoom in/out on map
- Pan around Selangor
- Hover over roads to see tooltips (Leaflet)
- Click roads to see popups (ArcGIS)

**Screenshot Notes:**
- Capture: Tooltip or popup showing road details
- Highlight: Interactive map features
- Features: Rich information display

---

### 7. Filter by City (1:45-2:00)
**What to show:**
- Select "Shah Alam" from city dropdown
- Click "ANALYZE"
- Show filtered results (only Shah Alam roads)
- Map updates to show only selected city

**Screenshot Notes:**
- Capture: Filtered results with city badge
- Highlight: Results count changed
- Features: Applied filters shown in results

---

### 8. Filter by Road Type (2:00-2:15)
**What to show:**
- Keep city filter, add road type "expressway"
- Click "ANALYZE"
- Show more restrictive results
- Demonstrate combined filters

**Screenshot Notes:**
- Capture: Combined filter results
- Highlight: Multiple filter badges
- Features: Fewer but more relevant results

---

### 9. Minimum Lanes Filter (2:15-2:30)
**What to show:**
- Adjust slider to 4 lanes minimum
- Click "ANALYZE"
- Show only high-capacity roads
- Demonstrate how filters compound

**Screenshot Notes:**
- Capture: High-lane roads only
- Highlight: All results show 4+ lanes
- Features: Slider position visible

---

### 10. Reset Functionality (2:30-2:40)
**What to show:**
- Click "RESET" button
- All filters clear to defaults
- Results disappear
- Map returns to default view

**Screenshot Notes:**
- Capture: Clean slate state
- Highlight: Empty results section
- Features: Ready for new analysis

---

### 11. Sidebar Collapse/Expand (2:40-2:55)
**What to show:**
- Click sidebar collapse button (◀)
- Sidebar slides mostly off-screen
- Map expands to fill space
- Click expand button (▶) to restore
- Show smooth animation

**Screenshot Notes:**
- Capture: Before and after collapse
- Highlight: More map viewing space
- Features: Toggle button position

---

### 12. Detailed Road Information (2:55-3:10)
**What to show:**
- Select top-ranked road
- Zoom into road details
- Show all information displayed:
  - Rank number
  - Road name
  - City and type
  - Lane count
  - Traffic index percentage
  - Score percentage
  - Recommendation reason

**Screenshot Notes:**
- Capture: Single road card close-up
- Highlight: All data fields populated
- Features: Comprehensive information display

---

### 13. Traffic Color Coding (3:10-3:25)
**What to show:**
- Run analysis to show multiple roads
- Point out color differences:
  - Red roads (high traffic)
  - Orange roads (moderate-high)
  - Yellow roads (moderate)
  - Green roads (low)
- Show traffic badges in sidebar

**Screenshot Notes:**
- Capture: Map with varied road colors
- Highlight: Color legend explanation
- Features: Visual traffic differentiation

---

### 14. Responsive Design (3:25-3:40)
**What to show:**
- Resize browser window
- Show sidebar adapts
- Demonstrate mobile-friendly layout
- Show touch-friendly controls

**Screenshot Notes:**
- Capture: Different viewport sizes
- Highlight: Adaptive layout
- Features: Consistent functionality

---

### 15. Error Handling (3:40-3:50)
**What to show:**
- Stop backend server
- Click "ANALYZE"
- Show graceful error message
- Demonstrate app doesn't crash

**Screenshot Notes:**
- Capture: Error state (if applicable)
- Highlight: User-friendly error message
- Features: Graceful degradation

---

## 📷 Key Screenshots to Capture

### Essential Screenshots

1. **Landing Page**
   - File: `01-landing-page.png`
   - Shows: Initial state, Leaflet map, empty sidebar

2. **Map Provider Toggle**
   - File: `02-map-provider-arcgis.png`
   - Shows: ArcGIS map view with toggle active

3. **Filter Controls**
   - File: `03-filter-controls.png`
   - Shows: All dropdown menus and slider

4. **Analysis Results**
   - File: `04-analysis-results.png`
   - Shows: Top 10 roads with all details

5. **Selected Road**
   - File: `05-selected-road-highlight.png`
   - Shows: Highlighted road on map and in sidebar

6. **Map Interaction**
   - File: `06-map-tooltip.png`
   - Shows: Tooltip or popup with road info

7. **Filtered Results**
   - File: `07-filtered-by-city.png`
   - Shows: Results filtered by specific city

8. **Sidebar Collapsed**
   - File: `08-sidebar-collapsed.png`
   - Shows: Expanded map view with collapsed sidebar

### Optional Screenshots

9. **Combined Filters**
   - File: `09-combined-filters.png`
   - Shows: Multiple filters applied

10. **Traffic Color Legend**
    - File: `10-traffic-colors.png`
    - Shows: Different colored roads on map

11. **Responsive Layout**
    - File: `11-responsive-tablet.png`
    - Shows: Tablet view

12. **Road Details Close-up**
    - File: `12-road-details.png`
    - Shows: Single road card with all info

## 🎥 Demo Video Script

### Introduction (0:00-0:20)
> "Hi! This is the Best Burger Teramat Viral location analyzer. It helps identify the best roads in Selangor for opening a new burger joint based on traffic data. Let me show you how it works."

### Quick Tour (0:20-1:00)
> "The interface has three main components: a collapsible sidebar for filters and results, a full-screen interactive map, and you can switch between Leaflet and ArcGIS map providers. Let's start by running an analysis."

### Basic Analysis (1:00-2:00)
> "I'll click the Analyze button to find the top 10 roads. The system ranks roads based on traffic volume, accessibility, and infrastructure quality. Here are the results, showing roads like NKVE and GCE with their scores and recommendation reasons."

### Filtering Demo (2:00-3:00)
> "Now let's filter by city. I'll select Shah Alam and re-analyze. Notice how the results update to show only Shah Alam roads. I can also filter by road type - let's see only expressways - and set a minimum lane count."

### Map Interaction (3:00-3:30)
> "The map is fully interactive. I can zoom, pan, and click on roads to see details. Selected roads are highlighted, making it easy to locate them. I can also switch between map providers to see different visualizations."

### Advanced Features (3:30-4:00)
> "The sidebar is collapsible for better map viewing. Roads are color-coded by traffic - red means very high traffic, which is ideal for business. Each road shows comprehensive details including why it's recommended."

### Conclusion (4:00-4:20)
> "That's the Best Burger Teramat Viral analyzer! It combines React, Redux, and modern mapping technologies to help make data-driven location decisions. Thanks for watching!"

## 📊 Screenshot Specifications

### Technical Requirements
- **Resolution**: Minimum 1920x1080 (Full HD)
- **Format**: PNG (lossless)
- **Browser**: Chrome or Firefox (latest)
- **Zoom**: 100% (no browser zoom)
- **Window**: Maximized or at least 1600x900

### Composition Guidelines
- Include browser address bar (shows localhost:3000)
- Capture full interface (sidebar + map)
- Ensure text is readable
- Show mouse cursor for interactive elements
- Use clean, uncluttered desktop background

### Naming Convention
```
[sequence]-[feature]-[variant].png

Examples:
01-landing-page.png
02-map-provider-leaflet.png
03-map-provider-arcgis.png
04-filter-controls-expanded.png
05-analysis-results-top10.png
06-road-selected-highlighted.png
etc.
```

## 🎬 Video Recording Tips

### Software Recommendations
- **macOS**: QuickTime Player (built-in)
- **Windows**: Xbox Game Bar or OBS Studio
- **Cross-platform**: OBS Studio (free, powerful)

### Recording Settings
- **Resolution**: 1920x1080 (Full HD)
- **Frame Rate**: 30 fps minimum, 60 fps preferred
- **Format**: MP4 (H.264 codec)
- **Audio**: Optional narration
- **Length**: 3-5 minutes maximum

### Recording Workflow
1. Close unnecessary applications
2. Clear browser cache and restart
3. Open application in clean state
4. Start recording
5. Follow demo script
6. Move slowly and deliberately
7. Pause briefly between actions
8. Stop recording and review

### Post-Production
- Trim beginning/end
- Add title card (optional)
- Add subtitles (optional)
- Export in web-friendly format
- Upload to YouTube/Vimeo

## 📤 Submission Checklist

For GitHub repository submission:

- [ ] README.md includes screenshots section
- [ ] Create `/screenshots` folder in repo
- [ ] Add 5-8 key screenshots minimum
- [ ] Screenshots are properly named
- [ ] Screenshots are compressed (< 500KB each)
- [ ] Optional: Add demo video link in README
- [ ] Optional: Create animated GIFs for key features

## 🎨 Screenshot Enhancement (Optional)

### Using Annotations
- Arrow pointing to key features
- Text labels for important UI elements
- Highlight boxes around active areas
- Numbered steps for workflows

### Tools for Annotation
- **macOS**: Preview (built-in)
- **Windows**: Paint or Snipping Tool
- **Cross-platform**: 
  - Greenshot (Windows)
  - Flameshot (Linux)
  - Online tools (Photopea, Canva)

### Best Practices
- Use consistent colors (match app theme)
- Keep annotations minimal
- Don't obscure important content
- Maintain professional appearance

---

## 💡 Pro Tips

1. **Take Multiple Shots**: Capture several versions of each screenshot
2. **Test User Flow**: Follow the demo script exactly
3. **Check Details**: Ensure all data is visible and accurate
4. **Lighting**: Use good screen brightness
5. **Timing**: Capture after animations complete
6. **Consistency**: Use same data for all screenshots
7. **Backup**: Save raw recordings before editing

---

**Remember**: Screenshots and demos are your visual documentation. Make them count! 📸🎬
