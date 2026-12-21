import React, { useEffect, useRef } from 'react';

function About({ data }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [data]);

  if (!data) return null;

  const { bio, joy, social } = data;

  const networks = social.map(network => (
    <li key={network.name}>
      <a href={network.url} target="_blank" rel="noopener noreferrer" aria-label={network.name}>
        <i className={network.className}></i>
      </a>
    </li>
  ));

  return (
    <section id="about" ref={sectionRef} className="fade-in-section">
      <div className="row">
        <div className="twelve columns main-col">
          <h2>About Me</h2>
          <p>{bio}</p>
          <p>{joy}</p>
          <ul className="social">
            {networks}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
