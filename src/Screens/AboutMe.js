import { MDBIcon } from "mdb-react-ui-kit";
import { Name, JobTitle, AboutMeText, PressReleases } from "../Text/AboutMe";
import Pdf from "../assets/Murthy_CV.pdf";

const SCHOLAR =
  "https://scholar.google.com/citations?user=k7on3FAAAAAJ&hl=en";

const AboutMe = (
  <div>
    <h1 className="aboutName">{Name}</h1>
    <h2 className="aboutTitle">{JobTitle}</h2>
    <p className="aboutBio">{AboutMeText}</p>

    <div className="aboutActions">
      <a className="siteBtn" href={Pdf}>
        <MDBIcon fas icon="download" /> Download CV
      </a>
      <a
        className="siteBtn outline"
        href={SCHOLAR}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MDBIcon fas icon="graduation-cap" /> Google Scholar
      </a>
      <a
        className="socialIcon"
        href="https://www.linkedin.com/in/akshaymurthy1/"
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MDBIcon fab icon="linkedin-in" />
      </a>
      <a
        className="socialIcon"
        href="mailto:amurthy@fnal.gov"
        aria-label="Email"
      >
        <MDBIcon far icon="envelope" />
      </a>
      <a
        className="socialIcon"
        href="https://twitter.com/Akshay_A_Murthy"
        aria-label="Twitter"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MDBIcon fab icon="twitter" />
      </a>
    </div>

    <h3 className="pressHeading">In the news</h3>
    <ul className="pressList latestPressBullets">
      {PressReleases.map((item) => (
        <li key={item.link}>
          <span className="pressDate">{item.date}</span>
          <a href={item.link}>{item.title}</a>
        </li>
      ))}
    </ul>
  </div>
);

export default AboutMe;
