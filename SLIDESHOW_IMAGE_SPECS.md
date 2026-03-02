# Slideshow Image Specifications

## Recommended Image Sizes

### Mobile Images
**Dimensions:** `1080 x 1920 pixels` (Portrait orientation)
- **Aspect Ratio:** 9:16 (portrait)
- **File Format:** JPG or WebP
- **File Size:** Aim for 200-400 KB per image
- **Quality:** 85% compression is sufficient for mobile

**Why this size:**
- Most mobile devices have screens around 1080px wide
- Portrait orientation matches how users hold phones
- Full-screen coverage on mobile devices
- Optimized file size for faster loading

### Desktop Images
**Dimensions:** `1920 x 1080 pixels` (Landscape orientation)
- **Aspect Ratio:** 16:9 (landscape)
- **File Format:** JPG or WebP
- **File Size:** Aim for 400-800 KB per image
- **Quality:** 90% compression for better quality on larger screens

**Why this size:**
- Standard Full HD resolution (1920x1080)
- Covers most desktop and laptop screens
- Landscape orientation matches desktop viewing
- Good balance between quality and file size

## Alternative Sizes (Optional)

### For Retina/High-DPI Displays
If you want to support retina displays (2x pixel density):

**Mobile Retina:** `2160 x 3840 pixels` (2x the base size)
**Desktop Retina:** `3840 x 2160 pixels` (2x the base size)

*Note: Next.js Image component can handle this automatically with the `srcset` attribute, but providing 2x images will give better quality on high-DPI displays.*

## Image Optimization Tips

1. **Use WebP format** when possible (better compression, smaller file sizes)
2. **Keep file sizes reasonable** - aim for under 500KB per image
3. **Optimize before uploading** - use tools like:
   - TinyPNG / TinyJPG
   - Squoosh.app
   - ImageOptim
4. **Maintain aspect ratios** - don't stretch or distort images
5. **Use `object-cover`** CSS class to ensure images fill the space properly

## File Naming Convention

Use descriptive names that indicate the slide number and device:

**Mobile:**
- `slideshow-mobile-1.jpg`
- `slideshow-mobile-2.jpg`
- `slideshow-mobile-3.jpg`
- `slideshow-mobile-4.jpg`

**Desktop:**
- `slideshow-desktop-1.jpg`
- `slideshow-desktop-2.jpg`
- `slideshow-desktop-3.jpg`
- `slideshow-desktop-4.jpg`

## How to Add Your Images

1. **Prepare your images:**
   - Create mobile versions: 1080 x 1920px
   - Create desktop versions: 1920 x 1080px
   - Optimize file sizes
   - Save as JPG or WebP

2. **Add to project:**
   - Place images in `/public/` directory
   - Use the naming convention above

3. **Update the component:**
   - Open `components/PhotoSlideshow.tsx`
   - Update the `slides` array with your image paths:
   ```typescript
   const slides = [
     { 
       id: 1, 
       mobile: '/slideshow-mobile-1.jpg', 
       desktop: '/slideshow-desktop-1.jpg', 
       alt: 'MJS Electrics - Commercial Project' 
     },
     // ... more slides
   ];
   ```

4. **Uncomment the Image components:**
   - Remove the placeholder divs
   - Uncomment the `<Image>` components in the code
   - The component will automatically show mobile images on mobile devices and desktop images on desktop

## Technical Details

### Next.js Image Component Benefits
- Automatic image optimization
- Responsive image loading
- Lazy loading (except first image with `priority`)
- Automatic WebP conversion
- Proper sizing attributes

### Breakpoint
- **Mobile:** Below 768px width (shows mobile images)
- **Desktop:** 768px and above (shows desktop images)

This matches Tailwind's `md:` breakpoint.

## Performance Considerations

- **First image:** Use `priority={true}` for the first slide (index === 0) to load immediately
- **Other images:** Will lazy load as needed
- **Quality settings:** 85% for mobile, 90% for desktop balances quality and file size
- **Sizes attribute:** Set to `100vw` since images are full-width

## Example Image Dimensions Summary

| Device Type | Width | Height | Aspect Ratio | File Size Target |
|------------|-------|--------|--------------|-----------------|
| Mobile     | 1080px | 1920px | 9:16         | 200-400 KB      |
| Desktop    | 1920px | 1080px | 16:9         | 400-800 KB      |
