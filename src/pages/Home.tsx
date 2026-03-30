import HeroSection from '../components/HeroSection'
import Highlights from '../components/Highlights'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'

export default function Home() {
  return (
    <div className="page-content">
      <SiteHeader
        title="Hello, I'm Archie."
        subtitle="A frontend developer who enjoys turning ideas into clean and reliable user experiences."
      />
      <HeroSection />
      <Highlights />
      <SiteFooter />
    </div>
  )
}
