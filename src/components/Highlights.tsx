const highlights = [
  {
    title: 'Modular UI',
    text: 'Reusable React components that keep pages consistent and easy to extend.',
  },
  {
    title: 'User Focused',
    text: 'Layouts that prioritize clarity, accessibility, and intuitive navigation.',
  },
  {
    title: 'Reliable Delivery',
    text: 'Clear commits, clean structure, and steady progress from idea to launch.',
  },
]

export default function Highlights() {
  return (
    <section className="highlights">
      {highlights.map((item) => (
        <article key={item.title} className="highlight-card">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  )
}
