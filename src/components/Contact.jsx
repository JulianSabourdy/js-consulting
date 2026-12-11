import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Contact via votre site – ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name} – ${email}`)
    window.location.href = `mailto:sabourdyjulian@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="ct">
      <div className="w g">
        <div>
          <div className="k">Contact</div>
          <h2>Parlons de votre projet</h2>
          <p style={{ color: 'var(--mut)', marginBottom: 24 }}>
            Basé à Montevrain (RER A), j’interviens en Île-de-France et à distance.
          </p>
          <a className="m" href="mailto:sabourdyjulian@gmail.com">sabourdyjulian@gmail.com</a>{' '}
          <a className="m" href="tel:+33788178843">07 88 17 88 43</a>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre email"
            required
          />
          <textarea
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Votre besoin en quelques mots"
            required
          />
          <button className="btn" style={{ border: 0, cursor: 'pointer', font: "600 17px 'Open Sans'" }}>
            Envoyer par email
          </button>
        </form>
      </div>
    </section>
  )
}
