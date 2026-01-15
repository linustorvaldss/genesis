'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'


interface StackImage {
src: string
alt: string
}


const images: StackImage[] = [
{ src: '/images/daft_punk.jpg', alt: 'Left exhibition' },
{ src: '/images/elvis_presley.jpg', alt: 'Center exhibition' },
{ src: '/images/whitney_houston.jpg', alt: 'Right exhibition' },
]


export default function FeaturedStack() {
return (
<section className="relative flex justify-center items-center py-16 sm:py-24 md:py-32 lg:py-40 overflow-hidden px-4">
{/* Mobile & Tablet: Vertical Stack */}
<div className="flex flex-col gap-8 w-full max-w-md md:hidden">
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
className="w-full"
>
<Image src={images[0].src} alt={images[0].alt} width={800} height={1000} className="object-cover w-full h-auto border-2 border-black" />
</motion.div>
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, delay: 0.1 }}
className="w-full"
>
<Image src={images[1].src} alt={images[1].alt} width={800} height={1000} className="object-cover w-full h-auto border-2 border-black" />
</motion.div>
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, delay: 0.2 }}
className="w-full"
>
<Image src={images[2].src} alt={images[2].alt} width={800} height={1000} className="object-cover w-full h-auto border-2 border-black" />
</motion.div>
</div>

{/* Desktop: Stacked Rotated Layout */}
<div className="hidden md:block relative w-full max-w-6xl h-[400px] md:h-[500px] lg:h-[600px]">
{/* Left */}
<motion.div
initial={{ opacity: 0, x: -80, rotate: -14 }}
animate={{ opacity: 1, x: 0, rotate: -14 }}
transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
className="absolute left-0 top-1/2 -translate-y-1/2 w-[38%]"
>
<Image src={images[0].src} alt={images[0].alt} width={800} height={1000} className="object-cover w-full h-full border-2 border-black" />
</motion.div>

{/* Center */}
<motion.div
initial={{ opacity: 0, scale: 0.92 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[34%] z-10"
>
<Image src={images[1].src} alt={images[1].alt} width={800} height={1000} className="object-cover w-full h-full border-2 border-black" />
</motion.div>

{/* Right */}
<motion.div
initial={{ opacity: 0, x: 80, rotate: 14 }}
animate={{ opacity: 1, x: 0, rotate: 14 }}
transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
className="absolute right-0 top-1/2 -translate-y-1/2 w-[38%]"
>
<Image src={images[2].src} alt={images[2].alt} width={800} height={1000} className="object-cover w-full h-full border-2 border-black" />
</motion.div>
</div>
</section>
)
}