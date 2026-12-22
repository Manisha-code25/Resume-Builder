import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Editor from "./pages/Editor";
import Preview from "./pages/Preview";
import About from "./pages/About";
import { load } from "./utils/storage";
// Shared draft state stays above the route pages.
export function App() {
  const [d, setD] = useState(load);
  const [template, setTemplate] = useState(
    Number(localStorage.getItem("resume-template")) || 0,
  );
  function save(v) {
    setD(v);
    localStorage.setItem("resume-draft", JSON.stringify(v));
  }
  return (
    <>
      <header>
        <Link className="brand" to="/">
          folio<span> / resume studio</span>
        </Link>
        <nav>
          <Link to="/">Templates</Link>
          <Link to="/edit">My draft</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              choose={(i) => {
                setTemplate(i);
                localStorage.setItem("resume-template", i);
              }}
            />
          }
        />
        <Route path="/edit" element={<Editor data={d} save={save} />} />
        <Route
          path="/preview"
          element={<Preview data={d} template={template} />}
        />
        <Route path="/about" element={<About />} />
      </Routes>
      <footer>
        Made for your next chapter. <span>React capstone · Resume Builder</span>
      </footer>
    </>
  );
}
