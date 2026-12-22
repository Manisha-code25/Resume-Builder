import React from "react";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
export default function About() {
  return (
    <main>
      <p className="eyebrow">OUR PURPOSE</p>
      <h1>
        Your experience,
        <br />
        clearly told.
      </h1>
      <p>
        Folio is a resume builder created as a React capstone project. Choose a
        template, add your experience, and export a PDF. Your draft stays in
        this browser. No account is required.
      </p>
      <Button component={Link} to="/">
        Explore templates
      </Button>
    </main>
  );
}
