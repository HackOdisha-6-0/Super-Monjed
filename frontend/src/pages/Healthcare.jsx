import { useMemo, useState } from "react";
import {
  Activity,
  Ambulance,
  Baby,
  HeartPulse,
  Microscope,
  Phone,
  Pill,
  ShieldAlert,
  Stethoscope,
  TestTube2,
} from "lucide-react";

const PROTOCOLS = [
  {
    id: "malaria",
    title: "Malaria",
    icon: Activity,
    keywords: ["malaria", "fever", "mosquito", "chills", "act"],
    summary: "Suspected falciparum malaria requires prompt clinical testing and WHO-recommended Artemisinin-based Combination Therapy.",
    redFlags: ["Convulsions", "loss of consciousness", "severe breathing difficulty", "blackwater fever"],
  },
  {
    id: "mpox",
    title: "Mpox",
    icon: ShieldAlert,
    keywords: ["mpox", "monkeypox", "rash", "lesions", "pox"],
    summary: "New widespread lesions can require isolation and PCR testing. Avoid close contact and do not open or share lesion material.",
    redFlags: ["Breathing or swallowing difficulty", "eye pain or vision change", "confusion", "severe infection"],
  },
  {
    id: "cholera",
    title: "Cholera",
    icon: HeartPulse,
    keywords: ["cholera", "diarrhea", "vomit", "dehydration", "ors", "water"],
    summary: "Use WHO oral rehydration immediately for moderate dehydration and seek emergency care for severe fluid loss.",
    redFlags: ["Cannot drink", "no urine", "collapse", "extreme weakness"],
  },
  {
    id: "schistosomiasis",
    title: "Schistosomiasis",
    icon: Microscope,
    keywords: ["schistosomiasis", "bilharzia", "blood urine", "freshwater", "snail"],
    summary: "Blood in urine after freshwater exposure should be assessed by a clinician and may require microscopy or antigen testing.",
    redFlags: ["Vomiting blood", "kidney pain or failure", "severe abdominal swelling"],
  },
  {
    id: "tb",
    title: "Tuberculosis",
    icon: Stethoscope,
    keywords: ["tb", "tuberculosis", "cough", "night sweats", "blood sputum"],
    summary: "A cough lasting over two to three weeks requires sputum testing or GeneXpert where available.",
    redFlags: ["Large-volume coughing of blood", "breathing failure", "confusion", "neck stiffness"],
  },
];

const SERVICES = [
  { title: "Find a doctor", detail: "Review specialties and consultation availability.", icon: Stethoscope },
  { title: "Digital prescription", detail: "Prepare a clear, structured prescription summary.", icon: Pill },
  { title: "Pharmacies", detail: "Locate pharmacies and essential medicines.", icon: Pill },
  { title: "Laboratories", detail: "Find malaria, CBC, PCR, and diagnostic testing.", icon: TestTube2 },
  { title: "Radiology", detail: "Discover X-ray and imaging facilities.", icon: Microscope },
  { title: "Maternal & child care", detail: "Access pregnancy and pediatric guidance.", icon: Baby },
];

const HOTLINES = [
  ["Egypt", "123"],
  ["South Africa", "112 / 10177"],
  ["Nigeria", "112"],
  ["Kenya", "999 / 112"],
  ["Ghana", "112 / 193"],
  ["Universal GSM", "112"],
];

export default function HealthcarePage() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");

  const result = useMemo(() => {
    if (!submitted.trim()) return null;
    const terms = submitted.toLowerCase();
    return (
      PROTOCOLS.find((item) => item.keywords.some((word) => terms.includes(word))) || null
    );
  }, [submitted]);

  function runTriage(event) {
    event.preventDefault();
    setSubmitted(query.trim());
  }

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 pb-16">
      <div className="mb-8 grid overflow-hidden rounded-2xl border border-line bg-panel lg:grid-cols-[1.15fr_0.85fr]">
        <img
          src={`${import.meta.env.BASE_URL}media/healthcare-digital.jpg`}
          alt="Healthcare professional using digital medical technology"
          className="h-64 w-full object-cover lg:h-full"
        />
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.18em] text-teal">
            HEALTH + HAZARD RESPONSE
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            Guidance designed for fast decisions
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate">
            Access offline protocol summaries, red-flag warnings, and emergency
            numbers inside the same MONJED mission-control interface.
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-teal">
              SUPER MONJED · HEALTH
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Healthcare guidance and emergency access
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate">
              Offline-first triage guidance grounded in WHO and Africa CDC priorities.
              This tool does not replace diagnosis or emergency medical care.
            </p>
          </div>
          <HeartPulse className="hidden sm:block text-amber" size={42} />
        </div>

        <form onSubmit={runTriage} className="mt-6 flex flex-col sm:flex-row gap-3">
          <label className="sr-only" htmlFor="health-query">
            Describe symptoms or a health concern
          </label>
          <input
            id="health-query"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Describe symptoms: fever, rash, cough, diarrhea..."
            className="min-w-0 flex-1 rounded-md border border-line bg-night px-4 py-3 text-sm text-bone placeholder:text-muted"
          />
          <button
            type="submit"
            className="rounded-md bg-amber px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-bright"
          >
            Check guidance
          </button>
        </form>

        {submitted && (
          <div className="mt-5 rounded-xl border border-line bg-raised p-5">
            {result ? (
              <>
                <div className="flex items-center gap-2">
                  <result.icon size={20} className="text-amber" />
                  <h2 className="font-display text-lg font-bold">{result.title} protocol</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-mist">{result.summary}</p>
                <div className="mt-4 rounded-md border border-crimson/25 bg-crimson/10 p-3">
                  <p className="font-mono text-[10px] tracking-widest text-crimson">
                    SEEK URGENT CARE FOR
                  </p>
                  <p className="mt-2 text-sm text-mist">
                    {result.redFlags.join(" · ")}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-mist">
                No specific protocol matched. Record the symptoms, seek a qualified
                clinician, and use emergency services for severe or rapidly worsening signs.
              </p>
            )}
          </div>
        )}
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">Health services</h2>
        <figure className="mt-4 overflow-hidden rounded-xl border border-line bg-panel">
          <img
            src={`${import.meta.env.BASE_URL}media/healthcare-stethoscope.jpg`}
            alt="Clinician using a stethoscope with digital health indicators"
            className="h-56 w-full object-cover sm:h-72"
          />
        </figure>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, detail, icon: Icon }) => (
            <div key={title} className="rounded-xl border border-line bg-panel p-5">
              <Icon size={21} className="text-teal" />
              <h3 className="mt-3 font-display font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-5 text-slate">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-line bg-panel p-5">
          <div className="flex items-center gap-2">
            <Ambulance size={20} className="text-crimson" />
            <h2 className="font-display text-lg font-bold">Emergency numbers</h2>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {HOTLINES.map(([country, number]) => (
              <div key={country} className="rounded-md border border-line bg-night px-3 py-2">
                <p className="text-xs text-slate">{country}</p>
                <p className="mt-1 flex items-center gap-1 font-mono text-sm font-bold text-bone">
                  <Phone size={12} className="text-crimson" />
                  {number}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-crimson/25 bg-crimson/10 p-5">
          <h2 className="font-display text-lg font-bold text-crimson">
            Seek immediate emergency care if you notice
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-mist">
            <li>Severe difficulty breathing or chest pain</li>
            <li>Unconsciousness, convulsions, or severe confusion</li>
            <li>Heavy bleeding or signs of severe dehydration</li>
            <li>Rapid deterioration or inability to drink</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
