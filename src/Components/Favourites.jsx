import React from 'react';

function ExternalLink({ url, children }) {
  if (!url) return children;
  return <a href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Favourites({ items }) {
  if (!items?.length) return null;

  return (
    <section id="favourites" className="museum-wall" aria-label="Favourites">
      <ul className="favourites">
        {items.map(({ icon, label, title, url, details, quote, player, bonus, currentlyReading }) => (
          <li key={label}>
            <p className="kind">
              {icon && <span className="icon" aria-hidden="true">{icon}</span>}
              {label}
            </p>
            <div>
              <h3><ExternalLink url={url}>{title}</ExternalLink></h3>
              <p>{details}</p>
              {quote && <p className="quote">&ldquo;{quote}&rdquo;</p>}
              {player && (
                <iframe
                  className="player"
                  title={`Spotify player: ${title}`}
                  src={player}
                  height="80"
                  loading="lazy"
                  allow="encrypted-media; clipboard-write"
                />
              )}
              {bonus && (
                <>
                  <p className="quote">&ldquo;{bonus.quote}&rdquo;</p>
                  <p><ExternalLink url={bonus.url}>{bonus.title}</ExternalLink></p>
                </>
              )}
              {currentlyReading?.length > 0 && (
                <div className="reading">
                  <p className="reading-label">Reading now</p>
                  <ul>
                    {currentlyReading.map((book) => (
                      <li key={book.title}>
                        {book.image && <img src={book.image} alt="" height="72" loading="lazy" />}
                        <p>
                          <ExternalLink url={book.url}>{book.title}</ExternalLink>
                          <br />
                          {book.author}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Favourites;
