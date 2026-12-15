import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

export function FutureLeaders() {
  const pt = useLang().lang === 'pt'
  return <section className="leaders" id="future-leaders">
    <div className="season-inner">
      <div className="season-label">{pt ? 'Em breve' : 'Coming soon'}</div>
      <h2>244 Future Leaders <em>2027</em></h2>
      <p>{pt ? 'Ligaremos a diáspora angolana no Reino Unido a empresas de referência em Angola através de estágios e mentoria.' : 'We will connect the Angolan diaspora in the UK with leading companies in Angola through internships and mentoring.'}</p>
      <div className="leader-grid">
        <article><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M12 11v3"/></svg>
          <h3>{pt ? 'Estágios' : 'Internships'}</h3>
          <p>{pt ? 'Os estágios terão a duração de um a três meses em Angola, entre Junho e Setembro de 2027.' : 'Internships in Angola will last one to three months between June and September 2027.'}</p>
        </article>
        <article><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2M16 4a4 4 0 0 1 0 8m2 2q4 1 4 7"/></svg>
          <h3>{pt ? 'Mentoria' : 'Mentoring'}</h3>
          <p>{pt ? 'Poderás receber orientação de executivos e profissionais de vários sectores, com ou sem estágio.' : 'You’ll be able to get guidance from executives and professionals across sectors, alongside an internship or on its own.'}</p>
        </article>
      </div>
      <Link to="/future-leaders">{pt ? 'Conhecer o programa' : 'About the programme'} →</Link>
    </div>
  </section>
}
