const skills = [
  { title: 'Du côté technique', text: '15 ans de web : front, CMS, e-commerce, API, tests' },
  { title: 'Du côté métier', text: 'Échanges avec équipes produit, data et direction' },
  { title: 'Du côté valeur', text: 'KPI, budget, priorisation, risques' },
  { title: 'Du côté IA', text: 'Cas d’usage, data, adoption en entreprise' },
]

export default function IaSection() {
  return (
    <section id="ia" className="ess">
      <div className="w g">
        <div>
          <div className="k">Formation ESSEC Business School</div>
          <h2>IA, data et création de valeur</h2>
          <p>
            J’ai complété mon expérience technique par la formation « IA, data et création de
            valeur » de l’ESSEC Business School.
          </p>
          <p>
            Mon approche : partir du besoin métier et du résultat attendu, pas de la technologie.
            L’IA vient quand elle sert un objectif mesurable.
          </p>
        </div>
        <div className="sk">
          {skills.map((skill) => (
            <div key={skill.title}>
              <b>{skill.title}</b>
              <span>{skill.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
