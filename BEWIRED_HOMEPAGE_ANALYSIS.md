# Bewired Homepage Analysis & Code Structure

## Overview
This document analyzes the Bewired homepage (https://bewired.com.au) structure based on the crawled content and explains how similar functionality is implemented for MJS Electrics.

## Homepage Structure Analysis

### 1. **Hero Section with Slideshow**
- **Location**: Top of page, full-width, above main content
- **Content**: Rotating image slideshow showcasing sports ground lighting projects
- **Features**:
  - Auto-rotating slides (typically 5-7 second intervals)
  - Navigation arrows (left/right) for manual control
  - Dot indicators showing current slide position
  - Smooth fade transitions between slides
  - Full-width, high-impact visual (500-600px height)
  - Dark overlay or dark background for contrast

### 2. **Main Headline Section**
- **Content**: "COMMERCIAL ELECTRICAL SERVICES IN MELBOURNE"
- **Subheading**: "Sports ground lighting, open space lighting & commercial electrical maintenance work"
- **Style**: Large, bold typography with clear hierarchy
- **Purpose**: Immediate value proposition and service focus

### 3. **Our Capabilities Section**
- **Layout**: Three-column grid
- **Structure**:
  - Numbered circles (01, 02, 03) with dark background
  - Main title (e.g., "Lighting Design")
  - Subtitle (e.g., "Planning")
  - Description paragraph
- **Visual**: Clean, professional, easy to scan
- **Animation**: Items appear sequentially on scroll

### 4. **Services Grid**
- **Layout**: Multi-column grid (varies by screen size)
- **Cards**: Each service has:
  - Location tag (e.g., "MELBOURNE", "CROYDON", "MELTON", "OFFICER")
  - Service title (e.g., "Sports Ground Lighting")
  - Brief description
  - "Learn more" link
- **Visual**: Card-based design with hover effects
- **Services shown**:
  - Sports Ground Lighting
  - Public Space Lighting
  - Building & Construction Works
  - Commercial Lighting Maintenance

### 5. **Projects/Portfolio Section**
- **Layout**: Grid of project cards
- **Each card contains**:
  - Project image
  - Project name (e.g., "Brookdale Reserve")
  - Location (e.g., "Point Cook Victoria")
  - Service type (e.g., "Sports Ground Lighting")
- **Purpose**: Showcase completed work and build trust

## Code Implementation Guide

### Slideshow Component Structure

```typescript
// Key features implemented:
1. State management for current slide index (useState)
2. Auto-rotation timer (setInterval with 5-second intervals)
3. Manual navigation (previous/next buttons)
4. Dot indicators for direct navigation
5. Smooth fade transitions (CSS opacity transitions, 1000ms duration)
6. Image placeholders ready for Next.js Image component
7. Accessibility: ARIA labels on all interactive elements
```

### Animation Patterns

1. **Fade Transitions**: 
   - Opacity transitions between slides
   - Duration: 1000ms
   - Easing: ease-in-out
   - Z-index management for smooth transitions

2. **Scroll Animations**:
   - Intersection Observer API for performance
   - Fade-in and slide-up effects
   - Staggered delays for sequential appearance
   - Respects prefers-reduced-motion

3. **Hover Effects**:
   - Shadow transitions (shadow-sm to shadow-lg)
   - Color changes (icon backgrounds, text colors)
   - Border appearance on hover
   - Smooth 300ms transitions

### Layout Patterns

1. **Container Structure**:
   - Max-width containers for content (max-w-4xl, max-w-6xl)
   - Responsive padding (px-4 on mobile, larger on desktop)
   - Grid systems for multi-column layouts
   - Consistent vertical rhythm

2. **Responsive Breakpoints**:
   - Mobile: Single column, full-width
   - Tablet (md: 768px): 2 columns
   - Desktop (lg: 1024px): 3-4 columns

3. **Spacing System**:
   - Consistent vertical rhythm (py-20, py-24 for sections)
   - Grid gaps (gap-6, gap-8 for cards)
   - Section separation with background color changes

## Key Design Elements from Bewired

### Color Usage
- Primary dark blue (#0B3C5D) for backgrounds and headings
- White for text on dark backgrounds
- Accent cyan (#22D3EE) for highlights and CTAs
- Neutral greys (#64748B) for body text
- Light grey (#F1F5F9) for card backgrounds

### Typography Hierarchy
- Large display fonts (text-5xl, text-6xl) for hero headlines
- Medium headings (text-4xl) for section titles
- Body text: readable, well-spaced (leading-relaxed)
- Clear font weight differentiation (400, 500, 600)

### Visual Elements
- Numbered circles for capabilities (01, 02, 03)
- Icon usage (sparingly, line icons preferred)
- Card-based layouts for services
- Image placeholders with clear indicators
- Consistent border radius (rounded-brand ~10px)

## Implementation for MJS Electrics

### PhotoSlideshow Component Features

**Location**: `/components/PhotoSlideshow.tsx`

**Features Implemented**:
1. ✅ Auto-rotation every 5 seconds
2. ✅ Manual navigation with left/right arrows
3. ✅ Dot indicators for slide position
4. ✅ Smooth fade transitions
5. ✅ Placeholder images ready for replacement
6. ✅ Responsive height (500px mobile, 600px desktop)
7. ✅ Accessibility features (ARIA labels)
8. ✅ Clean navigation buttons with backdrop blur

**How It Works**:
- Uses `useState` to track current slide index
- `useEffect` with `setInterval` for auto-rotation
- CSS transitions for smooth fade effects
- Z-index management for proper layering
- Click handlers for manual navigation

**To Add Your Photos**:
1. Place images in `/public/` directory
2. Update the `slides` array in `PhotoSlideshow.tsx`:
   ```typescript
   const slides = [
     { id: 1, src: '/your-image-1.jpg', alt: 'Project description' },
     { id: 2, src: '/your-image-2.jpg', alt: 'Project description' },
     // ... more images
   ];
   ```
3. Replace placeholder divs with Next.js Image components

### Integration

The slideshow is now integrated at the top of the homepage, appearing:
1. After the Navigation component
2. Before the Hero Section
3. Full-width, high-impact visual

## Best Practices Applied

1. **Performance**:
   - Client-side component only where needed
   - Optimized transitions
   - Cleanup of intervals on unmount

2. **Accessibility**:
   - ARIA labels on all interactive elements
   - Keyboard navigation support (can be enhanced)
   - Reduced motion support

3. **User Experience**:
   - Clear visual indicators (dots)
   - Smooth transitions
   - Manual control options
   - Auto-play with pause on interaction

4. **Code Quality**:
   - Clean, maintainable structure
   - TypeScript for type safety
   - Reusable component pattern
   - Consistent with brand system

## Next Steps

1. ✅ Slideshow component created
2. ✅ Integrated into homepage
3. ⏳ Replace placeholder images with actual project photos
4. ⏳ Adjust slide timing if needed (currently 5 seconds)
5. ⏳ Add more slides as projects are completed
6. ⏳ Consider adding captions or project names to slides
7. ⏳ Test on various devices and browsers
8. ⏳ Optional: Add pause on hover functionality

## Code Structure Reference

```
/components
  └── PhotoSlideshow.tsx    # Slideshow component
  
/app
  └── page.tsx              # Homepage (includes slideshow)
  
/BEWIRED_HOMEPAGE_ANALYSIS.md  # This document
```

## Technical Details

### State Management
- Single `currentIndex` state tracks active slide
- Updates trigger re-renders with CSS transitions

### Timing
- Auto-rotation: 5000ms (5 seconds)
- Transition duration: 1000ms (1 second)
- Both can be adjusted in component

### Responsive Design
- Height: 500px on mobile, 600px on desktop
- Navigation buttons: Responsive sizing
- Dots: Centered, always visible

### Browser Compatibility
- Uses standard CSS transitions (widely supported)
- Intersection Observer for scroll animations (polyfill available if needed)
- Modern JavaScript features (ES6+)
