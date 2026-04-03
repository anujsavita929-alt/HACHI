'use client'

import { useEffect, useRef, useState } from 'react'

const HeroCanvasAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)
  const [frames, setFrames] = useState<HTMLImageElement[]>([])

  // Load animation frames
  useEffect(() => {
    const loadFrames = async () => {
      const loadedFrames: HTMLImageElement[] = []
      // Try to load frames 1-20 from /public/frames/ directory
      for (let i = 1; i <= 20; i++) {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.src = `/frames/frame-${i.toString().padStart(2, '0')}.png`
        img.onload = () => {
          loadedFrames[i - 1] = img
        }
        img.onerror = () => {
          // Continue even if frame doesn't exist
        }
      }
      // Set frames after a small delay to ensure loading
      setTimeout(() => setFrames(loadedFrames.filter(Boolean)), 500)
    }
    loadFrames()
  }, [])

  // Handle canvas rendering and scroll
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || frames.length === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setCanvasSize()
    window.addEventListener('resize', setCanvasSize)

    // Handle scroll
    const handleScroll = () => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Calculate scroll progress (0 to 1)
      let progress = 1 - (rect.top / windowHeight)
      progress = Math.max(0, Math.min(1, progress))
      scrollProgressRef.current = progress
    }

    // Render animation frame
    const animate = () => {
      if (!ctx) return
      
      // Clear canvas with background color
      ctx.fillStyle = '#080D08'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Calculate current frame based on scroll progress
      const frameIndex = Math.floor(scrollProgressRef.current * (frames.length - 1))
      const currentFrame = frames[frameIndex]

      if (currentFrame) {
        // Draw frame centered on canvas
        const scale = Math.min(
          canvas.width / currentFrame.width,
          canvas.height / currentFrame.height
        )
        const x = (canvas.width - currentFrame.width * scale) / 2
        const y = (canvas.height - currentFrame.height * scale) / 2

        ctx.drawImage(currentFrame, x, y, currentFrame.width * scale, currentFrame.height * scale)
      }

      requestAnimationFrame(animate)
    }

    window.addEventListener('scroll', handleScroll)
    animate()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', setCanvasSize)
    }
  }, [frames])

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#080D08]">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
      </div>

      {/* Text Overlays - Positioned Absolutely Over Canvas */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <div className="space-y-4 px-4">
          <h1 className="text-hero md:text-hero-md font-serif font-bold text-amber-50/95 tracking-tighter animate-glow">
            Experience Hachi
          </h1>
          <p className="text-xl md:text-2xl font-sans text-amber-50/80">
            Where every bowl defies expectations
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-amber-50/60 animate-bounce pointer-events-none">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  )
}

export default HeroCanvasAnimation
