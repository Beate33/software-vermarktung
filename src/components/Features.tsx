import { useState } from 'react'

type FeatureImageProps = {
  src: string
  alt: string
}

function FeatureImage({ src, alt }: FeatureImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-56 w-full items-center justify-center rounded-2xl bg-gradient-to-br from-purple-200 via-fuchsia-100 to-indigo-200"
      >
        <span className="px-4 text-center text-sm font-medium text-purple-700/70">
          Bild folgt
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-56 w-full rounded-2xl object-cover shadow-lg"
    />
  )
}

type Feature = {
  title: string
  description: string
}

const features: Feature[] = [
  {
    title: 'Kundenverwaltung, die mitdenkt',
    description:
      'Alle Kontakte, Verläufe und Notizen an einem Ort – übersichtlich, durchsuchbar und genau so aufgebaut, wie es zu deinem Unternehmen passt.',
  },
  {
    title: 'Rechnungen automatisch erstellen',
    description:
      'Aus Aufträgen werden mit wenigen Klicks fertige Rechnungen – korrekt, konsistent und ohne lästige Tipparbeit.',
  },
  {
    title: 'Angebote im Handumdrehen',
    description:
      'Professionelle Angebote in deinem Design, blitzschnell erstellt und direkt an deine Kundschaft versandbereit.',
  },
  {
    title: 'So individuell wie dein Betrieb',
    description:
      'Hexe passt sich an deine Abläufe an – nicht umgekehrt. Module, Felder und Vorlagen werden auf dich zugeschnitten.',
  },
]

export default function Features() {
  return (
    <section id="funktionen" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold uppercase tracking-wide text-purple-600">
            Funktionen
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Alles aus einer Hand – komplett individuell
          </p>
          <p className="mt-4 text-lg text-gray-600">
            Hexe bündelt die Werkzeuge, die deinen Arbeitsalltag wirklich erleichtern.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div className="space-y-10">
            {features.slice(0, 2).map((feature) => (
              <div key={feature.title}>
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            ))}
            <FeatureImage src="/images/feature-1.jpg" alt="Abstrakte Illustration zur Kundenverwaltung und Rechnungsautomatisierung" />
          </div>

          <div className="space-y-10">
            {features.slice(2, 4).map((feature) => (
              <div key={feature.title}>
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            ))}
            <FeatureImage src="/images/feature-2.jpg" alt="Abstrakte Illustration zur individuellen Anpassbarkeit von Hexe" />
          </div>
        </div>
      </div>
    </section>
  )
}
