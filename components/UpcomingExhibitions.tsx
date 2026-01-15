'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'


interface Exhibition {
date: string
exhibitor: string
title: string
image: string
}


const exhibitions: Exhibition[] = [
{
date: 'NOV 5 – JAN 30, 2024',
exhibitor: 'UNIVERSAL SCHOOL OF ARTS 2023',
title: 'GLOBAL FOLK ARTS',
image: '/images/ex1.jpg',
},
{
date: 'JAN 01 – JAN 30, 2024',
exhibitor: 'LEVINNON, NEW YORK EMERGING ARTISTS',
title: 'LOVABLE EARTH: PIONEER OF ART',
image: '/images/ex2.jpg',
},
{
date: 'JAN 5 – MAR 30, 2024',
exhibitor: 'JOHNSON, MARY ANN, @RTIST, ÉVORY',
title: 'SOULSCAPE: AN ABSTRACT PLAY',
image: '/images/ex3.jpg',
},
{
date: 'SEP 17 – OCT 20, 2024',
exhibitor: 'RHEA GASOTREA, LEE CHANG‑MIN',
title: 'EXPLORATION OF REALITIES',
image: '/images/ex4.jpg',
},
]


export default function UpcomingExhibitions() {
const [active, setActive] = useState<Exhibition | null>(null)


return (
<section className="bg-[#1c1c1c] text-white px-10 py-40 relative">
<div className="max-w-7xl mx-auto">
{/* Header */}
<div className="flex justify-between items-end mb-16">
<h2 className="text-6xl font-light">UPCOMING</h2>
<h2 className="text-6xl font-light">EXHIBITIONS</h2>
</div>


{/* Table Head */}
<div className="grid grid-cols-3 text-sm text-gray-400 border-b border-gray-600 pb-4">
<span>DATE</span>
<span>EXHIBITOR</span>
<span>TITLE</span>
</div>


{/* Rows */}
<div className="divide-y divide-gray-700">
{exhibitions.map((ex, i) => (
<div
key={i}
onMouseEnter={() => setActive(ex)}
onMouseLeave={() => setActive(null)}
className="grid grid-cols-3 py-10 text-xl cursor-pointer"
>
<span className="text-gray-400">{ex.date}</span>
<span>{ex.exhibitor}</span>
<span>{ex.title}</span>
</div>
))}
</div>
</div>


{/* Hover Image */}
<AnimatePresence>
{active && (
<motion.div
key={active.image}
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
exit={{ opacity: 0, scale: 0.95 }}
transition={{ duration: 0.25 }}
className="pointer-events-none absolute right-24 top-1/2 -translate-y-1/2 w-[260px] h-[360px]"
>
<Image
  src={active.image}
  alt={active.title}
  fill
  className="object-cover rounded-lg"
/>
</motion.div>
)}
</AnimatePresence>
</section>
)
}