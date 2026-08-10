import Image from "next/image";
import Link from "next/link";
import projects from "@/data/Projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.id === slug
  );

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-white">
        <h1 className="text-4xl font-bold">
          Project not found
        </h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-white">

      {/* HERO */}

      <section className="border-b border-[#222] py-20">

        <div className="mx-auto max-w-7xl px-6">

          <Link
            href="/"
            className="
              inline-flex
              items-center
              gap-2
              text-[#C89B7B]
              hover:text-white
              transition
            "
          >
            ← Back to Portfolio
          </Link>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">

            {/* LEFT */}

            <div>

              <span
                className="
                  inline-block
                  rounded-full
                  bg-[#7B4F35]/20
                  px-4
                  py-2
                  text-sm
                  text-[#C89B7B]
                "
              >
                {project.category}
              </span>

              <h1 className="mt-6 text-5xl font-bold leading-tight">
                {project.title}
              </h1>

              <p className="mt-8 text-lg leading-8 text-gray-400">
                {project.description}
              </p>
              {/* Buttons */}

<div className="mt-10 flex flex-wrap gap-4">

  <a
    href={project.pdf}
    target="_blank"
    rel="noopener noreferrer"
    className="
      rounded-xl
      bg-[#7B4F35]
      px-6
      py-3
      font-semibold
      transition
      hover:bg-[#946246]
    "
  >
    📄 Download Report
  </a>

  <Link
    href="/#projects"
    className="
      rounded-xl
      border
      border-[#7B4F35]
      px-6
      py-3
      transition
      hover:bg-[#7B4F35]/20
    "
  >
    ← Back to Projects
  </Link>

</div>

{/* Technologies */}

<div className="mt-10 flex flex-wrap gap-3">

  {project.technologies.map((tech) => (

    <span
      key={tech}
      className="
        rounded-full
        bg-[#7B4F35]/20
        px-4
        py-2
        text-sm
        text-[#C89B7B]
      "
    >
      {tech}
    </span>

  ))}

</div>

</div>

{/* RIGHT */}

<div>

  <div
    className="
      overflow-hidden
      rounded-3xl
      border
      border-[#7B4F35]
    "
  >
    <Image
      src={project.image}
      alt={project.title}
      width={1200}
      height={800}
      className="
        h-full
        w-full
        object-cover
      "
    />
  </div>

</div>

</div>

</div>

</section> {/* =========================
    PROJECT OVERVIEW
========================= */}

<section className="py-20">

  <div className="mx-auto max-w-7xl px-6">

    {/* Overview */}

    <div>

      <h2 className="mb-8 text-3xl font-bold">
        Project Overview
      </h2>

      <p className="leading-9 text-gray-300">
        {project.overview}
      </p>

    </div>

    {/* Objectives */}

    <div className="mt-20">

      <h2 className="mb-8 text-3xl font-bold">
        Objectives
      </h2>

      <div className="grid gap-5 md:grid-cols-2">

        {project.objectives.map((objective) => (

          <div
            key={objective}
            className="
              rounded-2xl
              border
              border-[#7B4F35]
              bg-[#151515]
              p-6
            "
          >
            ✅ {objective}
          </div>

        ))}

      </div>

    </div>

    {/* Challenges */}

    <div className="mt-20">

      <h2 className="mb-8 text-3xl font-bold">
        Challenges
      </h2>

      <div
        className="
          rounded-2xl
          border
          border-[#7B4F35]
          bg-[#151515]
          p-8
        "
      >
        <p className="leading-9 text-gray-300">
          {project.challenges}
        </p>
      </div>

    </div>

    {/* Solution */}

    <div className="mt-20">

      <h2 className="mb-8 text-3xl font-bold">
        Solution
      </h2>

      <div
        className="
          rounded-2xl
          border
          border-[#7B4F35]
          bg-[#151515]
          p-8
        "
      >
        <p className="leading-9 text-gray-300">
          {project.solution}
        </p>
      </div>

    </div>

  </div>

</section>
{/* =========================
    FEATURES
========================= */}

<section className="py-20">

  <div className="mx-auto max-w-7xl px-6">

    <h2 className="mb-10 text-3xl font-bold">
      Key Features
    </h2>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

      {project.features.map((feature) => (

        <div
          key={feature}
          className="
            rounded-2xl
            border
            border-[#7B4F35]
            bg-[#161616]
            p-6
          "
        >
          ✅ {feature}
        </div>

      ))}

    </div>

  </div>

</section>

{/* =========================
    ARCHITECTURE
========================= */}

<section className="py-20 bg-[#111111]">

  <div className="mx-auto max-w-7xl px-6">

    <h2 className="mb-10 text-3xl font-bold">
      Architecture
    </h2>

    <div className="overflow-hidden rounded-3xl border border-[#7B4F35]">

      <Image
        src={project.image}
        alt={project.title}
        width={1400}
        height={900}
        className="w-full h-auto"
      />

    </div>

  </div>

</section>

{/* =========================
    ARCHITECTURE DETAILS
========================= */}

<section className="py-20">

  <div className="mx-auto max-w-7xl px-6">

    <h2 className="mb-10 text-3xl font-bold">
      Architecture Explanation
    </h2>

    <div className="space-y-6">

      {project.architecture.map((item) => (

        <div
          key={item.title}
          className="
            rounded-2xl
            border
            border-[#7B4F35]
            bg-[#161616]
            p-6
          "
        >

          <h3 className="text-xl font-semibold text-[#C89B7B]">
            {item.icon} {item.title}
          </h3>

          <p className="mt-4 leading-8 text-gray-300">
            {item.description}
          </p>

        </div>

      ))}

    </div>

  </div>

</section>
{/* =========================
    IMPLEMENTATION TIMELINE
========================= */}

<section className="py-20 bg-[#111111]">

  <div className="mx-auto max-w-7xl px-6">

    <h2 className="mb-10 text-3xl font-bold">
      Implementation Timeline
    </h2>

    <div className="space-y-8">

      {project.timeline.map((step) => (

        <div
          key={step.title}
          className="
            border-l-4
            border-[#7B4F35]
            pl-8
          "
        >

          <h3 className="text-2xl font-semibold">
            {step.title}
          </h3>

          <p className="mt-3 leading-8 text-gray-400">
            {step.description}
          </p>

        </div>

      ))}

    </div>

  </div>

</section>

{/* =========================
    DOCUMENTATION
========================= */}

<section className="py-20">

  <div className="mx-auto max-w-7xl px-6">

    <h2 className="mb-10 text-3xl font-bold">
      Documentation
    </h2>

    <div className="grid gap-6 md:grid-cols-2">

      {project.guides.map((guide) => (

        <a
          key={guide.title}
          href={guide.file}
          target="_blank"
          rel="noopener noreferrer"
          className="
            rounded-2xl
            border
            border-[#7B4F35]
            bg-[#161616]
            p-6
            transition
            duration-300
            hover:border-[#C89B7B]
            hover:bg-[#1c1c1c]
          "
        >

          <h3 className="text-xl font-semibold text-[#C89B7B]">
            📄 {guide.title}
          </h3>

          <p className="mt-4 text-gray-400">
            Open the documentation in PDF format.
          </p>

        </a>

      ))}

    </div>

  </div>

</section>

</main>
  );
}