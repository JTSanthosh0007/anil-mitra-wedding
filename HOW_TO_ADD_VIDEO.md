# How to Add Your Pre-Wedding Video

## Steps:

1. **Prepare your video file:**
   - Format: MP4, WebM, or MOV (MP4 recommended for best compatibility)
   - Recommended size: Under 50MB for faster loading
   - Name it something simple like: `prewedding-video.mp4`

2. **Place the video file:**
   - Copy your video to: `frontend/public/assets/`
   - Full path example: `frontend/public/assets/prewedding-video.mp4`

3. **Update the PreWedding component:**
   - Open: `frontend/src/components/wedding/PreWedding.jsx`
   - Find the `media` array (around line 10)
   - Add your video entry:
   
   ```javascript
   const media = [
     { type: 'image', src: asset("couple.webp") },
     { type: 'image', src: asset("elephants.webp") },
     { type: 'video', src: asset("prewedding-video.mp4") }, // ← Add this line
     { type: 'image', src: asset("gopuram.webp") },
     { type: 'image', src: asset("garland.webp") },
     { type: 'image', src: asset("ganesha.webp") },
   ];
   ```

4. **The app will automatically reload** and show your video in the gallery!

## Video will have:
- ✅ Play/pause controls
- ✅ Fullscreen option
- ✅ Volume control
- ✅ Swipeable in the gallery
- ✅ Responsive on all devices

## Multiple Videos:
You can add as many videos as you want:
```javascript
{ type: 'video', src: asset("video1.mp4") },
{ type: 'video', src: asset("video2.mp4") },
{ type: 'video', src: asset("video3.mp4") },
```

## Tips:
- Place videos where you want them in the sequence (beginning, middle, or end)
- Videos will loop automatically
- Keep file sizes reasonable for fast loading
