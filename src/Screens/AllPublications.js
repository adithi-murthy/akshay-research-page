import React, { useMemo, useState } from "react";
import { published, preprints } from "../Text/AllPublicationsData";
import "./AllPublications.css";

const SCHOLAR =
  "https://scholar.google.com/citations?user=k7on3FAAAAAJ&hl=en";

const plain = (html) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .toLowerCase();

const withNumbers = (items) =>
  items.map((e, i) => ({ ...e, n: i + 1, text: plain(e.html) }));

const groupByYear = (items) => {
  const groups = [];
  items.forEach((e) => {
    const last = groups[groups.length - 1];
    if (last && last.year === e.year) last.items.push(e);
    else groups.push({ year: e.year, items: [e] });
  });
  return groups;
};

const citationText = (html) => {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const link = doc.querySelector("a.pubLink");
  const url = link ? link.getAttribute("href") : "";
  doc.querySelectorAll("a.pubLink").forEach((a) => a.remove());
  const text = doc.body.textContent
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;])/g, "$1")
    .trim();
  return url ? text + ". " + url : text;
};

const CopyCitation = ({ html }) => {
  const [state, setState] = useState("idle");
  const copy = async () => {
    const text = citationText(html);
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(ta);
      if (!ok) {
        setState("error");
        setTimeout(() => setState("idle"), 2000);
        return;
      }
    }
    setState("copied");
    setTimeout(() => setState("idle"), 1800);
  };
  return (
    <button type="button" className="copyCite" onClick={copy}>
      {state === "copied"
        ? "Copied"
        : state === "error"
        ? "Copy failed"
        : "Copy citation"}
    </button>
  );
};

const PubSection = ({ title, entries, query }) => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = entries.filter((e) =>
    terms.every((t) => e.text.includes(t) || String(e.year).includes(t))
  );
  const groups = groupByYear(shown);
  return (
    <section>
      <h2 className="pubSectionTitle">
        {title} <span className="countBadge">{shown.length}</span>
      </h2>
      {groups.length === 0 && <p className="pubEmpty">No matches.</p>}
      {groups.map((g) => (
        <div className="yearGroup" key={g.year}>
          <h3 className="yearHeading">{g.year}</h3>
          <ol className="pubList">
            {g.items.map((e) => (
              <li key={e.n} value={e.n}>
                <span dangerouslySetInnerHTML={{ __html: e.html }} />
                <CopyCitation html={e.html} />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
};

const Publications = () => {
  const [query, setQuery] = useState("");
  const pub = useMemo(() => withNumbers(published), []);
  const pre = useMemo(() => withNumbers(preprints), []);

  return (
    <div className="pubPage">
      <div className="pubTop">
        <h1>Publications</h1>
        <p className="pubMeta">
          {published.length} peer-reviewed articles and {preprints.length}{" "}
          preprints
        </p>
      </div>
      <div className="pubToolbar">
        <input
          className="pubSearch"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, author, journal or year"
          aria-label="Search publications"
        />
        <a
          className="siteBtn outline"
          href={SCHOLAR}
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar
        </a>
      </div>
      <PubSection
        title="Published Peer-Reviewed Articles"
        entries={pub}
        query={query}
      />
      <PubSection title="Preprints" entries={pre} query={query} />
      <p className="pubNote">* denotes equal contribution</p>
    </div>
  );
};

export default Publications;
