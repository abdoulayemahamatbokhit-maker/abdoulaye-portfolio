import Link from "next/link";
import About from "@/components/about/About";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] pt-24">
      <div className="container mx-auto max-w-6xl px-6">
        <Link
  href="/"
  className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white px-4 py-2 text-white font-medium transition duration-300 hover:bg-white hover:text-black"
>
  ← Retour à l'accueil
</Link>

        <About />
      </div>
    </main>
  );
}