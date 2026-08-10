import Link from "next/link";
import { notFound } from "next/navigation";
import { labs } from "@/data/labs";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function LabDetailsPage({ params }: Props) {
  const { slug } = await params;

  const lab = labs.find((item) => item.slug === slug);

  if (!lab) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0d1117] text-white">
      <div className="container mx-auto max-w-5xl px-6 py-16">
        {/* Bouton Retour */}
        <Link
          href="/#labs"
          className="inline-flex items-center gap-2 mb-10 rounded-lg border border-orange-500 px-4 py-2 text-orange-400 transition duration-300 hover:bg-orange-500 hover:text-white"
        >
          ← Retour aux laboratoires
        </Link>

        {/* Titre */}
        <h1 className="text-4xl font-bold text-white mb-6">
          {lab.title}
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-300 mb-10 leading-8">
          {lab.description}
        </p>

        {/* Présentation */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Présentation
          </h2>

          <p className="text-gray-300 leading-8">
            {lab.overview}
          </p>
        </section>

        {/* Technologies */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Technologies utilisées
          </h2>

          <div className="flex flex-wrap gap-3">
            {lab.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:bg-orange-600"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Fonctionnalités */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Fonctionnalités
          </h2>

          <ul className="list-disc space-y-3 pl-6 text-gray-300">
            {lab.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        {/* Bouton Télécharger */}
        <div className="mt-12">
          <a
            href={lab.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-orange-600"
          >
            📄 Télécharger le rapport PDF
          </a>
        </div>
      </div>
    </main>
  );
}