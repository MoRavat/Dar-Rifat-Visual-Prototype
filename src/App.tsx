import { useState } from 'react'
import { activities, hifzStudyOptions, hostelPeriods, qiraatPathways, qiraatTexts, tajwidTexts, team } from './data/siteContent'

const navItems = [
  { label: 'Our approach', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Student life', href: '#student-life' },
  { label: 'People', href: '#people' },
]

function Brand() {
  return <a className="brand" href="#top" aria-label="Dar Rifat home"><span className="brand-mark" aria-hidden="true">DR</span><span>Dar Rifat<small>Qur’an & Islamic studies</small></span></a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="header-inner">
          <Brand />
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? 'Close' : 'Menu'}</span><span className={`menu-icon ${menuOpen ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
          </button>
          <nav id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
            <a className="nav-cta" href="#enquiries" onClick={closeMenu}>Register your interest <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />A place for focused study</p>
            <h1 id="hero-title">Learn with care.<br /><em>Study with purpose.</em></h1>
            <p className="hero-intro">Dar Rifat offers Qur’an memorisation and Islamic studies in a setting shaped around attentive teaching, steady practice and shared learning.</p>
            <a className="text-link hero-link" href="#programmes">Explore programmes <span aria-hidden="true">↓</span></a>
            <div className="hero-note"><span className="note-index">01</span><span>Qur’an-centred learning<br />for every stage of study</span></div>
          </div>
          <div className="hero-art" role="img" aria-label="A quiet study space represented through a warm, architectural illustration">
            <div className="art-caption"><span>STUDY JOURNAL</span><span>01 / DAR RIFAT</span></div>
            <div className="arch-frame"><div className="arch-inner"><span className="sun-disc" /><div className="study-table"><span className="book book-one" /><span className="book book-two" /><span className="table-leg" /></div><div className="window-lines"><i /><i /><i /><i /></div><div className="floor-line" /></div></div>
            <div className="art-side-note">A considered space<br />for learning to take root</div>
            <span className="art-corner corner-a" /><span className="art-corner corner-b" />
          </div>
          <div className="hero-foot"><span>QUR’AN · TAJWĪD · ISLAMIC STUDIES</span><span>SCROLL TO EXPLORE&nbsp; ↓</span></div>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-label"><span>01</span><span>About Dar Rifat</span></div>
          <div className="intro-body"><h2>A steady path<br />through <em>sacred learning.</em></h2><div className="intro-text"><p>At Dar Rifat, students can pursue Qur’an memorisation, the study of recitation and foundational Islamic sciences. Programmes are presented here as a starting point for families to understand the areas of study.</p><p>This first look introduces the learning pathways, the people named in the institution’s brief and the rhythms of student life. Further details can be confirmed directly with the institution.</p><a className="text-link" href="#people">Meet the teaching team <span aria-hidden="true">↗</span></a></div></div>
          <div className="intro-rule"><span>LEARNING AT DAR RIFAT</span><span className="rule" /><span>EST. —</span></div>
        </section>

        <section className="programmes section-wrap" id="programmes">
          <div className="section-heading"><div className="section-label light"><span>02</span><span>Programmes</span></div><p className="section-kicker">Different disciplines.<br />A shared commitment to study.</p></div>
          <div className="programme hifz-programme">
            <div className="programme-title"><span className="programme-number">A / 01</span><h2>Hifẓ</h2><p>Qur’an memorisation</p></div>
            <div className="programme-content"><p className="programme-lede">Options for full-time, part-time and online study.</p><div className="study-options">
              {hifzStudyOptions.map((option, i) => <div className="study-option" key={option.name}><div className="option-top"><span className="option-index">0{i + 1}</span><h3>{option.name}</h3></div><p className="schedule-label">Study times</p><ul>{option.hours.map((hour) => <li key={hour}>{hour}</li>)}</ul><div className="option-fee"><span>Fee listed</span><strong>{option.fee}</strong></div></div>)}
            </div><p className="fee-note">Fee periods were not specified in the supplied information. Please enquire to confirm the billing period. Online fee details are available by enquiry.</p></div>
          </div>
          <div className="programme ulum-programme">
            <div className="programme-title"><span className="programme-number">A / 02</span><h2>ʿUlūm<br />Sharʿiyyah</h2><p>Azhar Curriculum</p></div>
            <div className="curriculum-list"><p className="programme-lede">Islamic sciences following the Azhar Curriculum, with two syllabus stages.</p><div className="curriculum-row"><span>01</span><h3>Primary School syllabus</h3><span className="row-arrow">↗</span></div><div className="curriculum-row"><span>02</span><h3>Secondary School syllabus</h3><span className="row-arrow">↗</span></div></div>
          </div>
          <div className="programme qiraat-programme">
            <div className="programme-title"><span className="programme-number">A / 03</span><h2>Qirāʾāt</h2><p>Advanced recitation study</p></div>
            <div className="qiraat-content"><p className="programme-lede">Advanced study and completion pathways across the Qirāʾāt.</p><div className="pathway-columns"><ul className="pathway-list">{qiraatPathways.slice(0, 4).map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ul><ul className="pathway-list">{qiraatPathways.slice(4).map((item, i) => <li key={item}><span>0{i + 5}</span>{item}</li>)}</ul></div><div className="text-study"><div><span className="mini-label">COMMENTARIES</span><h3>Study of the major Qirāʾāt commentaries</h3></div><p>{qiraatTexts.join(' · ')}</p></div></div>
          </div>
          <div className="tajwid-band"><span className="mini-label">TAJWĪD TEXTS</span><p>{tajwidTexts.join('  /  ')}</p></div>
        </section>

        <section className="student-life section-wrap" id="student-life">
          <div className="section-label"><span>03</span><span>Beyond the classroom</span></div>
          <div className="life-grid"><div className="life-title"><p className="eyebrow"><span className="eyebrow-line" />Student life</p><h2>Room to learn.<br /><em>Time to grow.</em></h2><p className="life-intro">Study is part of a wider daily rhythm. Hostel accommodation and enrichment activities form part of the student experience described by Dar Rifat.</p></div>
            <div className="life-illustration" aria-hidden="true"><div className="life-sun"/><div className="life-arch"><div className="life-arch-inner"><span className="shelf shelf-one"/><span className="shelf shelf-two"/><span className="plant-stem"/><span className="plant-leaf leaf-one"/><span className="plant-leaf leaf-two"/><span className="plant-pot"/></div></div><span className="life-caption">STUDY · REST · COMMUNITY</span></div>
          </div>
          <div className="hostel-row"><div className="hostel-copy"><span className="mini-label">HOSTEL</span><h3>A supervised study rhythm</h3><p>Hostel accommodation is available for students enrolled in Hifẓ and ʿUlūm Sharʿiyyah. The periods below are listed as supervised study or activity times.</p><p className="muted-note">Families should enquire for confirmed hostel fee details. A hostel handbook and agreement are intended to be available.</p></div><div className="hostel-schedule">{hostelPeriods.map((period, index) => <div className="hostel-time" key={period.time}><span>0{index + 1}</span><strong>{period.time}</strong>{period.duration && <small>{period.duration}</small>}</div>)}</div></div>
          <div className="enrichment-row"><div className="enrichment-stamp"><span>EST.</span><strong>2024</strong><span>ENRICHMENT<br />PROGRAMME</span></div><div className="enrichment-copy"><span className="mini-label">ENRICHMENT PROGRAMME</span><h3>Learning beyond lessons</h3><p>Established in 2024, the enrichment programme includes weekly football. Monthly activities may include:</p><div className="activity-list">{activities.slice(1).map((activity) => <span key={activity}>{activity}</span>)}</div><p className="trip-note">Educational trips offer students insight into traditional Islamic knowledge.</p></div></div>
        </section>

        <section className="people section-wrap" id="people">
          <div className="section-label"><span>04</span><span>People & stewardship</span></div>
          <div className="people-heading"><h2>Guided by a<br /><em>dedicated team.</em></h2><p>The roles and names below are supplied by the institution. Further biographies and portraits can be added when approved.</p></div>
          <div className="team-list">{team.map((member, index) => <div className="team-row" key={member.role}><span className="team-number">0{index + 1}</span><span className="team-role">{member.role}</span><strong>{member.name}</strong><span className="team-mark" aria-hidden="true">↗</span></div>)}</div>
        </section>

        <section className="enquiry" id="enquiries">
          <div className="enquiry-inner"><div className="section-label light"><span>05</span><span>Next step</span></div><div className="enquiry-main"><div><p className="eyebrow light-eyebrow"><span className="eyebrow-line" />For families and prospective students</p><h2>Start a<br /><em>conversation.</em></h2></div><div className="enquiry-aside"><p>Interested in a programme? Register your interest with Dar Rifat to learn more. Enquiry and registration details will be confirmed by the institution.</p><a className="enquiry-link" href="#interest-note">Register your interest <span aria-hidden="true">↗</span></a><small id="interest-note">This prototype does not collect personal details. Enquiry functionality will be added after approval.</small></div></div></div>
          <div className="enquiry-bottom"><span>DAR RIFAT · QUR’AN & ISLAMIC STUDIES</span><span>ENQUIRIES / DETAILS TO BE CONFIRMED</span></div>
        </section>
      </main>

      <footer className="site-footer"><Brand /><p>Programmes, study pathways and institutional information for families exploring Dar Rifat.</p><div className="footer-links"><a href="#programmes">Programmes</a><a href="#student-life">Student life</a><a href="#people">People</a><a href="#top">Back to top ↑</a></div><div className="footer-bottom"><span>© Dar Rifat</span><span>Information shown is for review and confirmation.</span></div></footer>
    </>
  )
}

export default App
