import React, { useState } from "react";
import { supabase } from "./src/lib/supabaseClient";

type FormStatus = "idle" | "loading" | "success" | "error";

const App: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const { error } = await supabase.functions.invoke(
        "send-contact-email",
        {
          body: { name, email, message },
        }
      );

      if (error) {
        setStatus("error");
        setErrorMessage(
          "Deine Nachricht konnte nicht verschickt werden. Bitte versuche es später erneut oder schreibe direkt an hexe@beatehauk.de."
        );
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Deine Nachricht konnte nicht verschickt werden. Bitte versuche es später erneut oder schreibe direkt an hexe@beatehauk.de."
      );
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-6 flex items-center justify-between">
          <span className="text-xl font-semibold tracking-tight">Hexe</span>
          <nav className="flex items-center gap-6">
            <a
              href="#preise"
              className="text-sm font-medium text-stone-700 hover:text-stone-900 underline underline-offset-4"
            >
              Preise
            </a>
            <a
              href="#kontakt"
              className="text-sm font-medium text-stone-700 hover:text-stone-900 underline underline-offset-4"
            >
              Kontakt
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

        <section id="kontakt" className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Kontakt
          </h2>
          <p className="mt-3 max-w-2xl text-stone-700 leading-relaxed">
            Schreib mir, welche Variante von Hexe für dich passt oder welche
            Fragen du hast. Ich melde mich zurück.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-xl space-y-5"
            noValidate
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-stone-700"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 shadow-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-stone-700"
              >
                E-Mail-Adresse
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 shadow-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-stone-700"
              >
                Nachricht
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 shadow-sm focus:border-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-500"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Wird gesendet …" : "Nachricht senden"}
            </button>

            {status === "success" && (
              <p
                role="status"
                className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800"
              >
                Danke für deine Nachricht! Ich melde mich so schnell wie
                möglich bei dir.
              </p>
            )}

            {status === "error" && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {errorMessage}
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-stone-600">
          <p>
            Hexe ·{" "}
            <a
              href="mailto:hexe@beatehauk.de"
              className="underline underline-offset-4 hover:text-stone-900"
            >
              hexe@beatehauk.de
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
