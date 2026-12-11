const steps = [
  {
    date: 'Oct. 2024 – Avril 2026',
    title: 'Responsable de Pôle Digital',
    company: 'Timmxware (Teamx)',
    text: 'Création et mise en ligne de sites et d’un intranet, maintenance de nombreux clients (RFI, RATP, CNGE…). Pilotage Agile d’équipes de 8+ personnes, KPI de vélocité, responsabilité des mises en production.',
  },
  {
    date: 'Nov. 2020 – Oct. 2024',
    title: 'Chef de projet / Lead dev front',
    company: 'Stellantis (Infotel)',
    text: 'Site Stellantisandyou.com : rituels Agile, moteur de recherche Algolia avec géolocalisation, accessibilité WCAG, performance et tests automatisés.',
  },
  {
    date: '2017 – 2020',
    title: 'Dev front / Scrum Master',
    company: 'OUI SNCF · L’Occitane · Mazarine Digital',
    text: 'Gare et Connexion, redesign du site L’Occitane sur 62 pays, sites de luxe. Accessibilité, webperf, intégration responsive.',
  },
  {
    date: '2011 – 2016',
    title: 'Dev front & chef de projet technique',
    company: 'ENGIE · Timmxware · Websiting · Visualagency',
    text: 'Refonte Drupal d’ENGIE, sites vitrines et e-commerce (WordPress, Prestashop, Magento), formation d’équipes.',
  },
]

const clients = ['Stellantis', 'SNCF', 'L’Occitane', 'ENGIE', 'RATP']

export default function Journey() {
  return (
    <section id="parcours">
      <div className="w">
        <div className="k">Parcours</div>
        <h2>Des grands comptes aux projets sur mesure</h2>
        <div className="tl">
          {steps.map((step) => (
            <div className="r" key={step.title}>
              <div className="dt">{step.date}</div>
              <div>
                <h3>{step.title}</h3>
                <div className="c">{step.company}</div>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="cl">
          {clients.map((client) => (
            <span key={client}>{client}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
