import React from "react";
import { Research1, Research2, Research3 } from "../Text/Research";

const topics = [
  { title: Research1, href: "/investigating-structural-dynamics" },
  { title: Research2, href: "/identifying-chemical-impurities" },
  { title: Research3, href: "/probing-quantum-phenomena" },
];

// current is the 0-based index of the topic page being shown
const TopicNav = ({ current }) => {
  const prev = topics[current - 1];
  const next = topics[current + 1];
  return (
    <nav className="topicNav" aria-label="Research topics">
      <div className="topicNavSide">
        {prev && (
          <a className="topicNavCard" href={prev.href}>
            <span className="topicNavLabel">&larr; Previous topic</span>
            <span className="topicNavTitle">{prev.title}</span>
          </a>
        )}
      </div>
      <a className="topicNavAll" href="/#research">
        All research topics
      </a>
      <div className="topicNavSide right">
        {next && (
          <a className="topicNavCard" href={next.href}>
            <span className="topicNavLabel">Next topic &rarr;</span>
            <span className="topicNavTitle">{next.title}</span>
          </a>
        )}
      </div>
    </nav>
  );
};

export default TopicNav;
