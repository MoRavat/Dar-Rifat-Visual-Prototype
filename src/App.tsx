import { useEffect, useState } from 'react'
import { activities, hifzStudyOptions, hostelPeriods, qiraatPathways, qiraatTexts, tajwidTexts, team } from './data/siteContent'

const navItems = [
  { label: 'About Dar Rifat', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Student life', href: '#student-life' },
  { label: 'Teaching team', href: '#people' },
]

const programmeNames = ['Hifẓ', 'ʿUlūm Sharʿiyyah', 'Qirāʾāt', 'Tajwīd']

function Brand() {
  return <a className="brand" href="#top" aria-label="Dar Rifat home"><img src="./assets/dar-rifat-logo.webp" alt="Dar Rifat" /></a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProgramme, setActiveProgramme] = useState(0)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const programmeSections = document.querySelectorAll<HTMLElement>('[data-programme-index]')
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]
      if (current) setActiveProgramme(Number((current.target as HTMLElement).dataset.programmeIndex))
    }, { rootMargin: '-32% 0px -48% 0px', threshold: [0, 0.15, 0.4] })

    programmeSections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" id="top">
      <div className="header-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close menu' : 'Menu'}
        </button>
        <nav id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          <a className="nav-cta" href="#enquiries" onClick={closeMenu}>Register your interest</a>
        </nav>
      </div>
    </header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">A life of study,<br /><span>rooted in the Qur’an.</span></h1>
            <p>Qur’an memorisation, recitation and the study of Islamic sciences at Dar Rifat.</p>
            <a className="button button-primary" href="#programmes">Explore programmes</a>
          </div>
          <div className="hero-visual"><img src="./assets/quran-cover.webp" alt="A green Qur’an with a gold cover design" fetchPriority="high" /></div>
        </div>
      </section>

      <section className="intro section-wrap" id="about">
        <h2>Learning with<br /><span>purpose and care.</span></h2>
        <div className="intro-copy">
          <p className="lead">Dar Rifat brings together Qur’an-centred learning and structured study in Islamic sciences.</p>
          <p>Families can explore Hifẓ, the Azhar Curriculum, advanced Qirāʾāt pathways and Tajwīd texts. Further programme details can be confirmed with the institution.</p>
        </div>
      </section>

      <section className="programmes" id="programmes">
        <div className="section-wrap programmes-inner">
          <div className="section-title"><h2>Programmes</h2></div>
          <div className="programmes-layout">
          <div className="programme-list">
          <article className="programme hifz-programme" data-programme-index="0">
            <div className="programme-heading"><h3>Hifẓ</h3><p>Qur’an memorisation</p></div>
            <div className="programme-details">
              <p className="programme-teaser">Full-time, part-time and online study options.</p>
              <details className="programme-more">
                <summary>Read course details</summary>
                <div className="programme-expanded">
                  <table className="hifz-table">
                    <thead><tr><th scope="col">Study option</th><th scope="col">Schedule</th><th scope="col">Fee</th></tr></thead>
                    <tbody>{hifzStudyOptions.map((option) => <tr key={option.name}>
                      <th scope="row">{option.name}</th>
                      <td>{option.name === 'Online' ? option.hours[0] : option.hours.join(' · ')}</td>
                      <td>{option.name === 'Online' ? 'Enquire for details' : option.fee}</td>
                    </tr>)}</tbody>
                  </table>
                  <p className="fee-note">The billing period for the full-time and part-time fees needs confirmation. No fee was provided for online Hifẓ.</p>
                </div>
              </details>
            </div>
          </article>

          <article className="programme ulum-programme" data-programme-index="1">
            <div className="programme-heading"><h3>ʿUlūm Sharʿiyyah</h3></div>
            <div className="programme-details curriculum-details">
              <p className="programme-teaser">Azhar Curriculum</p>
              <details className="programme-more">
                <summary>Read course details</summary>
                <div className="programme-expanded"><ul className="syllabus-list"><li>Primary School syllabus</li><li>Secondary School syllabus</li></ul></div>
              </details>
            </div>
          </article>

          <article className="programme qiraat-programme" data-programme-index="2">
            <div className="programme-heading"><h3>Qirāʾāt</h3><p>Advanced recitation study</p></div>
            <div className="programme-details">
              <p className="programme-teaser">Completion pathways and major commentaries.</p>
              <details className="programme-more">
                <summary>Read course details</summary>
                <div className="programme-expanded">
                  <ul className="pathway-list">{qiraatPathways.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className="commentaries"><h4>Major Qirāʾāt commentaries</h4><p>{qiraatTexts.join(' · ')}</p></div>
                </div>
              </details>
            </div>
          </article>

          <article className="programme tajwid-programme" data-programme-index="3">
            <div className="programme-heading"><h3>Tajwīd</h3></div>
            <div className="programme-details">
              <p className="programme-teaser">Study of classical Tajwīd texts.</p>
              <details className="programme-more">
                <summary>Read course details</summary>
                <div className="programme-expanded"><ul className="tajwid-list">{tajwidTexts.map((text) => <li key={text}>{text}</li>)}</ul></div>
              </details>
            </div>
          </article>
          </div>
          <aside className="programme-progress" aria-label="Programme reading progress" aria-live="polite">
            <span className="programme-progress-count">{String(activeProgramme + 1).padStart(2, '0')} <span>/ 04</span></span>
            <span className="programme-progress-name" key={activeProgramme}>{programmeNames[activeProgramme]}</span>
          </aside>
          </div>
        </div>
      </section>

      <section className="student-life section-wrap" id="student-life">
        <div className="life-heading"><h2>Learning beyond<br /><span>the classroom.</span></h2><p>Hostel accommodation and enrichment activities are part of student life at Dar Rifat.</p></div>
        <div className="life-content">
          <article className="hostel-block">
            <h3>Hostel accommodation</h3>
            <p>Accommodation is available for students enrolled in Hifẓ and ʿUlūm Sharʿiyyah. Supervised study or activity periods are scheduled through the day:</p>
            <ul className="hostel-schedule">{hostelPeriods.map((period) => <li key={period.time}><strong>{period.time}</strong>{period.duration && <span>{period.duration}</span>}</li>)}</ul>
            <p className="hostel-note">Enquire for confirmed hostel fee details. A hostel handbook and agreement are intended to be available.</p>
          </article>
          <article className="enrichment-block">
            <h3>Enrichment programme</h3>
            <p>Established in 2024, the programme includes weekly football.</p>
            <p>Monthly activities may include {activities.slice(1).join(', ').toLowerCase()}.</p>
            <p>Educational trips give students insight into traditional Islamic knowledge.</p>
          </article>
        </div>
      </section>

      <section className="people" id="people"><div className="section-wrap people-inner">
        <div className="people-heading"><h2>The teaching<br /><span>team and trustees.</span></h2><p>Leadership, teaching and stewardship at Dar Rifat.</p></div>
        <dl className="team-list">{team.map((member) => <div className="team-row" key={member.role}><dt>{member.role}</dt><dd>{member.name}</dd></div>)}</dl>
      </div></section>

      <section className="enquiry" id="enquiries"><div className="enquiry-inner">
        <div><h2>Explore a path<br /><span>of study.</span></h2><p>Families interested in Dar Rifat can register their interest when the institution’s enquiry route is confirmed.</p></div>
        <div className="enquiry-action"><a className="button button-light" href="#interest-note">Register your interest</a><p id="interest-note">Prototype preview. This link does not collect personal details. Registration and enquiry functionality are not live.</p></div>
      </div></section>
    </main>

    <footer className="site-footer"><div className="footer-main"><Brand /><nav aria-label="Footer navigation"><a href="#programmes">Programmes</a><a href="#student-life">Student life</a><a href="#people">Teaching team</a><a href="#top">Back to top</a></nav></div><div className="footer-bottom"><span>© Dar Rifat</span><span>Information shown is for review and confirmation.</span></div></footer>
  </>
}

export default App
