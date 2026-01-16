'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface Artwork {
  title: string
  artist: string
  image: string
}

const artworks: Artwork[] = [
  { title: 'ABBA (b. 1972)', artist: 'YAYO', image: '/images/abba.jpg' },
  { title: 'Adele (b. 1988)', artist: 'YAYO', image: '/images/adele.jpg' },
  { title: 'Avicii (b. 1989)', artist: 'YAYO', image: '/images/avicii.jpg' },
  { title: 'Daft Punk (b. 1993)', artist: 'YAYO', image: '/images/daft_punk.jpg' },
  { title: 'Elvis Presley (b. 1935)', artist: 'YAYO', image: '/images/elvis_presley.jpg' },
  { title: 'Kurt Cobain (b. 1967)', artist: 'YAYO', image: '/images/kurt_cobain.jpg' },
  { title: 'Michael Jackson (b. 1958)', artist: 'YAYO', image: '/images/michael_jackson.jpg' },
  { title: 'The Beatles (b. 1960)', artist: 'YAYO', image: '/images/the_beatles.jpg' },
  { title: 'Whitney Houston (b. 1963)', artist: 'YAYO', image: '/images/whitney_houston.jpg' },
]

export default function Gallery() {
return (
<section className="overflow-hidden py-16 sm:py-24 lg:py-32">
<motion.div
className="flex gap-4 sm:gap-8 md:gap-12 lg:gap-16 px-4 sm:px-8 md:px-12"
animate={{ x: ['0%', '-50%'] }}
transition={{
repeat: Infinity,
repeatType: 'loop',
duration: 40,
ease: 'linear',
}}
>
{[...artworks, ...artworks].map((art, i) => (
<div key={i} className="min-w-[280px] sm:min-w-[320px] md:min-w-[380px] lg:min-w-[420px]">
<div className="mb-3 sm:mb-4">
<Image
src={art.image}
alt={art.title}
className="w-full h-[380px] sm:h-[440px] md:h-[500px] lg:h-[560px] object-cover border-2 border-black"
/>
</div>
<div className="flex justify-between text-[10px] sm:text-xs tracking-widest">
<span className="truncate pr-2">{art.title}</span>
<span className="text-gray-400 flex-shrink-0">{art.artist}</span>
</div>
</div>
))}
</motion.div>
</section>
)
}