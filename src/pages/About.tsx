import BioSection from '../components/BioSection'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import SkillsGrid from '../components/SkillsGrid'

export default function About() {
  return (
    <div className="page-content">
      <SiteHeader
        title="About Me"
        subtitle="Focused on modular design, clear communication, and steady progress."
      />
      <BioSection />
      <SkillsGrid />
      <SiteFooter />
    </div>
  )
}
