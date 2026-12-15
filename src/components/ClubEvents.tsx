import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { events, type ClubEvent } from '../content/events'
import { useLang } from '../context/LanguageContext'
import { asset } from '../utils/asset'
import '../styles/season.css'

const file = (name: string) => asset('/assets/events/2026/' + name)
function Photo({event, index, large = false}: {event: ClubEvent; index: number; large?: boolean}) {
  const l = useLang().lang === 'pt' ? 1 : 0
  const photo = event.photos[index]
  return <img src={file(photo[0] + '-540.webp')}
    srcSet={file(photo[0] + '-540.webp') + ' 540w, ' + file(photo[0] + '-1440.webp') + ' 1440w'}
    sizes={large ? '95vw' : '(max-width: 740px) 92vw, 42vw'}
    loading="lazy" decoding="async" alt={event.title[l] + ', ' + event.city[l] + '. ' + photo[l+1]} />
}

function Moment({event}: {event: ClubEvent}) {
  const pt = useLang().lang === 'pt'
  const l = pt ? 1 : 0
  const [index, setIndex] = useState(-2)
  const dialog = useRef<HTMLDialogElement>(null)
  const galleryFilm = event.film === 'games'
  const photoStart = galleryFilm ? 1 : 0
  const count = event.photos.length + photoStart
  const showingFilm = index === -1 || (galleryFilm && index === 0)
  const feature = event.id === 'consulate'
  const date = new Intl.DateTimeFormat(pt ? 'pt-PT' : 'en-GB', {
    day: event.date.length === 10 ? 'numeric' : undefined, month:'long', year:'numeric', timeZone:'UTC'
  }).format(new Date(event.date))
  function change(step:number) { setIndex(i => (i + count + step) % count) }
  return <article className={'moment ' + event.id} id={event.id}>
    <button className="moment-cover" onClick={() => {setIndex(0);dialog.current?.showModal()}}>
      <Photo event={event} index={0}/>
      <span>{galleryFilm ? (pt ? '▶ Vídeo e galeria' : '▶ Video & gallery') : count === 1 ? (pt ? 'Ver cartaz' : 'View flyer') : (pt ? 'Ver galeria' : 'View gallery') + ' · ' + count} ↗</span>
    </button>
    <div className="moment-body">
      <div className="moment-date"><time dateTime={event.date}>{date}</time><span>{event.city[l]}</span></div>
      <h3>{event.title[l]}</h3>
      <p>{event.description[l]}</p>
      {feature && <small>{pt ? 'Em parceria com o Consulado Geral de Angola em Londres' : 'In partnership with the Consulate General of Angola in London'}</small>}
      {event.film && !galleryFilm && <button className="film" onClick={() => {setIndex(-1);dialog.current?.showModal()}}>
        <img loading="lazy" alt="" src={file(event.film + '-540.webp')}/>
        <span aria-hidden="true">▶</span>{pt ? 'Ouvir o Embaixador' : 'Hear the Ambassador'} · 1:33
      </button>}
    </div>
    {feature && <div className="speech-note"><div><strong>José Patrício</strong><small>{pt ? 'Embaixador de Angola no Reino Unido e na Irlanda' : 'Ambassador of Angola to the United Kingdom and Ireland'}</small></div>
      <p>{pt ? 'Para José Patrício, o nome 244 traduz a identidade angolana. Elogiou a criatividade e a iniciativa dos estudantes e lembrou que o futuro de Angola começa hoje, com eles.' : 'For José Patrício, the name 244 expresses Angolan identity. He praised the students’ creativity and initiative and reminded them that Angola’s future starts today, with them.'}</p></div>}
    <dialog ref={dialog} aria-label={event.title[l]} onClose={() => setIndex(-2)}
      onClick={e => {if(e.target === e.currentTarget) dialog.current?.close()}}
      onKeyDown={e => {if(e.target instanceof HTMLVideoElement) return; if(index >= 0 && e.key === 'ArrowLeft') change(-1); if(index >= 0 && e.key === 'ArrowRight') change(1)}}>
      <button className="exit-gallery" aria-label={pt ? 'Fechar' : 'Close'} onClick={() => dialog.current?.close()}>×</button>
      {showingFilm ? <video aria-label={event.title[l]} controls autoPlay playsInline poster={file(event.film + '-540.webp')} src={file(event.film + '.mp4')} /> :
        index >= 0 && <Photo event={event} index={index - photoStart} large/>}
      {index >= 0 && count > 1 && <div className="gallery-controls">
        <button aria-label={pt ? 'Anterior' : 'Previous'} onClick={() => change(-1)}>←</button>
        <span aria-live="polite">{index+1} / {count}</span>
        <button aria-label={pt ? 'Seguinte' : 'Next'} onClick={() => change(1)}>→</button>
      </div>}
    </dialog>
  </article>
}

export function ClubEvents({home=false}) {
  const pt = useLang().lang === 'pt'
  const Heading = home ? 'h2' : 'h1'
  return <section className={'season' + (home ? '' : ' season-page')} id="events-preview">
    <div className="season-inner">
      <div className="season-label">{pt ? 'A comunidade em 2026' : 'Our community in 2026'}</div>
      <Heading>{pt ? 'De Londres ao ' : 'From London to the '}<em>{pt ? 'mundo.' : 'world.'}</em></Heading>
      {events.map(event => <Moment key={event.id} event={event}/>)}
      {home && <Link className="season-link" to="/events#archive">{pt ? 'Mais encontros do clube' : 'More club gatherings'} ↗</Link>}
    </div>
  </section>
}
