import React from 'react';

function StayedWithMe({ items }) {
  if (!items?.length) return null;

  return (
    <section id="stayed-with-me" className="museum-wall">
      <h2>Things that stayed with me</h2>
      {items.map(({ title, artist, details, note, link, background }) => (
        <article key={title} className="artwork">
          {background && <img className="backdrop" src={background} alt="" loading="lazy" />}
          <h3>{title}</h3>
          <div className="label">
            <p className="artist">{artist}</p>
            <p>{details}</p>
            {note && <p className="note">{note}</p>}
            {link && (
              <p className="more">
                <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
              </p>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

export default StayedWithMe;
