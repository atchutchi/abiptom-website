import Image from 'next/image'

// Source-pixel crops, optically matched to Emerson's head-and-shoulders framing.
// The original photographs stay untouched. The same 3:4 frame also feeds avatars.
const frames: Record<string, { width: number; height: number; crop: [number, number, number] }> = {
  milano: { width: 640, height: 855, crop: [133, 85, 374] },
  abdul: { width: 640, height: 829, crop: [132, 172, 448] },
  valbert: { width: 640, height: 681, crop: [70, 5, 500] },
  nancy: { width: 640, height: 870, crop: [105, 0, 470] },
  indira: { width: 640, height: 1137, crop: [40, 165, 560] },
  chisiliana: { width: 640, height: 853, crop: [185, 105, 290] },
  adjania: { width: 640, height: 800, crop: [80, 0, 480] },
  alison: { width: 640, height: 857, crop: [70, 40, 535] },
  arianna: { width: 640, height: 832, crop: [133, 174, 370] },
  emerson: { width: 640, height: 853, crop: [0, 0, 640] },
  atchutchi: { width: 640, height: 851, crop: [112, 100, 420] },
  clayton: { width: 640, height: 849, crop: [95, -7, 460] },
  sweline: { width: 505, height: 900, crop: [0, 15, 505] },
  brinsan: { width: 640, height: 782, crop: [95, 20, 480] },
  ianna: { width: 640, height: 795, crop: [75, 0, 505] },
  amelissa: { width: 640, height: 896, crop: [0, 15, 640] },
  carlos: { width: 640, height: 823, crop: [50, 70, 560] },
  jose: { width: 640, height: 855, crop: [145, 128, 310] },
}

export function TeamPortrait({ src, alt, sizes, loading }: {
  src: string
  alt: string
  sizes: string
  loading?: 'eager' | 'lazy'
}) {
  const key = src.split('/').pop()?.replace('.webp', '') || ''
  const frame = frames[key] || frames.emerson
  const [left, top, width] = frame.crop

  return (
    <span className="absolute inset-x-0 top-0 block aspect-[3/4] overflow-hidden">
      <Image
        src={src}
        alt={alt}
        width={frame.width}
        height={frame.height}
        sizes={sizes}
        loading={loading}
        draggable={false}
        className="absolute max-w-none select-none"
        style={{ width: `${frame.width / width * 100}%`, height: 'auto', left: `${-left / width * 100}%`, top: `${-top / (width * 4 / 3) * 100}%` }}
      />
    </span>
  )
}
