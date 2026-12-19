import React, { useEffect, useId, useRef, useState } from 'react';
import './more.css';

const directions = [
  { label: 'Understand', title: 'Go beneath the surface.', text: 'A possible next step: understand how things work, ask better questions, and turn curiosity into a stronger foundation.', note: 'Curiosity → understanding', number: '01' },
  { label: 'Create', title: 'Give an idea a shape.', text: 'An ambition for the future: make useful, thoughtful digital experiences. Start small, try an idea, and leave room to improve it.', note: 'An idea → something real', number: '02' },
  { label: 'Grow together', title: 'Build a future together.', text: 'A shared horizon for Davit and Suren: keep learning, exchange perspectives, and explore what they could create together.', note: 'Two perspectives → new possibilities', number: '03' },
];

export default function MorePage() {
  const rootRef = useRef(null);
  const storyRef = useRef(null);
  const tabRefs = useRef([]);
  const id = useId();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const openStory = () => {
    storyRef.current?.focus({ preventScroll: true });
    storyRef.current?.scrollIntoView({ behavior: paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.dataset.seen = 'true';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    root.querySelectorAll('[data-more-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const moveTab = (event, index) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % directions.length;
    if (event.key === 'ArrowLeft') next = (index + directions.length - 1) % directions.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = directions.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <article className="more-page" lang="en" ref={rootRef} data-motion={paused ? 'paused' : 'running'} aria-labelledby={`${id}-title`}>
      <button className="more-skip" type="button" onClick={openStory}>Skip to the story</button>
      <header className="more-header">
        <a className="more-wordmark" href="#/" aria-label="WaTY — back to home">WaTY<span className="more-brand-dot" aria-hidden="true">●</span></a>
        <span className="more-header-caption">FUTURE / ME <span className="more-muted">— CHAPTER 02</span></span>
        <a className="more-home" href="#/"><span aria-hidden="true">↖</span> Back to start</a>
      </header>

      <section className="more-hero" aria-labelledby={`${id}-title`}>
        <div className="more-hero-top"><span className="more-eyebrow"><span className="more-status-dot" /> A closer look</span><span className="more-index">[ 02 / MORE ]</span></div>
        <div className="more-hero-grid">
          <div className="more-hero-copy">
            <h1 className="more-title" id={`${id}-title`}>MORE THAN<br />A <span className="more-outline">NAME</span><span className="more-red">.</span></h1>
            <p className="more-intro">Davit Ayvazyan. <span className="more-muted">You can call him WaTY.</span><br />An introduction to the person, the process,<br className="more-desktop-break" /> and the possibilities ahead.</p>
            <button className="more-story-link" type="button" onClick={openStory}><span className="more-arrow-box" aria-hidden="true">↓</span> Discover the next chapter</button>
          </div>
          <div className="more-art" aria-hidden="true">
            <div className="more-art-grid" />
            <span className="more-art-coordinate more-art-coordinate-top">W / 02 — OPEN FORM</span>
            <div className="more-orbit"><div className="more-orbit-ring more-orbit-one" /><div className="more-orbit-ring more-orbit-two" /><div className="more-orbit-ring more-orbit-three" /><div className="more-orbit-core">W</div></div>
            <span className="more-art-cross more-art-cross-one">+</span><span className="more-art-cross more-art-cross-two">+</span>
            <div className="more-art-caption"><span className="more-red">FIG. 01</span><span>A future taking shape.<br />Always open to possibility.</span></div>
          </div>
        </div>
        <div className="more-hero-bottom"><span>IDENTITY / LEARNING / HORIZON</span><button className="more-motion" type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}><span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span> {paused ? 'Resume motion' : 'Pause motion'}</button></div>
      </section>

      <div className="more-ticker" aria-hidden="true"><div className="more-ticker-track">{[0, 1].map((item) => <span className="more-ticker-group" key={item}>STILL LEARNING <span>↗</span> STILL BECOMING <span>↗</span> FUTURE / ME <span>↗</span> </span>)}</div></div>

      <section className="more-story more-section" ref={storyRef} tabIndex={-1} aria-labelledby={`${id}-story`}>
        <div className="more-section-label"><span className="more-red">01 /</span> BEHIND THE NAME</div>
        <div className="more-story-content" data-more-reveal>
          <h2 className="more-heading" id={`${id}-story`}>A name is a beginning.<br /><span className="more-muted">The rest is taking shape.</span></h2>
          <div className="more-story-columns"><p className="more-body">This is Davit Ayvazyan’s corner of the internet. A place for an introduction, an evolving learning journey, and a look toward what could come next.</p><p className="more-body more-muted">FUTURE / ME is imagined and built together with Suren Ayvazyan — RZY. Two names connected by a shared idea: leave space for the future.</p></div>
          <div className="more-nameplate"><span className="more-nameplate-monogram" aria-hidden="true">DA</span><div><span className="more-nameplate-name">Davit Ayvazyan</span><span className="more-small">ALSO KNOWN AS / WaTY</span></div><span className="more-nameplate-mark" aria-hidden="true">↗</span></div>
        </div>
      </section>

      <section className="more-learning more-section" aria-labelledby={`${id}-learning`}>
        <div className="more-section-label"><span className="more-red">02 /</span> THE LEARNING PATH</div>
        <div className="more-learning-content"><div className="more-learning-heading" data-more-reveal><h2 className="more-heading" id={`${id}-learning`}>Progress is<br />a work in progress<span className="more-red">.</span></h2><p className="more-body more-muted">No finished story here. Just room to learn.<br />A possible rhythm for the road ahead:</p></div>
          <ol className="more-steps">
            {[
              ['Ask.', 'Begin with curiosity.', 'What makes an experience feel right? What could be simpler? Let questions set the direction.'],
              ['Explore.', 'Make room for experiments.', 'Try a small idea. Look closely at the result. Treat each attempt as a chance to understand more.'],
              ['Refine.', 'Keep the next step open.', 'Return to an idea with a fresh perspective. Let what is learned guide what comes next.'],
            ].map(([title, subtitle, text], index) => <li className="more-step" key={title} data-more-reveal><span className="more-step-number">0{index + 1}</span><div><h3 className="more-step-title">{title}</h3><p className="more-step-subtitle">{subtitle}</p><p className="more-body more-muted">{text}</p></div><span className="more-step-arrow" aria-hidden="true">↗</span></li>)}
          </ol>
        </div>
      </section>

      <section className="more-future more-section" aria-labelledby={`${id}-future`}>
        <div className="more-section-label"><span className="more-red">03 /</span> THE OPEN HORIZON</div>
        <div className="more-future-content" data-more-reveal><div className="more-future-heading"><h2 className="more-heading" id={`${id}-future`}>Not there yet.<br /><span className="more-muted">Looking ahead.</span></h2><p className="more-body more-muted">Possible directions, not a list of achievements.<br />Explore the ambitions behind the next chapter.</p></div>
          <div className="more-tabs" role="tablist" aria-label="Future directions">{directions.map((direction, index) => <button className="more-tab" type="button" key={direction.label} role="tab" id={`${id}-tab-${index}`} aria-selected={active === index} aria-controls={`${id}-panel-${index}`} tabIndex={active === index ? 0 : -1} ref={(element) => { tabRefs.current[index] = element; }} onKeyDown={(event) => moveTab(event, index)} onClick={() => setActive(index)}><span className="more-tab-number">0{index + 1}</span>{direction.label}<span className="more-tab-arrow" aria-hidden="true">↗</span></button>)}</div>
          {directions.map((direction, index) => <div className="more-direction" role="tabpanel" key={direction.label} id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} tabIndex={0}><div className="more-direction-copy"><span className="more-eyebrow more-red">AN ASPIRATION / {direction.number}</span><h3 className="more-direction-title">{direction.title}</h3><p className="more-body more-muted">{direction.text}</p><span className="more-direction-note">{direction.note}</span></div><span className="more-direction-symbol" aria-hidden="true">{index === 0 ? '?' : index === 1 ? '+' : '↗'}</span></div>)}
        </div>
      </section>

      <footer className="more-footer"><div className="more-footer-top"><span className="more-eyebrow">THE STORY CONTINUES</span><a className="more-footer-link" href="#/">Back to the beginning <span aria-hidden="true">↗</span></a></div><div className="more-footer-bottom"><span>FUTURE / ME</span><span>Davit / WaTY <span className="more-red">×</span> Suren / RZY</span><span>AN OPEN END, BY DESIGN.</span></div></footer>
    </article>
  );
}
