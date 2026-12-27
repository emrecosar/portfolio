import React from 'react';
import { Link } from 'react-scroll';

function Header({ data }) {
  if (!data) return null;

  const { name, pronunciation } = data;

  return (
    <header id="home">
      <div className="row banner">
        <div className="banner-text">
          <h1 className="responsive-headline animate-fade-in-down">{name}</h1>
          {pronunciation && (
            <p className="pronunciation animate-fade-in-up animate-delay-1">say &ldquo;{pronunciation}&rdquo;</p>
          )}
        </div>
      </div>

      <p className="scrolldown">
        <Link to="about" spy={true} smooth={true} duration={500} href="#about">
          <i className="icon-down-circle"></i>
        </Link>
      </p>
    </header>
  );
}

export default Header;
