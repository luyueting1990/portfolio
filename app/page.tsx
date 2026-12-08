import Link from "next/link";

const projects = [
  { title: "AI outfit matcher", blurb: "Upload an outfit photo and get matching pieces, powered by an LLM and embeddings.", status: "In progress" },
  { title: "Virtual earring try-on", blurb: "Try earrings on in the browser with your webcam, face tracking and 3D.", status: "Coming soon" },
  { title: "Case studies", blurb: "AR nutrition app, Google Glass for surgical video, and fashion video with AI.", status: "Coming soon" },
];

export default function Home() {
  return (
    <section className="pt-10">
      <h1 className="text-4xl font-bold tracking-tight">Front-end engineer with a designer&apos;s eye.</h1>
      <p className="mt-4 max-w-2xl text-lg text-neutral-600">
        5+ years building user-facing products at Amazon, Yahoo and Goldman Sachs, plus fashion video and AI-powered creative tools.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {projects.map((p) => (
          <Link key={p.title} href="/projects" className="rounded-xl border border-neutral-200 p-5 transition hover:shadow-md">
            <p className="text-xs uppercase tracking-wide text-neutral-500">{p.status}</p>
            <h2 className="mt-2 font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-neutral-600">{p.blurb}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
