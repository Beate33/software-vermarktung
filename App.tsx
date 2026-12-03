import React from "react";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-6 flex items-center justify-between">
          <span className="text-xl font-semibold tracking-tight">Hexe</span>
          <nav>
            <a
              href="#preise"
              className="text-sm font-medium text-stone-700 hover:text-stone-900 underline underline-offset-4"
            >
              Preise
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="start" className="mx-auto max-w-5xl px-6 py-16">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Hexe – deine Lösung, passend zugeschnitten
          </h1>
          <p className="mt-4 max-w-2xl text-stone-700 leading-relaxed">
            Vom fertig eingerichteten Komplettpaket bis zur individuell
            anbindbaren Technik-Variante: Es gibt für jede Anforderung ein
            passendes Preis-Modell.{" "}
            <a
              href="#preise"
              className="font-medium text-stone-900 underline underline-offset-4 hover:text-stone-600"
            >
              Alle Preis-Modelle ansehen
            </a>
            .
          </p>
        </section>

        <section id="preise" className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Preis-Modelle
          </h2>
          <p className="mt-3 max-w-2xl text-stone-700 leading-relaxed">
            Vier Varianten, von sofort startklar bis frei konfigurierbar.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Kauf-Version</h3>
              <p className="mt-3 text-stone-700 leading-relaxed">
                Ich konfiguriere Hexe vollständig für dich vor. Du kaufst das
                fertig eingerichtete Komplettpaket – alles ist bereits
                angebunden, geprüft und wird dir direkt übergeben. Du kannst
                sofort starten, ohne weitere Einrichtung.
              </p>
            </article>

            <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Technik-Affine Version</h3>
              <p className="mt-3 text-stone-700 leading-relaxed">
                Für technisch versierte Kunden, die eine eigene externe
                Datenbank anbinden und ein eigenes Repository anlegen
                möchten. Du erhältst die Basis von Hexe und bindest deine
                eigene Infrastruktur selbst an.
              </p>
            </article>

            <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Sonderlösung</h3>
              <p className="mt-3 text-stone-700 leading-relaxed">
                Eine individuelle Anpassung nach Absprache, wenn weder die
                Kauf-Version noch die Technik-Affine Version genau zu deinen
                Anforderungen passt.
              </p>
            </article>

            <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Rollen-Lösung</h3>
              <p className="mt-3 text-stone-700 leading-relaxed">
                Eine Lösung mit unterschiedlichen Rollen und Berechtigungen
                für mehrere Nutzerinnen und Nutzer, abgestimmt auf größere
                Teams.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
