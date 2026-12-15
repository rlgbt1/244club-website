import { Link } from 'react-router-dom'
import { Fragment } from 'react'
import { useT } from '../i18n'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useOrbitScroll } from '../hooks/useOrbitScroll'
import { asset } from '../utils/asset'
import { ConnectionGlobe } from '../components/ConnectionGlobe'
import { ClubEvents } from '../components/ClubEvents'
import { FutureLeaders } from '../components/FutureLeaders'

export default function HomePage() {
  const t = useT()
  const h = t.home
  useScrollReveal()
  useOrbitScroll()

  const marqueeItems = h.marquee.flatMap((item, i) => [
    <span key={`i${i}`}>{item}</span>,
    <span key={`d${i}`} className="dot">&middot;</span>,
  ])

  return (
    <>
      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-group">
          <div className="orbs-ring" id="orbsRing" aria-hidden="true">
            <div className="orb orb-logo"><div className="orb-content"><img src={asset('/assets/logo.png')} alt="244 Club" loading="eager"/></div></div>
            <div className="orb orb-1"><div className="orb-content"><img src={asset('/assets/images/img-01.jpg')} alt="" loading="eager"/></div></div>
            <div className="orb orb-2"><div className="orb-content"><img src={asset('/assets/mckinseyimg2.png')} alt="" loading="eager" style={{objectPosition:'center center'}}/></div></div>
            <div className="orb orb-3"><div className="orb-content"><img src={asset('/assets/images/img-06.jpg')} alt="" loading="lazy"/></div></div>
            <div className="orb orb-4"><div className="orb-content"><img src={asset('/assets/images/img-04.jpg')} alt="" loading="lazy"/></div></div>
          </div>
          <div className="hero-center">
            <h1 className="hero-headline">
              {h.heroLines[0]}<br/>{h.heroLines[1]}<br/><em>{h.heroLines[2]}</em>
            </h1>
          </div>
        </div>
        <div className="hero-text-below">
          <p className="hero-sub">
            {h.heroSub.split('\n').map((line, i, arr) => (
              <span key={i}>{line}{i < arr.length - 1 && <br/>}</span>
            ))}
          </p>
          <div className="hero-actions">
            <Link to="/join" className="btn btn-primary">{h.cta1}</Link>
            <Link to="/events" className="btn btn-outline">{h.cta2}</Link>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-inner">
          <div className="marquee-copy">{marqueeItems}</div>
          <div className="marquee-copy" aria-hidden="true">{marqueeItems}</div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-band">
        <div className="stats-wrap">
          {h.statsNums.map((num, i) => (
            <Fragment key={num}>
              {i > 0 && <div key={`div${i}`} className="stat-divider" />}
              <div key={num} className="stat-item">
                <span className="stat-num">{num}</span>
                <span className="stat-label">{h.statsLabels[i]}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      {/* WHAT IS 244 */}
      <section className="what-section" id="what">
        <div className="what-wrap">
          <div className="what-left reveal">
            <span className="label">{h.whatLabel}</span>
            <h2>
              {h.whatH2pre}<br/>
              {h.whatH2mid}{' '}
              <span style={{color:'var(--angola-red)'}}>{h.whatDialling}</span>{' '}
              <span style={{color:'var(--angola-gold)'}}>{h.whatCode}</span>
            </h2>
            <p>{h.whatP1}</p>
            <p>{h.whatP2}</p>
            <Link to="/about" className="link-arrow">{h.whatLink}</Link>
          </div>
          <div className="what-right reveal">
            <div className="pillar-block pillar-social">
              <div className="pillar-num">{h.pillar1Num}</div>
              <h3>{h.pillar1Title}</h3>
              <p>{h.pillar1Text}</p>
            </div>
            <div className="pillar-block pillar-pro">
              <div className="pillar-num">{h.pillar2Num}</div>
              <h3>{h.pillar2Title}</h3>
              <p>{h.pillar2Text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* DIASPORA CONNECTION */}
      <section className="connection-section">
        <div className="connection-wrap">
          <div className="connection-copy reveal">
            <span className="label">{h.connectionLabel}</span>
            <h2>{h.connectionH2[0]} <em>{h.connectionH2[1]}</em></h2>
            <p>{h.connectionP}</p>
            <Link to="/join" className="link-arrow connection-link">{h.connectionLink}</Link>
          </div>
          <div className="connection-globe reveal">
            <ConnectionGlobe />
          </div>
        </div>
      </section>

      <ClubEvents home />
      <FutureLeaders />


      {/* JOIN TEASER */}
      <section className="join-teaser" id="join-teaser">
        <div className="join-glow" aria-hidden="true"></div>
        <div className="join-wrap reveal">
          <span className="label">{h.joinLabel}</span>
          <h2>{h.joinH2[0]}<br/>{h.joinH2[1]}</h2>
          <p>{h.joinP}</p>
          <div className="join-actions">
            <Link to="/join" className="btn btn-primary">{h.joinCta1}</Link>
            <Link to="/about" className="btn btn-outline">{h.joinCta2}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
