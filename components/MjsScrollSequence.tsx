'use client';

import { useEffect, useRef, useState } from 'react';

export default function MjsScrollSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const frameIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Preload all 121 frames (frame_000 to frame_120)
  const frameCount = 121;
  useEffect(() => {
    const loadImages = async () => {
      const imagePromises: Promise<HTMLImageElement>[] = [];
      
      for (let i = 0; i < frameCount; i++) {
        const frameNum = i.toString().padStart(3, '0');
        const img = new Image();
        const promise = new Promise<HTMLImageElement>((resolve, reject) => {
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = `/bangggg/ffffff-ezgif-7cdab6a565f2b1d9-webp-jpg/frame_${frameNum}_delay-0.041s.jpg`;
        });
        imagePromises.push(promise);
      }

      try {
        const loadedImages = await Promise.all(imagePromises);
        setImages(loadedImages);
        setImagesLoaded(true);
      } catch (error) {
        console.error('Error loading images:', error);
      }
    };

    loadImages();
  }, []);

  // Draw frame on canvas
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !imagesLoaded || images.length === 0) return;

    const clampedIndex = Math.max(0, Math.min(frameCount - 1, Math.floor(index)));
    const img = images[clampedIndex];
    if (!img) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get device pixel ratio for retina support
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    // Set canvas size accounting for device pixel ratio
    const displayWidth = rect.width;
    const displayHeight = rect.height;
    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    
    // Scale context for retina
    ctx.scale(dpr, dpr);
    
    // Clear canvas
    ctx.clearRect(0, 0, displayWidth, displayHeight);

    // Calculate cover scaling
    const canvasAspect = displayWidth / displayHeight;
    const imgAspect = img.width / img.height;
    
    let drawWidth = displayWidth;
    let drawHeight = displayHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (imgAspect > canvasAspect) {
      // Image is wider - fit to height
      drawHeight = displayHeight;
      drawWidth = drawHeight * imgAspect;
      offsetX = (displayWidth - drawWidth) / 2;
    } else {
      // Image is taller - fit to width
      drawWidth = displayWidth;
      drawHeight = drawWidth / imgAspect;
      offsetY = (displayHeight - drawHeight) / 2;
    }

    // Draw image with cover scaling
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Handle scroll
  useEffect(() => {
    if (!imagesLoaded || !containerRef.current) return;

    const updateFrame = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate when section enters viewport
      const sectionTop = rect.top;
      
      // Animation starts when section top reaches viewport top
      // Animation completes over 1200px of scroll
      const scrollRange = 1200;
      const scrollStart = sectionTop;
      const currentScroll = window.scrollY;
      
      // Calculate progress (0 to 1)
      let progress = 0;
      if (currentScroll >= scrollStart) {
        const scrollProgress = currentScroll - scrollStart;
        progress = Math.min(1, scrollProgress / scrollRange);
      }
      
      // Map progress to frame index (0 to frameCount-1)
      const frameIndex = progress * (frameCount - 1);
      frameIndexRef.current = frameIndex;
      
      drawFrame(frameIndex);
      
      animationFrameRef.current = requestAnimationFrame(updateFrame);
    };

    // Start animation loop
    const handleScroll = () => {
      if (animationFrameRef.current === null) {
        animationFrameRef.current = requestAnimationFrame(updateFrame);
      }
    };

    // Initial draw
    updateFrame();
    
    // Listen to scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateFrame);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateFrame);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [imagesLoaded, images]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[60vh] w-full pt-0 -mb-[105px]"
    >
      {/* Canvas Container - Sticky and Centered */}
      <div className="sticky top-0 h-screen w-full flex items-start justify-center pt-4 z-10 pointer-events-none">
        <div 
          className="relative w-full max-w-4xl mx-auto px-4"
          style={{
            WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at center, black 0%, black 40%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.2) 75%, transparent 90%)',
            maskImage: 'radial-gradient(ellipse 85% 85% at center, black 0%, black 40%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.2) 75%, transparent 90%)',
          }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-auto"
            style={{
              aspectRatio: '16/9',
              maxWidth: '100%',
              maxHeight: '50vh',
            }}
          />
        </div>
      </div>
    </section>
  );
}
