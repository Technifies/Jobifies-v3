import Header from '../components/Header'
import Hero from '../components/Hero'
import FeaturedJobs from '../components/FeaturedJobs'
import Categories from '../components/Categories'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedJobs />
      <Categories />
      <Footer />
    </main>
  )
}
