import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button, TextField, Snackbar } from "@mui/material";
import { Resume } from "../components/Resume";
import SuccessDialog from "../components/SuccessDialog";
import { exportPdf } from "../utils/exportPdf";
export default function Preview({ data, template }) {
  const [success, setSuccess] = useState(false);
  const [name, N] = useState("My resume");
  const invalidName=!name.trim()||name.length>100||/[<>:"/\\|?*]/.test(name);
  const [message, M] = useState("");
  const [busy, B] = useState(false);
  async function download() {
    if(invalidName)return;
    B(true);
    try {
      await exportPdf(name);
      setSuccess(true);
    } catch (e) {
      M("Download failed. Please try again.");
    } finally {
      B(false);
    }
  }
  return (
    <main>
      <p className="eyebrow">READY FOR WHAT’S NEXT</p>
      <h1 className="small">Your next introduction.</h1>
      <div className="preview">
        <Resume data={data} template={template} />
        <aside>
          <h2>Looking good.</h2>
          <p>
            Review your details before downloading. Your PDF preserves your
            selected template and photo.
          </p>
          <TextField
            fullWidth
            label="File name"
            error={invalidName}
            helperText={invalidName?"Enter a file name up to 100 characters without / \\ : * ? < > or |":undefined}
            value={name}
            onChange={(e) => N(e.target.value)}
          />
          <Button
            fullWidth
            variant="contained"
            disabled={busy||invalidName}
            onClick={download}
          >
            {busy ? "Preparing PDF…" : "Download PDF ↓"}
          </Button>
          <Button component={Link} to="/edit">
            ← Back to details
          </Button>
        </aside>
      </div>
      <SuccessDialog open={success} onClose={() => setSuccess(false)} />
      <Snackbar
        open={!!message}
        autoHideDuration={6000}
        onClose={() => M("")}
        message={message}
      />
    </main>
  );
}
