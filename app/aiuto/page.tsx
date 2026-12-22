const domande = [
  {
    domanda: "Come posso caricare un documento?",
    risposta:
      "Tocca Aggiungi nella barra in basso per scattare una foto o scegliere un'immagine o un PDF dal dispositivo.",
  },
  {
    domanda: "Dove trovo i documenti caricati?",
    risposta:
      "I documenti sono disponibili nella sezione Cronologia, dove puoi cercarli e filtrarli per tipo.",
  },
  {
    domanda: "Come posso organizzare i miei appuntamenti?",
    risposta:
      "Apri Calendario dalla barra di navigazione per consultare i prossimi appuntamenti.",
  },
];

export default function AiutoPage() {
  return (
    <>
      <h1 className="page-title">Aiuto</h1>
      <p className="page-sub">Risposte alle domande più frequenti</p>
      <section aria-label="Domande frequenti">
        {domande.map(({ domanda, risposta }) => (
          <details className="faq-item" key={domanda}>
            <summary>{domanda}</summary>
            <p>{risposta}</p>
          </details>
        ))}
      </section>
    </>
  );
}