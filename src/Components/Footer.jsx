import React from 'react';
import { Link } from 'react-scroll';

function Footer({ data }) {
  if (!data) return null;

  const { name, social } = data;

  const networks = social.map(network => (
    <li key={network.name}>
      <a href={network.url} target="_blank" rel="noopener noreferrer" aria-label={network.name}>
        <i className={network.className}></i>
      </a>
    </li>
  ));

  return (
    <footer>
      <div className="row">
        <div className="twelve columns">
          <ul className="social-links">
            {networks}
          </ul>
          <ul className="copyright">
            <li>&copy; Copyright {new Date().getFullYear()} {name}</li>
            <li>Made by <span role="img" aria-label="music">&#x1F3A7;</span> &amp; <span role="img" aria-label="sunflower">&#x1F33B;</span></li>
          </ul>
          <ul className="copyright">
            <li>Design by <a title="Styleshout" href="http://www.styleshout.com/">Styleshout</a></li>
          </ul>
        </div>
        <div id="go-top">
          <Link to="home" spy={true} smooth={true} duration={500}>
            <i className="icon-up-open"></i>
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
