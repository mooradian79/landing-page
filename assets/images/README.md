# Agent Photo Guidelines

## Required Photo

Replace `agent-photo.svg` with your professional headshot named `agent-photo.jpg`.

## Specifications

- **Format**: JPEG or WebP
- **Dimensions**: Minimum 800x800 pixels (square aspect ratio)
- **File Size**: Keep under 500KB for optimal performance
- **File Name**: `agent-photo.jpg` (exactly this name)

## Photo Requirements

### Professional Quality
- High resolution and well-lit
- Clear facial features
- Professional attire
- Neutral or office background
- Friendly, approachable expression

### Technical Requirements
- **Aspect Ratio**: 1:1 (square)
- **Recommended Size**: 800x800px to 1200x1200px
- **Format**: JPEG (quality 85) or WebP (quality 80)
- **Color Space**: sRGB

## How to Prepare Your Photo

### Option 1: Using Squoosh (Recommended)

1. Go to [squoosh.app](https://squoosh.app)
2. Upload your photo
3. Crop to square (1:1 aspect ratio)
4. Resize to 800x800 or 1000x1000 pixels
5. Choose WebP format, quality 80 (or JPEG, quality 85)
6. Download as `agent-photo.jpg` or `agent-photo.webp`
7. Place in this folder

### Option 2: Using Photo Editing Software

**Photoshop/GIMP:**
1. Open your photo
2. Crop to square (Image → Canvas Size or Crop Tool)
3. Resize to 800x800px (Image → Image Size)
4. Save for Web: JPEG quality 85 or WebP quality 80
5. Save as `agent-photo.jpg`

**Online Tools:**
- [TinyPNG.com](https://tinypng.com) - Compression
- [Squoosh.app](https://squoosh.app) - Compression + format conversion
- [Remove.bg](https://remove.bg) - Background removal (optional)

## File Naming

The HTML references the photo as:
```
/assets/images/agent-photo.jpg
```

**Important**: 
- Keep the filename exactly as `agent-photo.jpg`
- Or update `content.json` → `agent.photo` with your custom filename

## Multiple Formats (Optional)

For best performance across all browsers, you can provide both WebP and JPEG:

```
assets/images/
├── agent-photo.webp (primary, smallest file size)
└── agent-photo.jpg (fallback for older browsers)
```

The HTML will automatically use WebP when supported, with JPEG as fallback.

## Testing Your Photo

After adding your photo:

1. Open `index.html` in a browser
2. Check that photo displays correctly
3. Verify it looks good at different screen sizes
4. Ensure file size is under 500KB (check in file properties)
5. Run Lighthouse audit - image should not be flagged

## Common Issues

### Photo Too Large
- Use Squoosh or TinyPNG to compress
- Target: 100-300KB for good quality, fast loading

### Photo Not Displaying
- Check filename matches exactly: `agent-photo.jpg`
- Verify file is in `assets/images/` folder
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

### Photo Looks Pixelated
- Use higher resolution source (at least 800x800px)
- Don't upscale small images
- Ensure quality setting is at least 80

### Photo Looks Distorted
- Ensure original is cropped to square (1:1)
- Don't stretch rectangular photos to fit
- Use proper cropping tool to maintain aspect ratio

## Placeholder Photo

The current `agent-photo.svg` is a placeholder. It will display a generic profile icon until you replace it with your actual photo.

---

**Need Help?** See `/specs/master/quickstart.md` for detailed instructions.
