import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material";
import { App } from "./App";
import "./style.css";
if (document.getElementById("root"))
  createRoot(document.getElementById("root")).render(
    <ThemeProvider
      theme={createTheme({
        palette: { primary: { main: "#254e40" } },
        typography: { fontFamily: "Arial, sans-serif" },
        shape: { borderRadius: 8 },
      })}
    >
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>,
  );
