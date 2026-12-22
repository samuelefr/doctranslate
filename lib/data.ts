export const TIPI_DOCUMENTO = [
  "Analisi",
  "Referto",
  "Prescrizione",
  "Altro",
] as const;

export type TipoDocumento = (typeof TIPI_DOCUMENTO)[number];

export type Documento = {
  id: string;
  nome: string;
  tipo: TipoDocumento;
  data: string;
};

export const documentiFittizi: Documento[] = [
  { id: "1", nome: "Esami del sangue", tipo: "Analisi", data: "12 giugno 2025" },
  { id: "2", nome: "Referto cardiologico", tipo: "Referto", data: "3 giugno 2025" },
  { id: "3", nome: "Prescrizione farmaci", tipo: "Prescrizione", data: "28 maggio 2025" },
  { id: "4", nome: "Radiografia torace", tipo: "Referto", data: "16 maggio 2025" },
];

export type Visita = {
  id: string;
  data: string;
  ora: string;
  luogo: string;
  tipo: string;
};

export const visiteFittizie: Visita[] = [
  {
    id: "1",
    data: "Lunedì 23 giugno 2025",
    ora: "10:30",
    luogo: "Ambulatorio Centro",
    tipo: "Visita di controllo",
  },
  {
    id: "2",
    data: "Mercoledì 2 luglio 2025",
    ora: "09:15",
    luogo: "Laboratorio Analisi",
    tipo: "Prelievo del sangue",
  },
];