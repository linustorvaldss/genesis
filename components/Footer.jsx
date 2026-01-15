export default function Footer() {
return (
<footer className="bg-[#f5f5f5] text-black px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24 border-t-black border-t-1">
<div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 md:gap-16">
{/* Social */}
{/* <div>
<h4 className="text-black text-base sm:text-lg font-semibold mb-4 sm:mb-6">SOCIAL MEDIA</h4>
<ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
<li>INSTAGRAM</li>
<li>TWITTER</li>
<li>FACEBOOK</li>
<li>LINKEDIN</li>
</ul>
</div> */}
</div>

<div className="max-w-7xl mx-auto mt-12 sm:mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 md:gap-16">
{/* Brand */}
<div className="sm:col-span-2">
<h3 className="text-black text-xl sm:text-2xl mb-3 sm:mb-4">Galleria</h3>
<p className="text-xs sm:text-sm text-black space-y-1">
<span className="block">(+123) 456 789000</span>
<span className="block">Los diseños fueron realizados por YAYO ACOSTA</span>
<span className="block">support@artgalleria.com</span>
<span className="block">Colombia, Bucaramanga - Santander</span>
</p>
</div>

{/* Artists */}
<div>
<h4 className="text-black text-base sm:text-lg font-semibold mb-4 sm:mb-6">ARTISTS</h4>
<ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
<li>ABBA</li>
<li>ADELE</li>
<li>AVICII</li>
<li>DAFT PUNK</li>

</ul>
</div>
</div>
</footer>
)
}