import type { CSSProperties } from "react";

type Detail = {
  label: string;
  text: string;
};

type Shot = {
  id: string;
  shot: string;
  title: string;
  logline: string;
  description: string;
  details: Detail[];
  keywords: string[];
  palette: string[];
  background: string;
  narration?: string;
};

const shots: Shot[] = [
  {
    id: "shot-1",
    shot: "Shot 1",
    title: "Aerial Drift Above the Haze",
    logline: "Midnight rain buries Calderon City beneath neon reflections.",
    description:
      "High above the skyline, the frame glides from right to left. Rain streaks and low-lying fog reduce skyscrapers to ghostly silhouettes, while neon signage flickers through the mist. Rooftops glisten like wet circuit boards, giving the city an electric yet exhausted pulse.",
    details: [
      {
        label: "Camera",
        text: "Aerial crane / drone at 200mm compressing the skyline into layered silhouettes.",
      },
      {
        label: "Movement",
        text: "Slow drifting pan that eases into the next beat, hinting at a restless city that never sleeps.",
      },
      {
        label: "Atmosphere",
        text: "Heavy rain, rolling fog, scattered rooftop puddles catching muted billboards.",
      },
      {
        label: "Mood",
        text: "Somber detachment—Elara feels like a single drop in a sprawling storm.",
      },
    ],
    keywords: ["Establishing", "Aerial", "Rainstorm"],
    palette: ["#0f172a", "#1e293b", "#38bdf8", "#f472b6"],
    background:
      "radial-gradient(circle at 25% 18%, rgba(56, 189, 248, 0.22), transparent 55%), radial-gradient(circle at 82% 15%, rgba(244, 114, 182, 0.18), transparent 50%), linear-gradient(135deg, rgba(8, 47, 73, 0.92), rgba(15, 23, 42, 0.94))",
  },
  {
    id: "shot-2",
    shot: "Shot 2",
    title: "Empty Street Outside Elara’s Building",
    logline: "Neon glare pools in rainwater while the city holds its breath.",
    description:
      "At street level, the camera looks across the slick asphalt toward Elara’s apartment entrance. Water cascades from awnings in steady sheets; every puddle doubles the red and blue signage that battles through the haze. A lone sedan cuts through frame, spraying arcs of water that echo after it disappears.",
    details: [
      {
        label: "Camera",
        text: "35mm lens at waist height to keep the viewer grounded in the rain-soaked street.",
      },
      {
        label: "Rhythm",
        text: "Lingering hold until the passing car creates the only motion, emphasizing emptiness.",
      },
      {
        label: "Environment",
        text: "Overflowing gutters, flickering door intercom, paper lanterns trembling in the downpour.",
      },
      {
        label: "Accents",
        text: "Blue signage glow on the left, crimson taxi light on the right to frame the doorway.",
      },
    ],
    narration:
      "In a city of endless rain, a young writer named Elara feels her hope for tomorrow washing away.",
    keywords: ["Exterior", "Street Level", "Lonesome"],
    palette: ["#0b1120", "#1b2a4b", "#ef4444", "#3b82f6"],
    background:
      "radial-gradient(circle at 30% 25%, rgba(239, 68, 68, 0.22), transparent 55%), radial-gradient(circle at 78% 20%, rgba(59, 130, 246, 0.24), transparent 48%), linear-gradient(130deg, rgba(11, 17, 32, 0.95), rgba(15, 23, 42, 0.96))",
  },
  {
    id: "shot-3",
    shot: "Shot 3",
    title: "Interior Wide — Elara at the Window",
    logline: "Warm lamplight fights the cold storm creeping through thin panes.",
    description:
      "Inside the compact apartment, the frame captures Elara hunched over her desk beside the rain-lashed window. Crumpled pages spill across the floor, a shelf of notebooks leans precariously, and the single tungsten lamp casts long shadows across the peeling wallpaper.",
    details: [
      {
        label: "Camera",
        text: "Static wide on a 24mm to exaggerate the cramped space and show rain streaks behind her.",
      },
      {
        label: "Set Dressing",
        text: "Stacks of drafts, overflowing wastebasket, condensation tracing paths along the glass.",
      },
      {
        label: "Lighting",
        text: "Practical lamp key, cool moonlight rim, subtle blue bounce from the monitor.",
      },
      {
        label: "Texture",
        text: "Fine mist on the glass, paper fibers catching the lamp glow, subtle breath on the window.",
      },
    ],
    keywords: ["Interior", "Night", "Writing Space"],
    palette: ["#111827", "#78350f", "#fcd34d", "#38bdf8"],
    background:
      "radial-gradient(circle at 24% 30%, rgba(252, 211, 77, 0.28), transparent 52%), radial-gradient(circle at 78% 18%, rgba(56, 189, 248, 0.18), transparent 54%), linear-gradient(140deg, rgba(17, 24, 39, 0.96), rgba(30, 41, 59, 0.94))",
  },
  {
    id: "shot-4",
    shot: "Shot 4",
    title: "Over-the-Shoulder — The Unwritten Page",
    logline: "Thunder murmurs as Elara confronts an untouched notebook.",
    description:
      "From behind her shoulder we see the open page, blank except for a single smeared ink line. Her fingers tense around the pen, knuckles pale. Rain trails on the window blur the city beyond, turning light into long streaks that drag across the page.",
    details: [
      {
        label: "Focus",
        text: "Rack focus from page to rainy skyline to mirror Elara’s drifting attention.",
      },
      {
        label: "Sound",
        text: "Soft thunder rumble, muted siren far away, pen scratching faintly as it hovers.",
      },
      {
        label: "Lighting",
        text: "Cool desk glow with lightning flashes reflecting off the notebook’s sheen.",
      },
      {
        label: "Props",
        text: "Weathered notebook, loose polaroids tucked underneath, half-empty glass of water.",
      },
    ],
    keywords: ["Over-The-Shoulder", "Stasis", "Thunder"],
    palette: ["#0f172a", "#1e293b", "#38bdf8", "#94a3b8"],
    background:
      "radial-gradient(circle at 75% 22%, rgba(148, 163, 184, 0.22), transparent 55%), radial-gradient(circle at 20% 30%, rgba(56, 189, 248, 0.26), transparent 48%), linear-gradient(120deg, rgba(10, 25, 47, 0.94), rgba(15, 23, 42, 0.98))",
  },
  {
    id: "shot-5",
    shot: "Shot 5",
    title: "Close-Up — Elara’s Resolve Frays",
    logline: "Cold monitor light reveals the tremble beneath her stare.",
    description:
      "The frame tightens on Elara’s face, catching every raindrop reflection in her eyes. Blue light from the screen outlines her features while the lamp paints a faint amber rim. Her brows waver, lower lip quivers just enough to betray the battle between exhaustion and determination.",
    details: [
      {
        label: "Camera",
        text: "85mm close-up with shallow depth; rain refractions dance across her pupils.",
      },
      {
        label: "Emotion",
        text: "Micro-expression focus—linger long enough to let the smallest twitch register.",
      },
      {
        label: "Lighting",
        text: "Cold screen glow as key, warm practical as fill, rain reflections for specular highlights.",
      },
      {
        label: "Texture",
        text: "Fine droplets on her cheeks, stray hair strands clinging to damp skin.",
      },
    ],
    keywords: ["Close-Up", "Emotion", "Resolve"],
    palette: ["#0f172a", "#1f2937", "#cbd5f5", "#22d3ee"],
    background:
      "radial-gradient(circle at 35% 22%, rgba(203, 213, 245, 0.26), transparent 52%), radial-gradient(circle at 74% 18%, rgba(34, 211, 238, 0.2), transparent 50%), linear-gradient(135deg, rgba(11, 21, 45, 0.96), rgba(17, 24, 39, 0.95))",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden pb-28 pt-20 text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -left-32 top-10 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute right-10 top-0 h-72 w-72 rounded-full bg-rose-400/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 sm:px-10 lg:px-12">
        <header className="relative flex flex-col gap-6">
          <span className="shot-tag w-fit bg-slate-900/60 text-xs font-medium uppercase tracking-[0.42em] text-slate-200/70">
            Scene 1 · Endless Rain
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Calderon City After Midnight — Elara’s World of Washed-Out Hope
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-200/80 sm:text-xl">
            A five-shot progression that sets the tone for Elara’s story. Each frame layers rain,
            neon, and isolation into a visual language that mirrors her fading optimism.
          </p>
          <ul className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-slate-300/70">
            {shots.map((shot, index) => (
              <li key={shot.id} className="flex items-center gap-3">
                <span className="h-px w-8 bg-slate-500/40" />
                <span>
                  {index + 1}
                  <span className="opacity-60">/</span>5 · {shot.shot}
                </span>
              </li>
            ))}
          </ul>
        </header>

        <section className="grid gap-12">
          {shots.map((shot, index) => (
            <ShotCard key={shot.id} index={index} shot={shot} />
          ))}
        </section>
      </main>
    </div>
  );
}

