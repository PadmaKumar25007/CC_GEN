import ServiceStatus from '../components/ServiceStatus.jsx';

const PLANNED = [
  { title: 'Upload & preview', text: 'Drop in an edited MP4 and preview it in the built-in player. The original video is never modified.' },
  { title: 'AI subtitles', text: 'Faster-Whisper extracts timestamped speech; language modules produce Romanized, native-script and English tracks.' },
  { title: 'Subtitle editor', text: 'Edit text and timings, split/merge segments, import SRT, and keep original vs. edited versions.' },
  { title: 'Themes & export', text: 'Reusable caption themes drive both the live preview and the final ASS-based FFmpeg render.' },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-14">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-indigo-400">
        Local-first · No cloud · No paid APIs
      </p>
      <h1 className="text-4xl font-bold sm:text-5xl">CC GEN</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">
        An AI-powered multilingual caption generator and editor for videos you have already
        finished editing. Upload a video, generate editable subtitles in Tamil, Telugu,
        Malayalam, Kannada, Hindi, Bengali, Marathi, Gujarati, Punjabi, Urdu or English —
        then style and export them.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-4 sm:grid-cols-2">
          {PLANNED.map((f) => (
            <article key={f.title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <h2 className="mb-2 font-semibold">{f.title}</h2>
              <p className="text-sm leading-relaxed text-slate-400">{f.text}</p>
            </article>
          ))}
        </div>
        <ServiceStatus />
      </div>

      <p className="mt-10 text-sm text-slate-500">
        Phase 1 foundation: upload, transcription and export arrive in later phases.
        You can edit subtitles here — never the video itself.
      </p>
    </main>
  );
}
