import { redirect } from "next/navigation";

// "/" is rewritten to public/portfolio.html in next.config.ts; this is only a fallback.
export default function Home() {
  redirect("/portfolio.html");
}
