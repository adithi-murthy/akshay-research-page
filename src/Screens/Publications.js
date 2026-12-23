import React from "react";
import { FeaturedPublications } from "../Text/Publications";
import "./Publications.css";
import SIMS from "../assets/publication_images/SIMS.png";
import encapsulation from "../assets/publication_images/encapsulation.png";
import RDF from "../assets/publication_images/rdf.png";
import qubitVariations from "../assets/publication_images/qubit_variations.png";
import hydrideAFM from "../assets/publication_images/hydride_afm.png";

const images = { encapsulation, RDF, SIMS, qubitVariations, hydrideAFM };

const SCHOLAR =
  "https://scholar.google.com/citations?user=k7on3FAAAAAJ&hl=en";

const PublicationsText = (
  <div>
    <h1 className="headers">Featured Publications</h1>

    {FeaturedPublications.map((pub) => (
      <article className="featuredPub" key={pub.id}>
        <div className="featuredPubMedia">
          <img src={images[pub.image]} alt={pub.title} />
        </div>
        <div className="featuredPubBody">
          <span className="venueTag">{pub.venue}</span>
          <h3>{pub.title}</h3>
          <p>{pub.description}</p>
          <a
            href={pub.link}
            className="textLink"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the paper &rarr;
          </a>
        </div>
      </article>
    ))}

    <div className="pubsActions">
      <a className="siteBtn" href="/publications">
        All Publications
      </a>
      <a
        className="siteBtn outline"
        href={SCHOLAR}
        target="_blank"
        rel="noopener noreferrer"
      >
        Google Scholar
      </a>
    </div>
  </div>
);

export default PublicationsText;
