import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { about, profile } from '../data/portfolio'
import portrait from '../assets/images/portrait.png'
import bookCover from '../assets/images/aboutBookCover.jpeg'
import resume from '../assets/cv/Anas Lakhal - CV Français Java Full Stack.pdf'
import useReducedMotion from '../hooks/useReducedMotion'

const bioSlides = [about.paragraphs[0], about.paragraphs[1], profile.quote]

export default function IdentityDossier() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const bioRef = useRef<HTMLParagraphElement>(null)
  const bookStageRef = useRef<HTMLDivElement>(null)
  const manuallyLockedOpen = useRef(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const bookStage = bookStageRef.current
    if (!bookStage) return

    const observer = new IntersectionObserver(([entry]) => {
      if (manuallyLockedOpen.current) return
      if (entry.isIntersecting && entry.intersectionRatio >= 0.35) setIsOpen(true)
      else if (!entry.isIntersecting || entry.intersectionRatio === 0) setIsOpen(false)
    }, { threshold: [0, 0.78] })

    observer.observe(bookStage)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const bio = bioRef.current
    if (!bio) return

    if (reducedMotion) {
      gsap.set(bio, { clearProps: 'all' })
      return
    }

    const tween = gsap.fromTo(
      bio,
      { autoAlpha: 0, y: 7 },
      { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
    )
    return () => { tween.kill() }
  }, [activeSlide, reducedMotion])

  const changeSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + bioSlides.length) % bioSlides.length)
  }

  const toggleBook = () => {
    const nextOpen = !isOpen
    manuallyLockedOpen.current = nextOpen
    setIsOpen(nextOpen)
  }

  return (
    <div className="identity-dossier">
      <header className="dossier-intro">
        <p className="dossier-intro__eyebrow">PORTFOLIO ARCHIVE · EDITION I</p>
        <h1>Anas Lakhal</h1>
        <p className="dossier-intro__subtitle">Full Stack Developer · Software Architecture &amp; Web Craft</p>
        <p className="dossier-intro__scroll">SCROLL TO OPEN DOSSIER <span aria-hidden="true">↓</span></p>
      </header>

      <section className="book-section" aria-labelledby="book-section-title">
        <div className="book-section__topline">
          <p id="book-section-title">ABOUT / DOSSIER 01</p>
          <button type="button" className="book-toggle" aria-pressed={isOpen} onClick={toggleBook}>
            {isOpen ? 'Close Book' : 'Open Book'} <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
          </button>
        </div>

        <div ref={bookStageRef} className={`book-stage ${isOpen ? 'is-open' : ''}`}>
          <div className="book" aria-label="Anas Lakhal portfolio dossier">
            <div className="book-pages">
              <article className="book-page book-page--identity" aria-label="Identity plate, page 01">
                <div className="identity-plate__portrait"><img src={portrait} alt={profile.name} /></div>
                <div className="identity-plate__metadata">
                  <p>FULL STACK DEVELOPER</p>
                  <p>YOUCODE <span>·</span> UM6P</p>
                </div>
                <span className="book-folio">01</span>
              </article>

              <article className="book-page book-page--bio" aria-label="Editorial biography, page 02">
                <p className="bio-eyebrow">ABOUT ME</p>
                <h2>{profile.name}</h2>
                <div className="bio-divider-row">
                  <span className="bio-divider" />
                  <p ref={bioRef} className="bio-copy" aria-live="polite" aria-atomic="true">{bioSlides[activeSlide]}</p>
                </div>

                <div className="bio-controls">
                  <div className="bio-dots" role="group" aria-label="About Me chapters">
                    {bioSlides.map((_, index) => (
                      <button key={index} type="button" aria-label={`Show profile chapter ${index + 1}`} aria-pressed={index === activeSlide} className={index === activeSlide ? 'is-active' : ''} onClick={() => setActiveSlide(index)}><span /></button>
                    ))}
                  </div>
                  <div className="bio-arrows" role="group" aria-label="Profile chapter controls">
                    <button type="button" aria-label="Previous chapter" onClick={() => changeSlide(-1)}>&lt;</button>
                    <span aria-hidden="true" />
                    <button type="button" aria-label="Next chapter" onClick={() => changeSlide(1)}>&gt;</button>
                  </div>
                </div>

                <div className="bio-closing">
                  <p>Driven by discipline, curiosity, and full ownership from first commit to production.</p>
                  <a href={resume} download="Anas-Lakhal-CV.pdf">Download Resume <span aria-hidden="true">↗</span></a>
                </div>
                <span className="book-folio">02</span>
              </article>
            </div>

            <button type="button" className="book-cover" aria-label={isOpen ? 'Close book cover' : 'Open book cover'} aria-expanded={isOpen} onClick={toggleBook}>
              <span className="book-cover__front">
                <img src={bookCover} alt="Antique burgundy and gold Anas Lakhal book cover" />
              </span>
              <span className="book-cover__inside" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <style>{`
        .identity-dossier { --ink:#08090B; --paper:#141518; --cover:#0B0C0E; --gold:#C5A880; --copy:#B8B8B8; color:#F1F0ED; background:var(--ink); }
        .dossier-intro { display:flex; min-height:21rem; flex-direction:column; align-items:center; justify-content:center; padding:4rem 1.25rem 3rem; background:#08090B; text-align:center; }
        .dossier-intro__eyebrow { margin:0; color:rgba(197,168,128,.68); font:500 11px/1.5 'Inter',sans-serif; letter-spacing:.25em; text-transform:uppercase; }
        .dossier-intro h1 { margin:1rem 0 0; color:#C5A880; font:400 clamp(3.5rem,8vw,6.5rem)/.98 Georgia,'Times New Roman',serif; letter-spacing:-.045em; }
        .dossier-intro__subtitle { margin:1.15rem 0 0; color:#A8A8A8; font:400 clamp(.82rem,1.5vw,1rem)/1.6 'Inter',sans-serif; letter-spacing:.025em; }
        .dossier-intro__scroll { display:flex; align-items:center; gap:.65rem; margin:2.6rem 0 0; color:rgba(197,168,128,.55); font:500 .56rem/1.4 'JetBrains Mono',monospace; letter-spacing:.2em; }
        .dossier-intro__scroll span { color:#C5A880; font-size:.9rem; animation:dossier-scroll-cue 1.8s ease-in-out infinite; }
        @keyframes dossier-scroll-cue { 0%,100% { transform:translateY(0); opacity:.55; } 50% { transform:translateY(4px); opacity:1; } }
        .book-section { padding: clamp(2rem,5vw,4rem) 1rem clamp(4rem,8vw,7rem); background: radial-gradient(ellipse at 50% 48%,rgba(197,168,128,.055),transparent 58%),#08090B; }
        .book-section__topline { display:flex; width:min(100%,68rem); align-items:center; justify-content:space-between; gap:1rem; margin:0 auto 1.4rem; }
        .book-section__topline p { margin:0; color:rgba(197,168,128,.72); font:500 .62rem/1.4 'JetBrains Mono',monospace; letter-spacing:.2em; }
        .book-toggle { display:inline-flex; min-height:2.4rem; align-items:center; gap:.65rem; border:1px solid rgba(197,168,128,.28); background:rgba(197,168,128,.035); padding:.55rem .8rem; color:#CFC9BE; cursor:pointer; font:500 .6rem/1 'Inter',sans-serif; letter-spacing:.12em; text-transform:uppercase; transition:border-color .3s ease,color .3s ease,background .3s ease; }
        .book-toggle:hover,.book-toggle:focus-visible { border-color:#C5A880; background:rgba(197,168,128,.08); color:#C5A880; }
        .book-toggle:focus-visible,.book-cover:focus-visible,.bio-dots button:focus-visible,.bio-arrows button:focus-visible,.bio-closing a:focus-visible { outline:2px solid #C5A880; outline-offset:4px; }
        .book-toggle span { color:#C5A880; font-size:.9rem; }
        .book-stage { display:grid; min-height:clamp(600px,75vw,720px); place-items:center; perspective:1800px; }
        .book { position:relative; width:min(100%,60rem); height:clamp(600px,75vw,720px); transform-style:preserve-3d; }
        .book::after { position:absolute; top:.3rem; right:0; bottom:-.3rem; z-index:0; width:6px; background:repeating-linear-gradient(180deg,#8D8980 0 1px,#D4D0C6 1px 3px); box-shadow:2px 1px 4px rgba(0,0,0,.65); content:''; pointer-events:none; }
        .book-pages { position:absolute; inset:0 6px 0 0; z-index:1; display:grid; grid-template-columns:1fr 1fr; overflow:hidden; visibility:hidden; opacity:0; background:#141518; box-shadow:5px 3px 0 #222326,8px 5px 0 #0E0F11,0 28px 75px rgba(0,0,0,.55); transition:opacity .45s ease 1.3s,visibility 0s 2.05s; }
        .book-stage.is-open .book-pages { visibility:visible; opacity:1; }
        .book-pages::before { position:absolute; top:0; bottom:0; left:50%; z-index:2; width:2.2rem; background:linear-gradient(90deg,rgba(0,0,0,.34),rgba(0,0,0,.08) 38%,rgba(0,0,0,.38) 100%); content:''; transform:translateX(-50%); pointer-events:none; }
        .book-pages::after { position:absolute; inset:0; border:1px solid rgba(197,168,128,.15); content:''; pointer-events:none; }
        .book-page { position:relative; display:flex; min-width:0; flex-direction:column; background:linear-gradient(145deg,rgba(255,255,255,.018),transparent 45%),#141518; }
        .book-page--identity { align-items:center; justify-content:center; padding:2rem; }
        .identity-plate__portrait { width:min(185px,62%); aspect-ratio:3 / 4; overflow:hidden; border:1px solid rgba(197,168,128,.35); background:#08090B; box-shadow:0 12px 32px rgba(0,0,0,.35); }
        .identity-plate__portrait img { display:block; width:100%; height:100%; object-fit:cover; object-position:center; }
        .identity-plate__metadata { margin-top:1.15rem; text-align:center; color:#CFC9BE; font:500 .58rem/1.8 'JetBrains Mono',monospace; letter-spacing:.15em; }
        .identity-plate__metadata p { margin:0; }
        .identity-plate__metadata span { color:#C5A880; }
        .book-folio { position:absolute; right:1.6rem; bottom:1.25rem; color:rgba(197,168,128,.65); font:500 .58rem/1 'JetBrains Mono',monospace; letter-spacing:.12em; }
        .book-page--bio { padding:clamp(2rem,5vw,4rem) clamp(2rem,5.5vw,5rem); }
        .bio-eyebrow { margin:0 0 1rem; color:#CFC9BE; font:500 11px/1.4 'Inter',sans-serif; letter-spacing:.24em; text-transform:uppercase; }
        .book-page--bio h2 { margin:0; color:#C5A880; font:400 clamp(2.6rem,5vw,4.8rem)/1 Georgia,'Times New Roman',serif; letter-spacing:-.04em; }
        .bio-divider-row { display:grid; grid-template-columns:2rem minmax(0,36ch); align-items:start; gap:1.35rem; margin-top:clamp(2rem,5vh,3.5rem); }
        .bio-divider { width:100%; height:1px; margin-top:.72rem; background:rgba(197,168,128,.55); }
        .bio-copy { max-width:36ch; min-height:9.5rem; margin:0; color:#B8B8B8; font:400 .9rem/1.65 'Inter',sans-serif; }
        .bio-controls { display:flex; align-items:center; justify-content:space-between; gap:1rem; margin:1.25rem 0 0 3.35rem; }
        .bio-dots { display:flex; align-items:center; gap:.55rem; }
        .bio-dots button { display:grid; width:1.2rem; height:1.2rem; place-items:center; border:1px solid transparent; border-radius:50%; background:transparent; cursor:pointer; }
        .bio-dots button span { width:.28rem; height:.28rem; border-radius:50%; background:rgba(241,240,237,.45); transition:background .25s ease,transform .25s ease; }
        .bio-dots button.is-active { border-color:rgba(197,168,128,.7); }
        .bio-dots button.is-active span { background:#C5A880; transform:scale(.82); }
        .bio-arrows { display:flex; align-items:center; gap:.65rem; }
        .bio-arrows button { width:1.8rem; height:2rem; border:0; background:transparent; color:rgba(241,240,237,.8); cursor:pointer; font:400 1rem/1 'Inter',sans-serif; transition:color .25s ease; }
        .bio-arrows button:hover { color:#C5A880; }
        .bio-arrows span { width:1px; height:1.15rem; background:rgba(197,168,128,.42); }
        .bio-closing { margin:auto 0 0 3.35rem; padding-top:1.75rem; }
        .bio-closing p { max-width:38ch; margin:0; color:#CFC9BE; font:italic 400 .95rem/1.55 Georgia,'Times New Roman',serif; }
        .bio-closing a { display:inline-flex; min-height:2.55rem; align-items:center; gap:1rem; margin-top:1rem; border:1px solid rgba(197,168,128,.4); padding:.7rem .9rem; color:#D8D1C4; font:500 .62rem/1 'Inter',sans-serif; letter-spacing:.2em; text-decoration:none; text-transform:uppercase; transition:border-color .3s ease,color .3s ease,background .3s ease; }
        .bio-closing a:hover { border-color:#C5A880; background:rgba(197,168,128,.08); color:#C5A880; }
        .bio-closing a span { color:#C5A880; font-size:.8rem; }
        .book-cover { position:absolute; inset:0 auto 0 25%; z-index:5; display:block; width:50%; height:100%; padding:0; border:0; background:transparent; cursor:pointer; transform-origin:left center; transform-style:preserve-3d; transition:transform 2.05s cubic-bezier(.22,1,.36,1),visibility 0s; }
        .book-stage.is-open .book-cover { visibility:hidden; transform:rotateY(-180deg); transition:transform 2.05s cubic-bezier(.22,1,.36,1),visibility 0s 2.05s; }
        .book-cover__front,.book-cover__inside { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; backface-visibility:hidden; }
        .book-cover__front { overflow:hidden; border:1px solid rgba(197,168,128,.5); background:#0B0C0E; box-shadow:inset 0 0 0 1px rgba(197,168,128,.22),inset 10px 0 16px rgba(0,0,0,.5),0 20px 45px rgba(0,0,0,.4); }
        .book-cover__front img { display:block; width:100%; height:100%; object-fit:cover; object-position:center; }
        .book-cover__inside { transform:rotateY(180deg); background:transparent; }
        @media (max-width:760px) {
          .dossier-intro { min-height:19rem; padding-top:3rem; }
          .book-section { padding-inline:1rem; }
          .book-stage { min-height:0; perspective:none; }
          .book { display:flex; width:min(100%,38rem); height:auto; min-height:0; aspect-ratio:2 / 3; }
          .book::after { top:.3rem; right:0; bottom:-.3rem; display:block; }
          .book-pages { position:relative; inset:auto; display:none; width:calc(100% - 6px); flex-direction:column; overflow:visible; }
          .book-stage.is-open .book-pages { display:flex; visibility:visible; opacity:1; transition:opacity .3s ease,visibility 0s; }
          .book-stage.is-open .book { aspect-ratio:auto; }
          .book-pages::before { top:50%; right:1.1rem; bottom:auto; left:1.1rem; width:auto; height:1.25rem; background:linear-gradient(180deg,rgba(0,0,0,.24),rgba(0,0,0,.02) 40%,rgba(0,0,0,.24)); transform:translateY(-50%); }
          .book-page { min-height:26rem; }
          .book-page--identity { min-height:25rem; padding:2.5rem 1.5rem; }
          .identity-plate__portrait { width:min(185px,54vw); }
          .book-page--bio { min-height:34rem; padding:2.5rem clamp(1.4rem,7vw,2.5rem) 3.5rem; }
          .bio-copy { min-height:8rem; font-size:.86rem; }
          .bio-divider-row { grid-template-columns:1.4rem minmax(0,1fr); gap:1rem; }
          .bio-controls,.bio-closing { margin-left:2.4rem; }
          .book-cover { inset:0; width:100%; transform-origin:left top; }
          .book-stage.is-open .book-cover { visibility:hidden; transform:none; transition:none; }
        }
        @media (prefers-reduced-motion:reduce) {
          .book-cover,.book-stage.is-open .book-cover,.book-pages,.book-toggle,.bio-dots button span,.bio-arrows button,.bio-closing a,.dossier-intro__scroll span { transition:none; animation:none; }
        }
      `}</style>
    </div>
  )
}
