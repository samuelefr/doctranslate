"use client";

import { useState } from "react";
import DocumentList from "../../components/DocumentList";
import { documentiFittizi, TIPI_DOCUMENTO, type TipoDocumento } from "../../lib/data";

export default function CronologiaClient() {
  const [ricerca, setRicerca] = useState("");
  const [tipo, setTipo] = useState<"Tutti" | TipoDocumento>("Tutti");

  const risultati = documentiFittizi.filter(
    (doc) =>
      doc.nome.toLowerCase().includes(ricerca.toLowerCase()) &&
      (tipo === "Tutti" || doc.tipo === tipo)
  );

  return (
    <>
      <div className="field">
        <label htmlFor="ricerca">Cerca un documento</label>
        <input
          id="ricerca"
          type="search"
          placeholder="Scrivi il nome del documento"
          value={ricerca}
          onChange={(e) => setRicerca(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="tipo">Tipo di documento</label>
        <select
          id="tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value as "Tutti" | TipoDocumento)}
        >
          <option value="Tutti">Tutti</option>
          {TIPI_DOCUMENTO.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {risultati.length > 0 ? (
        <DocumentList documenti={risultati} />
      ) : (
        <p className="empty">Nessun documento trovato.</p>
      )}
    </>
  );
}