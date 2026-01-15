'use client'
import { motion } from 'framer-motion'


export default function Hero() {
return (
<section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
<motion.div
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1 }}
className="text-center max-w-5xl"
>
<h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
UNLOCK YOUR IMAGINATION
</h1>
<p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto px-4">
Discover contemporary art from visionary artists around the world.
</p>
</motion.div>
</section>
)
}