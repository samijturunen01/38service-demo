import type { CSSProperties } from 'react'
import manifest from '../../data/images.generated.json'
import { asset } from '../runtime'

/**
 * Responsive image from the image pipeline (npm run images → images.config.mjs):
 * WebP srcset + one JPEG fallback, intrinsic width/height to prevent layout shift.
 *
 *  - priority: the LCP image (hero) – eager, fetchpriority high, synchronous decoding.
 *    Also add a preload for it in the route definition (RouteDef.preload).
 *  - everything else lazy-loads.
 *  - alt is required: describe the content, or pass "" for purely decorative images.
 */
export interface ImageEntry {
  width: number
  height: number
  widths: number[]
  fallback: number
}

const images = manifest as Record<string, ImageEntry>
export type ImageName = keyof typeof manifest

export function srcSetFor(name: string): string {
  const image = images[name]
  return image ? image.widths.map((w) => `${asset(`images/${name}-${w}.webp`)} ${w}w`).join(', ') : ''
}

interface Props {
  name: ImageName
  alt: string
  sizes: string
  priority?: boolean
  className?: string
  imgClassName?: string
  style?: CSSProperties
  imgStyle?: CSSProperties
}

export function ResponsiveImage({ name, alt, sizes, priority, className, imgClassName, style, imgStyle }: Props) {
  const image = images[name as string]
  if (!image) throw new Error(`Unknown image "${String(name)}" – run npm run images`)
  return (
    // Lazy pictures get `img-defer` (content-visibility:auto, styles/index.css): Chrome then
    // fetches them only when they come near the viewport instead of at start-up, so they do not
    // compete with the LCP image. Every picture is `absolute inset-0` in a sized frame, so the
    // containment never changes layout.
    <picture className={priority ? className : `img-defer ${className ?? ''}`.trim()} style={style}>
      <source type="image/webp" srcSet={srcSetFor(name as string)} sizes={sizes} />
      <img
        src={asset(`images/${String(name)}-${image.fallback}.jpg`)}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        className={imgClassName}
        style={imgStyle}
      />
    </picture>
  )
}
