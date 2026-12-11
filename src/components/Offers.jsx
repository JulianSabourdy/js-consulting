const offers = [
  {
    title: 'Conseil web',
    text: 'Cadrage, refonte, évolution et maintenance de sites et plateformes.',
    items: [
      'Audit performance & accessibilité (WCAG)',
      'Cahier des charges, maquettage, recette',
      'Drupal, WordPress, Symfony, JavaScript',
    ],
  },
  {
    title: 'IA & data en entreprise',
    text: 'Identifier les cas d’usage qui créent de la valeur, puis les mettre en œuvre.',
    items: [
      'Repérage des cas d’usage prioritaires',
      'Intégration d’outils d’IA dans vos process',
      'Conduite du changement des équipes',
    ],
  },
  {
    title: 'Pilotage de projet',
    text: 'Une équipe alignée, un budget suivi, des mises en production sereines.',
    items: [
      'Agile, Scrum, Kanban',
      'Reporting KPI et budget',
      'Mise en production & suivi',
    ],
  },
]

export default function Offers() {
  return (
    <section id="offres">
      <div className="w">
        <div className="k">Mes offres</div>
        <h2>Trois façons de vous faire avancer</h2>
        <div className="off">
          {offers.map((offer) => (
            <article key={offer.title}>
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
              <ul>
                {offer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
