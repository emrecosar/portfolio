import React from 'react';
import { Link } from 'react-scroll';

function Header({ data }) {
  if (!data) return null;

  const { name, pronunciation, occupation, description } = data;

  return (
    <header id="home">
      <div className="row banner">
        <div className="banner-text">
          <h1 className="responsive-headline animate-fade-in-down">{name}</h1>
          {pronunciation && (
            <p className="pronunciation animate-fade-in-up animate-delay-1">say &ldquo;{pronunciation}&rdquo;</p>
          )}
          <h2 className="animate-fade-in-up animate-delay-1">
            <span>{occupation}</span>
            <br />
            <span>{description}</span>
          </h2>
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
