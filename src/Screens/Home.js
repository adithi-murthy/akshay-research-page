import React, { useEffect } from "react";
import picture from "../assets/person_lab.jpg";
import NWLogo from "../assets/Northwestern-logo.jpeg";
import UIUCLogo from "../assets/Illinois-logo.jpg";
import AboutMe from "./AboutMe";
import { educationItems } from "../Text/Education";
import Research from "./Research";
import PublicationsText from "./Publications";
import "./Home.css";
import AOS from "aos";
import "aos/dist/aos.css";

const logos = { nw: NWLogo, uiuc: UIUCLogo };

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
    });
  }, []);

  return (
    <div style={{ overflowX: "hidden" }}>
      <section id="about-me" className="section">
        <div className="wrap aboutGrid">
          <img src={picture} alt="Akshay Murthy" id="aboutMeImg" />
          <div id="aboutMeText">{AboutMe}</div>
        </div>
      </section>

      <section id="education" className="section alt">
        <div className="wrap" data-aos="fade-up">
          <h1 className="headers">Education</h1>
          <div className="eduGrid">
            {educationItems.map((e) => (
              <article className="eduCard" key={e.school}>
                <div className="eduHead">
                  <div className="eduLogo">
                    <img src={logos[e.logo]} alt={`${e.school} logo`} />
                  </div>
                  <div>
                    <h3 className="eduSchool">{e.school}</h3>
                    <div className="eduDegree">{e.degree}</div>
                    <div className="eduYears">{e.years}</div>
                  </div>
                </div>
                {e.details.length > 0 && (
                  <div className="eduDetails">
                    {e.details.map((d) => (
                      <p key={d}>{d}</p>
                    ))}
                  </div>
                )}
                {e.bullets.length > 0 && (
                  <ul className="educationBullets">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="section">
        <div className="wrap" data-aos="fade-up">
          {Research}
        </div>
      </section>

      <section id="publications" className="section alt">
        <div className="wrap" data-aos="fade-up">
          {PublicationsText}
        </div>
      </section>
    </div>
  );
};

export default Home;
