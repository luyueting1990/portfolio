import Link from "next/link";

const projects = [
  {
    title: "Earring Studio",
    blurb: "AI shoot generator for my own earrings: product photos, my photos as the model, and a style reference become on-brand photos and video, with a measurement check so the jewelry stays true to size.",
    status: "In progress",
  },
  {
    title: "AI Creative Director",
    blurb: "Describe a brand and product, get three campaign ideas and a storyboard you can edit and export.",
    status: "Built",
  },
  {
    title: "Case studies",
    blurb: "AR nutrition app shaped by patient feedback, Google Glass surgical video for medical education, and fashion video made with AI.",
    status: "Coming soon",
  },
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
