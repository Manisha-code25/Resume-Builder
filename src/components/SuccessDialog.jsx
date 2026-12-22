import React from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
export default function SuccessDialog({ open, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="download-success-title"
    >
      <DialogTitle id="download-success-title">
        Your resume is ready!
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          Your PDF was generated and the download has started. Check your
          browser’s downloads to open it.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button autoFocus onClick={onClose}>
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}
