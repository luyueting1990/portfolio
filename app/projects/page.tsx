/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

const features = [
  ["Photos or Reels", "Upload product photos or paste a shop link. Pick a model (your own photos, an AI model described in words, or no model), then get 1, 2 or 4 photos, or an 8-second vertical Reel."],
  ["Image-first mini movies", "The AI plans 3–4 shots for free. Nano Banana makes one still per shot; the user approves or redoes each one before Kling animates them, and the clips are cut into one Reel in the browser."],
  ["The real jewelry, unchanged", "A cleaned-up cutout of the piece, a written blueprint of its design, and an AI match check on every image. A shot that changes the design is redrawn."],
  ["Trends picked by AI", "A Trends page finds creative Reel formats with Gemini and Google Search, with specific hashtags. One tap loads a trend, and the video copies it shot for shot."],
  ["Art direction", "Looks like Cobalt studio or Golden hour street keep light and color consistent across every shot, so the result looks like one shoot, not random clips."],
  ["A real product", "Sign-in, credits and Stripe checkout, saved shoots with downloads, free remakes protected by signed passes, and the owner gets unlimited use."],
];

const lessons = [
  "Asking a video model to invent a whole scene led to stiff motion and changed jewelry. Splitting it into approved stills, then animation, fixed both.",
  "When a user picks a trend, my default 'always energetic' rules overrode the trend's mood. Now the plan follows the trend and the defaults apply only when the AI invents the idea.",
  "A blurry input photo gives a jagged earring in every shot, so the app makes a clean, sharp close-up of the piece first.",
  "Cutting clips with ffmpeg.wasm by re-encoding hung in the browser. Joining them without re-encoding takes seconds, even on a phone.",
];

export default function Projects() {
  return (
    <section className="pt-10">
      <h1 className="text-3xl font-bold tracking-tight">Projects</h1>

      <article className="mt-10">
        <p className="text-xs uppercase tracking-wide text-neutral-500">Live · Flagship project</p>
        <h2 className="mt-2 text-2xl font-semibold">Never Post Boring</h2>
        <p className="mt-3 max-w-2xl text-neutral-600">
          An AI content studio for small jewelry brands. I sell my own statement earrings (Never Wear Boring), and posting good Reels every week
          takes time and a photoshoot I don&apos;t have. This app turns product photos into on-brand photos and creative mini-movie Reels, while
          keeping the real piece exactly as it is.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="https://neverpostboring.vercel.app" className="rounded-full bg-black px-4 py-2 font-medium text-white">
            Try it live
          </Link>
          <Link href="https://github.com/luyueting1990/jewelry-creator-studio" className="rounded-full border border-neutral-300 px-4 py-2">
            Code on GitHub
          </Link>
        </div>

        <figure className="mt-8">
          <img src="/never-post-boring-stills.jpg" alt="Three AI stills of a model wearing an abstract-face gold earring in window-blind shadows" className="w-full rounded-xl" />
          <figcaption className="mt-2 text-sm text-neutral-500">Stills for a &quot;Shadow Play&quot; trend Reel. The earring is my real abstract-face design.</figcaption>
        </figure>
        <figure className="mt-6">
          <img src="/never-post-boring-cobalt.jpg" alt="Frames from an 8-second Reel on a cobalt-blue backdrop" className="w-full rounded-xl" />
          <figcaption className="mt-2 text-sm text-neutral-500">Frames from an 8-second Reel in the Cobalt studio look: wide, macro and medium shots with real movement.</figcaption>
        </figure>

        <h3 className="mt-10 text-lg font-semibold">What it does</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-neutral-200 p-4">
              <p className="font-medium">{title}</p>
              <p className="mt-1 text-sm text-neutral-600">{text}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-10 text-lg font-semibold">What I learned</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-700">
          {lessons.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>

        <h3 className="mt-10 text-lg font-semibold">Built with</h3>
        <p className="mt-2 text-sm text-neutral-700">
          Next.js 16, React 19, TypeScript, Tailwind CSS, Zod, Vitest · Gemini (planning, image generation with Nano Banana, Google Search
          grounding) · Kling video on fal.ai · ffmpeg.wasm · Supabase (auth, storage, credits) · Stripe · Vercel
        </p>
      </article>

      <article className="mt-16 border-t border-neutral-200 pt-10">
        <p className="text-xs uppercase tracking-wide text-neutral-500">Built</p>
        <h2 className="mt-2 text-2xl font-semibold">AI Creative Director</h2>
        <p className="mt-3 max-w-2xl text-neutral-600">
          Describe a brand and product, get three campaign ideas and a storyboard you can edit and export.
        </p>
        <div className="mt-4 text-sm">
          <Link href="https://github.com/luyueting1990/ai-creative-director" className="rounded-full border border-neutral-300 px-4 py-2">
            Code on GitHub
          </Link>
        </div>
      </article>
    </section>
  );
}
