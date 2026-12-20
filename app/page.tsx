"use client";

import { useRef, useState } from "react";

const languages = ["Italiano", "Inglese", "Francese", "Spagnolo", "Tedesco"];

export default function Home() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("Italiano");
  const [targetLanguage, setTargetLanguage] = useState("Inglese");
  const [isDragging, setIsDragging] = useState(false);

  const selectFile = (file?: File) => {
    if (file) setFileName(file.name);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8fb] text-[#172033]">
      <nav className="mx-auto flex h-20 max-w-[1180px] items-center justify-between px-6">
        <a href="#" className="flex items-center gap-3" aria-label="DocTranslate home">
          <span className="grid size-10 place-items-center rounded-xl bg-[#5d5fef] text-white shadow-[0_8px_24px_rgba(93,95,239,.25)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 3.5h7l3 3V13H7V3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M14 3.5v3h3M9.5 16.5H17v4H7v-4M10 9.5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[19px] font-bold tracking-tight">DocTranslate</span>
        </a>
        <button className="grid size-10 place-items-center rounded-full text-[#697083] transition hover:bg-white" aria-label="Apri menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      <section className="mx-auto max-w-[1180px] px-6 pb-16 pt-10 md:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_.98fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5e7ef] bg-white px-3 py-1.5 text-xs font-semibold text-[#62697a] shadow-sm">
              <span className="size-2 rounded-full bg-[#64c6a3]" />
              Traduzione rapida e sicura
            </div>
            <h1 className="max-w-[620px] text-5xl font-bold leading-[1.06] tracking-[-0.045em] text-[#182038] md:text-[68px]">
              Traduci i tuoi documenti,
              <span className="block text-[#5d5fef]">senza perdere il formato.</span>
            </h1>
            <p className="mt-7 max-w-[540px] text-lg leading-8 text-[#74798a]">
              Carica PDF, Word o immagini e ottieni una traduzione precisa mantenendo intatta la struttura originale.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,_rgba(93,95,239,.09),_transparent_68%)]" />
            <div className="rounded-[28px] border border-white/90 bg-white p-5 shadow-[0_24px_70px_rgba(37,45,83,.12)] md:p-7">
              <div
                className={`flex min-h-[235px] cursor-pointer flex-col items-center justify-center rounded-[20px] border-2 border-dashed px-5 text-center transition ${
                  isDragging ? "border-[#5d5fef] bg-[#f5f5ff]" : "border-[#dde1eb] bg-[#fafbfe] hover:border-[#a7a8ee] hover:bg-[#f8f8ff]"
                }`}
                onClick={() => inputRef.current?.click()}
                onDragOver={(event) => event.preventDefault()}
                onDragEnter={() => setIsDragging(true)}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setIsDragging(false);
                  selectFile(event.dataTransfer.files[0]);
                }}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(event) => selectFile(event.target.files?.[0])}
                />
                {fileName ? (
                  <>
                    <span className="grid size-14 place-items-center rounded-2xl bg-[#eaeaff] text-[#5d5fef]">
                      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M7 3.5h7l3 3V13H7V3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                        <path d="M14 3.5v3h3M9.5 16.5H17v4H7v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <p className="mt-4 max-w-full truncate text-sm font-bold text-[#30364a]">{fileName}</p>
                    <p className="mt-1 text-xs text-[#969baa]">Clicca per scegliere un altro file</p>
                  </>
                ) : (
                  <>
                    <span className="grid size-14 place-items-center rounded-2xl bg-[#ececff] text-[#5d5fef]">
                      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 16V5M8 9l4-4 4 4M5 14v4h14v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <p className="mt-4 text-sm font-bold text-[#30364a]">Trascina il documento qui</p>
                    <p className="mt-1 text-xs text-[#969baa]">oppure <span className="font-semibold text-[#5d5fef]">sfoglia i file</span></p>
                    <p className="mt-4 text-[11px] text-[#afb3bf]">PDF, DOCX, TXT o immagini fino a 20 MB</p>
                  </>
                )}
              </div>

              <div className="mt-5 grid grid-cols-[1fr_44px_1fr] items-end gap-2">
                <label className="text-xs font-semibold text-[#74798a]">
                  Da
                  <select
                    value={sourceLanguage}
                    onChange={(event) => setSourceLanguage(event.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-[#e4e6ed] bg-white px-3 text-sm font-semibold text-[#30364a] outline-none focus:border-[#7778ed]"
                  >
                    {languages.map((language) => <option key={language}>{language}</option>)}
                  </select>
                </label>
                <button
                  className="mb-1 grid size-11 place-items-center rounded-full border border-[#e5e7ef] bg-white text-[#7d8191] transition hover:text-[#5d5fef]"
                  aria-label="Inverti lingue"
                  onClick={() => {
                    setSourceLanguage(targetLanguage);
                    setTargetLanguage(sourceLanguage);
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 7h12l-3-3M17 17H5l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <label className="text-xs font-semibold text-[#74798a]">
                  A
                  <select
                    value={targetLanguage}
                    onChange={(event) => setTargetLanguage(event.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-[#e4e6ed] bg-white px-3 text-sm font-semibold text-[#30364a] outline-none focus:border-[#7778ed]"
                  >
                    {languages.map((language) => <option key={language}>{language}</option>)}
                  </select>
                </label>
              </div>

              <button
                disabled={!fileName}
                className="mt-4 h-14 w-full rounded-xl bg-[#5d5fef] text-sm font-bold text-white shadow-[0_12px_24px_rgba(93,95,239,.20)] transition enabled:hover:bg-[#5052da] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Traduci documento
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