function ShotCard({ shot, index }: { shot: Shot; index: number }) {
  const cardStyle = {
    "--scene-background": shot.background,
  } as CSSProperties;

  return (
    <article
      className="scene-card group text-slate-100 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.85)]"
      style={cardStyle}
    >
      <div className="shot-overlay" aria-hidden />
      <div className="neon-grid opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      <div className="relative z-10 flex flex-col gap-8">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="shot-tag bg-slate-900/70 text-slate-200/80">
              {shot.shot}
            </span>
            <span className="text-sm uppercase tracking-[0.28em] text-slate-200/60">
              Scene 1 · Beat {index + 1}
            </span>
          </div>
          <span className="text-sm text-slate-200/70">
            {shot.keywords.join(" · ")}
          </span>
        </header>

        <div className="space-y-4">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {shot.title}
          </h2>
          <p className="text-base font-semibold uppercase tracking-[0.24em] text-slate-200/60">
            {shot.logline}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.35fr,1fr] lg:items-start">
          <div className="space-y-6 text-base leading-relaxed text-slate-200/85">
            <p>{shot.description}</p>
            {shot.narration && (
              <div className="rounded-2xl border border-sky-300/20 bg-slate-900/60 p-5 shadow-inner shadow-sky-500/10">
                <p className="shot-section-title mb-2 text-slate-300/70">
                  Narration
                </p>
                <p className="text-slate-100/90">{shot.narration}</p>
              </div>
            )}
          </div>

          <div className="space-y-5 text-sm text-slate-200/80">
            {shot.details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 shadow-lg shadow-black/10 backdrop-blur"
              >
                <p className="shot-section-title mb-2">{detail.label}</p>
                <p className="text-base leading-relaxed text-slate-200/85">
                  {detail.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <footer className="shot-footer pt-2 text-xs uppercase tracking-[0.28em]">
          <div className="shot-tags">
            {shot.keywords.map((keyword) => (
              <span key={keyword} className="shot-tag text-[0.68rem]">
                {keyword}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="shot-section-title">Palette</span>
            {shot.palette.map((swatch) => (
              <div
                key={swatch}
                className="palette-swatch"
                style={{ background: swatch }}
                aria-label={`Color swatch ${swatch}`}
              />
            ))}
          </div>
        </footer>
      </div>
    </article>
  );
}
