import React from "react";
import { Link } from "react-router-dom";
import { templates, sample } from "../data/templates";
import { Resume } from "../components/Resume";
export default function Home({ choose, loadDemo }) {
  return (
    <main>
      <p className="eyebrow">A NEW CHAPTER STARTS HERE</p>
      <h1>
        Good work deserves
        <br />a great introduction<span>.</span>
      </h1>
      <p className="intro">
        Build a resume that feels like you. Four considered templates,
        <br />a simple editor, and a PDF ready for your next opportunity.
      </p>
      <p><Link className="demoButton" to="/edit" onClick={e=>{if(!loadDemo())e.preventDefault();}}>Try a sample resume →</Link></p>
      <p className="eyebrow">FICTIONAL SAMPLE · REPLACES YOUR DRAFT AFTER CONFIRMATION</p>
      <div className="sectionTitle">
        <h2>Find your starting point</h2>
        <span>01 — 04 / THE COLLECTION</span>
      </div>
      <div className="templates">
        {templates.map((t, i) => (
          <article key={t}>
            <Link
              onClick={() => choose(i)}
              to="/edit"
              aria-label={"Use " + t + " template"}
            >
              <Resume data={sample} template={i} />
              <div className="use">Use this template ↗</div>
            </Link>
            <h3>
              {t}
              <span>0{i + 1}</span>
            </h3>
          </article>
        ))}
      </div>
    </main>
  );
}
