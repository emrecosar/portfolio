import React, { useEffect, useState } from 'react';

const DAY_MS = 24 * 60 * 60 * 1000;

// Days since the epoch in the visitor's own timezone, so it changes at their midnight.
function localDayNumber(now = new Date()) {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS);
}

function DailyArt({ items }) {
  // Chosen after mount: the page is prerendered, so build-time HTML can't know today's date.
  const [day, setDay] = useState(null);
  useEffect(() => setDay(localDayNumber()), []);

  if (day === null || !items?.length) return null;

  const { title, artist, details, image, url } = items[day % items.length];

  return (
    <section id="daily-art" className="museum-wall">
      <h2>Today&rsquo;s artwork</h2>
      <article className="artwork has-image">
        <a className="artwork-link" href={url} target="_blank" rel="noopener noreferrer">
          <img src={image} alt={`${title} by ${artist}`} loading="lazy" />
          <h3>{title}</h3>
        </a>
        <div className="label">
          <p className="artist">{artist}</p>
          <p>{details}</p>
          <p className="more">
            <a href={url} target="_blank" rel="noopener noreferrer">Read its story on Wikipedia</a>
          </p>
          <p className="via">
            A new one every day, inspired by{' '}
            <a href="https://dailymuseumart.com/" target="_blank" rel="noopener noreferrer">Daily Museum Art</a>
          </p>
        </div>
      </article>
    </section>
  );
}

export default DailyArt;
