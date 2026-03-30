const skills = [
  'Component Design',
  'Responsive Layouts',
  'React Router',
  'Form Handling',
  'Design Systems',
  'Git Workflow',
]

export default function SkillsGrid() {
  return (
    <section className="skills">
      <h3>Core Strengths</h3>
      <div className="skills-grid">
        {skills.map((skill) => (
          <span key={skill} className="skill-pill">
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
