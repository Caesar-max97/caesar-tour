import { useEffect, useRef, useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'

const EMPTY_IMAGES = []

export default function ImageGallery({ images = EMPTY_IMAGES }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const thumbnailRefs = useRef([])
  const galleryImages = images.slice(0, 5)
  const activeImage = galleryImages[selectedIndex] ?? galleryImages[0]

  useEffect(() => {
    setSelectedIndex(0)
    thumbnailRefs.current = []
  }, [images])

  if (!activeImage) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl bg-cream text-forest-700 dark:bg-white/5 dark:text-forest-100">
        <ImageIcon size={36} aria-hidden="true" />
        <p className="font-medium">Photos coming soon</p>
      </div>
    )
  }

  function handleThumbnailKeyDown(event, index) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return

    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex =
      (index + direction + galleryImages.length) % galleryImages.length
    setSelectedIndex(nextIndex)
    thumbnailRefs.current[nextIndex]?.focus()
  }

  return (
    <div>
      <figure>
        <img
          src={activeImage.url}
          alt={activeImage.altText}
          loading="lazy"
          decoding="async"
          className="max-h-[32rem] min-h-72 w-full rounded-2xl bg-cream object-cover dark:bg-white/5"
        />
        <figcaption className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          {activeImage.credit}
        </figcaption>
      </figure>

      {galleryImages.length > 1 && (
        <div
          role="group"
          aria-label="Photo thumbnails"
          className="mt-4 flex gap-3 overflow-x-auto pb-2"
        >
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              ref={(element) => {
                thumbnailRefs.current[index] = element
              }}
              type="button"
              aria-label={`Show photo ${index + 1}: ${image.altText}`}
              aria-pressed={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={(event) => handleThumbnailKeyDown(event, index)}
              className={`shrink-0 overflow-hidden rounded-xl border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
                selectedIndex === index
                  ? 'border-gold-500'
                  : 'border-transparent'
              }`}
            >
              <img
                src={image.url}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-16 w-24 object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
