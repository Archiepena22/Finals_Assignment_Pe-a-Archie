type SiteHeaderProps = {
  title: string
  subtitle: string
}

export default function SiteHeader({ title, subtitle }: SiteHeaderProps) {
  return (
    <section className="site-header">
      <p className="eyebrow">Personal Portfolio</p>
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
    </section>
  )
}
