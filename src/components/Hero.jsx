const accompaniments = [
  'Sites & plateformes web',
  'Cas d’usage IA & data',
  'Pilotage Agile des projets',
  'Accessibilité & performance',
]

export default function Hero() {
  return (
    <div className="hero">
      <div className="w g">
        <div>
          <div className="k">Conseil web &amp; IA en entreprise</div>
          <h1>
            Le web que je construis depuis 15 ans, <em>l’IA</em> en plus.
          </h1>
          <p className="l">
            Chef de projet et expert web, formé à l’IA, à la data et à la création de valeur à
            l’ESSEC Business School. J’aide les entreprises à livrer de meilleurs sites, et à
            utiliser l’IA là où elle change vraiment les choses.
          </p>
          <div className="b">
            <a className="btn" href="#contact">Discutons de votre projet</a>
            <a className="btn o" href="#parcours">Voir mon parcours</a>
          </div>
        </div>
        <aside className="panel">
          <h3>Je vous accompagne sur</h3>
          <ul>
            {accompaniments.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}
