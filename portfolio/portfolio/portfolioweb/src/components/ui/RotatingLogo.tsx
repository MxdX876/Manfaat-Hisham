import { useEffect, useState } from 'react'

interface RotatingLogoProps {
  src: string
  alt: string
  className?: string
  isolate?: 'all' | 'red' | 'left'
}

interface ImageBounds {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

function cropLayer(
  pixels: ImageData,
  width: number,
  height: number,
  keepPixel: (
    red: number,
    green: number,
    blue: number,
    x: number,
    y: number,
  ) => boolean,
) {
  const outputPixels = new ImageData(
    new Uint8ClampedArray(pixels.data),
    width,
    height,
  )
  const { data } = outputPixels
  const bounds: ImageBounds = {
    minX: width,
    minY: height,
    maxX: 0,
    maxY: 0,
  }

  for (let index = 0; index < data.length; index += 4) {
    const red = data[index]
    const green = data[index + 1]
    const blue = data[index + 2]
    const pixel = index / 4
    const x = pixel % width
    const y = Math.floor(pixel / width)

    if (!keepPixel(red, green, blue, x, y)) {
      data[index + 3] = 0
      continue
    }

    bounds.minX = Math.min(bounds.minX, x)
    bounds.minY = Math.min(bounds.minY, y)
    bounds.maxX = Math.max(bounds.maxX, x)
    bounds.maxY = Math.max(bounds.maxY, y)
  }

  if (bounds.minX > bounds.maxX || bounds.minY > bounds.maxY) return

  const layerCanvas = document.createElement('canvas')
  layerCanvas.width = width
  layerCanvas.height = height
  layerCanvas.getContext('2d')?.putImageData(outputPixels, 0, 0)

  const padding = 8
  const cropX = Math.max(0, bounds.minX - padding)
  const cropY = Math.max(0, bounds.minY - padding)
  const cropWidth = Math.min(
    width - cropX,
    bounds.maxX - bounds.minX + padding * 2,
  )
  const cropHeight = Math.min(
    height - cropY,
    bounds.maxY - bounds.minY + padding * 2,
  )
  const croppedCanvas = document.createElement('canvas')
  croppedCanvas.width = cropWidth
  croppedCanvas.height = cropHeight
  croppedCanvas
    .getContext('2d')
    ?.drawImage(
      layerCanvas,
      cropX,
      cropY,
      cropWidth,
      cropHeight,
      0,
      0,
      cropWidth,
      cropHeight,
    )

  return croppedCanvas.toDataURL('image/png')
}

export function RotatingLogo({
  src,
  alt,
  className = '',
  isolate = 'all',
}: RotatingLogoProps) {
  const [transparentLogo, setTransparentLogo] = useState<string>()
  const [stationaryLabel, setStationaryLabel] = useState<string>()

  useEffect(() => {
    const image = new Image()

    image.onload = () => {
      const source = document.createElement('canvas')
      source.width = image.naturalWidth
      source.height = image.naturalHeight

      const context = source.getContext('2d', { willReadFrequently: true })
      if (!context) return

      context.drawImage(image, 0, 0)
      const pixels = context.getImageData(0, 0, source.width, source.height)
      const isRed = (red: number, green: number, blue: number) =>
        red > 45 && red > green * 1.15 && red > blue * 1.05
      const isVisible = (red: number, green: number, blue: number) =>
        Math.max(red, green, blue) > 28
      const isNeutralText = (red: number, green: number, blue: number) =>
        isVisible(red, green, blue) &&
        Math.max(red, green, blue) - Math.min(red, green, blue) < 38
      const isLeftMark = (
        red: number,
        green: number,
        blue: number,
        x: number,
      ) => isVisible(red, green, blue) && x < source.width * 0.25
      const isRightLabel = (
        red: number,
        green: number,
        blue: number,
        x: number,
      ) => isVisible(red, green, blue) && x >= source.width * 0.25

      setTransparentLogo(
        cropLayer(
          pixels,
          source.width,
          source.height,
          isolate === 'red'
            ? isRed
            : isolate === 'left'
              ? isLeftMark
              : isVisible,
        ),
      )

      setStationaryLabel(
        isolate === 'red' || isolate === 'left'
          ? cropLayer(
              pixels,
              source.width,
              source.height,
              isolate === 'red' ? isNeutralText : isRightLabel,
            )
          : undefined,
      )
    }

    image.src = src
  }, [isolate, src])

  const layers = Array.from({ length: 17 }, (_, index) => index - 8)

  return (
    <div
      className={`logo-3d-scene relative flex h-full w-full min-h-full items-center justify-center overflow-hidden bg-black ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.14) 0%, transparent 58%)',
        }}
        aria-hidden="true"
      />

      <div
        className={`logo-3d-stage relative z-10 ${
          isolate === 'red'
            ? 'logo-3d-stage--tedx'
            : isolate === 'left'
              ? 'logo-3d-stage--left'
              : ''
        }`}
      >
        <div className="logo-3d-spinner" aria-hidden="true">
          {transparentLogo &&
            layers.map((depth) => (
              <img
                key={depth}
                src={transparentLogo}
                alt=""
                className="logo-3d-layer"
                style={{
                  transform: `translateZ(${depth * 1.5}px)`,
                  filter:
                    Math.abs(depth) === 8
                      ? 'brightness(1)'
                      : 'brightness(0.58) saturate(1.15)',
                }}
              />
            ))}
        </div>
      </div>

      {stationaryLabel && (
        <img
          src={stationaryLabel}
          alt=""
          className={
            isolate === 'left'
              ? 'logo-stationary-label--right'
              : 'tedx-stationary-label'
          }
          aria-hidden="true"
        />
      )}

      <div className="logo-3d-shadow" aria-hidden="true" />
    </div>
  )
}
