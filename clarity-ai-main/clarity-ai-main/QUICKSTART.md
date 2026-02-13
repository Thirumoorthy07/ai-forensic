# AI-FORENSIC Quick Start Guide

## Getting Started

### 1. Install Dependencies
```bash
npm install
# or
bun install
```

### 2. Run Development Server
```bash
npm run dev
# or
bun dev
```

### 3. Access the Application
Open your browser and navigate to `http://localhost:5173` (or the port shown in terminal)

## Using the Application

### Image Analysis
1. Click on **"Image Analysis"** tab (default active)
2. Drag and drop an image or click to browse
3. Preview will show with filename and size
4. Click **"Analyze Image"** button
5. Wait for analysis to complete (shows progress logs)
6. View results with expandable sections:
   - Evidence
   - Detailed Subscores
   - Raw Technical Data
7. Click **"New Analysis"** to analyze another image

### Video Analysis
1. Click on **"Video Analysis"** tab
2. Drag and drop a video or click to browse (.mp4, .avi, .mov, .mkv)
3. First frame thumbnail will display
4. Adjust **"Frames to analyze"** slider (1-50, default 16)
5. Click **"Analyze Video"** button
6. Watch frame-by-frame progress
7. View results including:
   - Summary stats (frames analyzed, dominant type)
   - Evidence with frame counts
   - Frame-by-Frame breakdown
8. Click **"New Analysis"** to analyze another video

### Analysis History
1. Click on **"Analysis History"** tab
2. View all past analyses
3. Click chevron to expand/collapse details
4. Click trash icon to delete individual records
5. Click **"Clear History"** to remove all records

## Backend Integration

### Connect to Your Backend

The frontend is pre-configured to expect these endpoints:

#### Image Analysis
```javascript
POST /api/analyze-image
Content-Type: multipart/form-data
Body: { image: File }
```

#### Video Analysis
```javascript
POST /api/analyze-video
Content-Type: multipart/form-data
Body: { video: File, frames: number }
```

### Update API Endpoints

Edit the fetch URLs in the components:

**For Image Analysis:**
[src/components/ImageAnalysis.tsx](src/components/ImageAnalysis.tsx#L106)
```typescript
const response = await fetch("/api/analyze-image", {
  method: "POST",
  body: formData,
});
```

**For Video Analysis:**
[src/components/VideoAnalysis.tsx](src/components/VideoAnalysis.tsx#L123)
```typescript
const response = await fetch("/api/analyze-video", {
  method: "POST",
  body: formData,
});
```

### Using a Different Backend URL

If your backend is on a different port or domain, update the URLs:

```typescript
// Development example
const response = await fetch("http://localhost:8000/api/analyze-image", {
  method: "POST",
  body: formData,
});

// Production example
const response = await fetch("https://api.yourbackend.com/analyze-image", {
  method: "POST",
  body: formData,
});
```

### Environment Variables (Recommended)

Create a `.env` file:
```env
VITE_API_BASE_URL=http://localhost:8000
```

Update fetch calls:
```typescript
const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

const response = await fetch(`${API_BASE}/api/analyze-image`, {
  method: "POST",
  body: formData,
});
```

## Mock/Test Mode

The components currently use mock data when the backend is unavailable. This allows you to test the UI without a backend.

To enable real backend mode, ensure:
1. Backend is running
2. Endpoints return the expected JSON format (see ENHANCEMENT_DOCUMENTATION.md)
3. CORS is properly configured

## Expected Backend Response Formats

See [ENHANCEMENT_DOCUMENTATION.md](ENHANCEMENT_DOCUMENTATION.md) for complete API documentation.

### Quick Reference

**Image Analysis Response:**
```json
{
  "imageType": "Real" | "AI Generated",
  "authenticityScore": 78,
  "evidence": ["string", ...],
  "subscores": { "cnnScore": 82, ... },
  "rawData": { "cnnProbabilities": {...}, "metadata": {...} }
}
```

**Video Analysis Response:**
```json
{
  "videoType": "Likely Real" | "Likely AI Generated / Deepfake",
  "authenticityScore": 72,
  "framesAnalyzed": 16,
  "dominantFrameType": "Fake",
  "dominantFrameCount": 12,
  "evidence": [{"description": "...", "frameCount": 8}, ...],
  "frameBreakdown": [{"frameIndex": 0, "authenticityScore": 68, ...}, ...]
}
```

## Troubleshooting

### "Failed to analyze image/video"
- Check backend is running
- Verify API endpoint URLs are correct
- Check browser console for CORS errors
- Ensure backend returns proper JSON format

### History not saving
- Check browser localStorage is enabled
- Check browser console for errors
- Try clearing site data and retry

### Images/Videos not uploading
- Check file format is supported
- Verify file size (browser limits ~2GB)
- Check browser console for errors

### Tabs not switching
- Hard refresh the page (Ctrl+Shift+R)
- Check browser console for React errors

## Development Tips

### Hot Reload
- Changes to components auto-reload
- Changes to types require manual refresh

### Component Structure
```
Index.tsx (Main page with tabs)
├── ImageAnalysis.tsx (Image upload + analysis)
├── VideoAnalysis.tsx (Video upload + analysis)
└── AnalysisHistory.tsx (History viewer)
```

### State Management
- Each tab manages its own state
- History uses localStorage (no backend required)
- No global state management needed

### Styling
- Uses existing theme variables
- All colors from CSS variables (light/dark mode support)
- Tailwind CSS classes throughout

## Building for Production

```bash
npm run build
# or
bun run build
```

Output will be in `dist/` folder. Deploy to any static hosting service.

### Deploy Options
- Vercel: `vercel deploy`
- Netlify: Drag & drop `dist/` folder
- GitHub Pages: Push `dist/` to gh-pages branch
- Any static hosting (AWS S3, Azure, etc.)

## Need Help?

1. Check [ENHANCEMENT_DOCUMENTATION.md](ENHANCEMENT_DOCUMENTATION.md) for detailed feature documentation
2. Check browser console for error messages
3. Verify backend endpoint responses match expected format
4. Test with mock data first before connecting backend

## License
Same as parent project.
