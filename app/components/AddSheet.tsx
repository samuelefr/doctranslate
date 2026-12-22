"use client";

import Link from "next/link";
import FilePickButton from "./FilePickButton";
import { IconCamera, IconUpload } from "./Icons";

type AddSheetProps = {
  open: boolean;
  onClose: () => void;
};

export default function AddSheet({ open, onClose }: AddSheetProps) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        className="sheet-backdrop"
        aria-label="Chiudi menu di caricamento"
        onClick={onClose}
      />
      <section
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-sheet-title"
      >
        <div className="sheet-head">
          <h2 id="add-sheet-title">Aggiungi un documento</h2>
          <button type="button" className="icon-btn" onClick={onClose}>
            Chiudi
          </button>
        </div>
        <div className="sheet-list">
          <FilePickButton
            accept="image/*"
            capture="environment"
            className="sheet-item"
            onFileSelected={onClose}
          >
            <span className="sheet-icon"><IconCamera /></span>
            <span className="sheet-text">
              <strong>Scatta una foto</strong>
              <span>Usa la fotocamera del dispositivo</span>
            </span>
          </FilePickButton>
          <FilePickButton
            accept="image/*,application/pdf"
            className="sheet-item"
            onFileSelected={onClose}
          >
            <span className="sheet-icon"><IconUpload /></span>
            <span className="sheet-text">
              <strong>Scegli un file</strong>
              <span>Carica un&apos;immagine o un PDF</span>
            </span>
          </FilePickButton>
          <Link className="sheet-item" href="/cronologia" onClick={onClose}>
            Consulta la cronologia
          </Link>
        </div>
      </section>
    </>
  );
}