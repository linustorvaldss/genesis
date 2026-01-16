import Navbar from '@/components/Navbar'
// import Hero from '@/components/Hero'
import Gallery from '@/components/Gallery'
import Footer from '@/components/Footer'
import FeaturedStack from '@/components/FeaturedStack'
import UpcomingExhibitions from '@/components/UpcomingExhibitions'


export default function Home() {
return (
<main>
<Navbar />
{/* <Hero /> */}
<FeaturedStack />
<hr></hr>
<Gallery />
<UpcomingExhibitions />
<Footer />
</main>
)
}