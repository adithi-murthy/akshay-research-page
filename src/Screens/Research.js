import React from "react";
import Figure1 from "../assets/Figure1.jpeg";
import Figure2 from "../assets/Figure2.jpeg";
import Figure3 from "../assets/Figure3.png";
import {
  Research1,
  Research1Description,
  Research2,
  Research2Description,
  Research3,
  Research3Description,
  ResearchIntro,
} from "../Text/Research";
import "./Research.css";

const topics = [
  {
    title: Research1,
    description: Research1Description,
    image: Figure1,
    href: "/investigating-structural-dynamics",
  },
  {
    title: Research2,
    description: Research2Description,
    image: Figure2,
    href: "/identifying-chemical-impurities",
  },
  {
    title: Research3,
    description: Research3Description,
    image: Figure3,
    href: "/probing-quantum-phenomena",
  },
];

const Research = (
  <>
    <h1 className="headers">Research</h1>
    <p id="researchIntro">{ResearchIntro}</p>
    <div className="researchGrid">
      {topics.map((t) => (
        <article className="researchCard" key={t.href}>
          <div className="researchCardMedia">
            <img src={t.image} alt={t.title} />
          </div>
          <div className="researchCardBody">
            <h3>
              <a href={t.href} className="researchCardTitle stretched-link">
                {t.title}
              </a>
            </h3>
            <p>{t.description}</p>
            <span className="readMore">Read more &rarr;</span>
          </div>
        </article>
      ))}
    </div>
  </>
);

export default Research;
