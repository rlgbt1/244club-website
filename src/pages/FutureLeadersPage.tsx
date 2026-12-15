import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import '../styles/season.css'
import '../styles/programme.css'

const copy = {
  pt: {
    back: 'Voltar ao início',
    status: 'Em breve',
    lead: 'Ligaremos a diáspora angolana no Reino Unido a empresas de referência em Angola através de estágios e mentoria.',
    heading: 'Como vai funcionar?',
    intro: 'Para quem estuda no Reino Unido e pensa em trabalhar em Angola, pode ser difícil imaginar o dia a dia de uma profissão à distância. O 244 Future Leaders vai aproximar-te das pessoas que já trabalham nas áreas que te interessam.',
    choice: 'O que gostarias de fazer?',
    paths: [
      { label: 'Estágio', title: 'Trabalhar com uma equipa em Angola', body: 'Durante um a três meses, poderás conhecer o funcionamento de uma empresa por dentro e aplicar o que aprendeste na universidade. Os estágios estão previstos para o período entre Junho e Setembro de 2027.', example: 'Que conhecimentos do meu curso gostaria de pôr em prática?' },
      { label: 'Mentoria', title: 'Conversar com quem conhece o sector', body: 'Poderás explorar opções de carreira com executivos e profissionais de diferentes sectores. A mentoria poderá decorrer de forma independente, mesmo que não faças um estágio.', example: 'Como é um dia de trabalho nesta área e que competências devo desenvolver?' },
      { label: 'Ambos', title: 'Juntar a experiência à orientação', body: 'A mentoria também poderá acompanhar o estágio. Poderás levar para as conversas com o teu mentor situações que encontras no trabalho e pensar em como aplicar o que aprendeste.', example: 'Que parte do estágio mais me interessou e como posso continuar a explorá-la?' },
    ],
    prompt: 'Uma pergunta para começar',
    next: 'Quando abrem as candidaturas?',
    release: 'A abertura está prevista para o início de 2027. As candidaturas ainda estão fechadas. A data exacta e as instruções para participar serão anunciadas no lançamento.',
  },
  en: {
    back: 'Back to home',
    status: 'Coming soon',
    lead: 'We will connect the Angolan diaspora in the UK with leading companies in Angola through internships and mentoring.',
    heading: 'How will it work?',
    intro: 'If you study in the UK and are considering a career in Angola, it can be hard to picture the day-to-day work from abroad. 244 Future Leaders will introduce you to people working in the fields you want to explore.',
    choice: 'What would you like to do?',
    paths: [
      { label: 'Internship', title: 'Work with a team in Angola', body: 'You’ll spend one to three months getting to know a company from the inside and putting your university studies into practice. Internships are planned for June to September 2027.', example: 'Which parts of my course would I like to put into practice?' },
      { label: 'Mentoring', title: 'Talk to someone in the field', body: 'You’ll be able to explore career options with executives and professionals across different sectors. You can take part in mentoring on its own, even if you don’t do an internship.', example: 'What does a typical day in this field look like, and which skills should I develop?' },
      { label: 'Both', title: 'Bring your work into the conversation', body: 'Mentoring can also run alongside an internship. You’ll be able to discuss situations you encounter at work with your mentor and decide how to use what you’ve learned.', example: 'Which part of my internship did I enjoy most, and how could I explore it further?' },
    ],
    prompt: 'A question to start with',
    next: 'When will applications open?',
    release: 'Applications are planned for early 2027 and are still closed. We’ll announce the exact date and how to take part when the programme launches.',
  },
}

export default function FutureLeadersPage() {
  const { lang } = useLang()
  const t = copy[lang]
  const [selected, setSelected] = useState(0)
  const path = t.paths[selected]
  return <div className="programme">
    <header className="leaders">
      <div className="season-inner">
        <Link className="programme-back" to="/#future-leaders">← {t.back}</Link>
        <div className="season-label">{t.status}</div>
        <h1>244 Future Leaders <em>2027</em></h1>
        <p>{t.lead}</p>
      </div>
    </header>
    <section className="season programme-guide">
      <div className="season-inner">
        <h2>{t.heading}</h2>
        <p>{t.intro}</p>
        <div className="programme-map">
          <h3 id="path-question">{t.choice}</h3>
          <svg aria-hidden="true" viewBox="0 0 600 48" preserveAspectRatio="none">
            <path d="M300 0 V48 M100 48 V34 Q100 24 110 24 H490 Q500 24 500 34 V48" />
            <path className="chosen-path" d={['M300 0 V24 H110 Q100 24 100 34 V48','M300 0 V48','M300 0 V24 H490 Q500 24 500 34 V48'][selected]} />
          </svg>
          <div className="programme-choices" role="group" aria-labelledby="path-question">
            {t.paths.map((item, i) => <button type="button" key={i} aria-pressed={selected === i}
              aria-controls="path-info" onClick={() => setSelected(i)}>{item.label}</button>)}
          </div>
          <div id="path-info" aria-live="polite" aria-atomic="true">
            <div><h3>{path.title}</h3><p>{path.body}</p></div>
            <aside><span className="season-label">{t.prompt}</span><p>{path.example}</p></aside>
          </div>
        </div>
        <div className="programme-release"><h3>{t.next}</h3><p>{t.release}</p></div>
      </div>
    </section>
  </div>
}
