const stats = [
  { value: '15 ans', label: 'de projets web en entreprise' },
  { value: '8+', label: 'personnes pilotées en Agile' },
  { value: '62', label: 'pays couverts sur un site international' },
  { value: 'PSPO', label: 'certifié Scrum.org (2023)' },
]

export default function Stats() {
  return (
    <div className="stats">
      <div className="w">
        {stats.map((s) => (
          <div key={s.value}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
