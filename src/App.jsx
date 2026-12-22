import React, { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Editor from "./pages/Editor";
import Preview from "./pages/Preview";
import About from "./pages/About";
import { demoDraft } from "./data/templates";
import { load } from "./utils/storage";
// Shared draft state stays above the route pages.
export function App() {
  const [d, setD] = useState(load);
  const [template, setTemplate] = useState(
    Math.max(0,Math.min(3,Number(localStorage.getItem("resume-template"))||0)),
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
              loadDemo={()=>{if(Object.keys(d).length&&!window.confirm('Replace your saved draft with a fictional sample resume?'))return false;save({...demoDraft});setTemplate(2);localStorage.setItem('resume-template','2');sessionStorage.removeItem('editor-step');return true;}}
              choose={(i) => {
                sessionStorage.removeItem("editor-step");
                setTemplate(i);
                localStorage.setItem("resume-template", i);
              }}
            />
          }
        />
        <Route path="/edit" element={<Editor data={d} save={save} />} />
        <Route
          path="/preview"
          element={d.firstName?.trim()&&d.email?.trim()&&d.skills?.trim()?<Preview data={d} template={template} />:<Navigate to="/edit" replace/>}
        />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
      <footer>
        Made for your next chapter. <span>React capstone · Resume Builder</span>
      </footer>
    </>
  );
}
