import Image from "next/image";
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
    <main className="min-h-screen overflow-hidden bg-[#0B0B0B] text-white">

      {/* =========================
          BACKGROUND
      ========================= */}

      <div
        className="
          pointer-events-none
          fixed
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* =========================
          CONTENT
      ========================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-6xl
          px-4
          py-10

          sm:px-6
          sm:py-16

          lg:px-8
          lg:py-20
        "
      >

        {/* =========================
            BACK BUTTON
        ========================= */}

        <Link
          href="/#labs"
          className="
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            border-[#7B4F35]
            px-4
            py-3
            text-sm
            font-medium
            text-[#C89B7B]
            transition-all
            duration-300
            hover:bg-[#7B4F35]
            hover:text-white

            sm:px-5
          "
        >
          ← Retour aux laboratoires
        </Link>

        {/* =========================
            HERO
        ========================= */}

        <section
          className="
            mt-10
            grid
            items-center
            gap-10

            lg:grid-cols-2
            lg:gap-14

            xl:gap-16
          "
        >

          {/* =========================
              TEXT
          ========================= */}

          <div className="max-w-xl">

            <span
              className="
                inline-flex
                rounded-full
                bg-[#7B4F35]/20
                px-4
                py-2
                text-xs
                uppercase
                tracking-[2px]
                text-[#C89B7B]

                sm:text-sm
              "
            >
              Laboratory Project
            </span>

            <h1
              className="
                mt-6
                max-w-2xl
                text-4xl
                font-bold
                leading-[1.08]
                tracking-tight
                text-white

                sm:text-5xl

                lg:text-5xl

                xl:text-6xl
              "
            >
              {lab.title}
            </h1>

            <p
              className="
                mt-6
                max-w-2xl
                text-base
                leading-8
                text-gray-400

                sm:text-lg
                sm:leading-8
              "
            >
              {lab.description}
            </p>

          </div>

          {/* =========================
              IMAGE
          ========================= */}

          {/* =========================
    IMAGE
========================= */}

<div
  className="
    inline-flex
    w-fit
    max-w-full
    justify-self-center
    items-center
    justify-center
    overflow-hidden
    rounded-3xl
    border
    border-[#7B4F35]
    bg-[#111111]
    p-3
    shadow-[0_25px_80px_rgba(123,79,53,0.20)]

    sm:p-4
    lg:p-5
  "
>
  <Image
    src={lab.image}
    alt={lab.title}
    width={800}
    height={1100}
    priority
    sizes="
      (max-width: 1024px) 90vw,
      520px
    "
    className="
      block
      h-auto
      max-h-[520px]
      w-auto
      max-w-full
      object-contain
      transition-transform
      duration-700
      hover:scale-105
    "
  />
</div>

        </section>

        {/* =========================
            OVERVIEW
        ========================= */}

        <section
          className="
            mt-16
            rounded-3xl
            border
            border-[#2B2B2B]
            bg-[#111111]
            p-6

            sm:mt-20
            sm:p-8

            lg:p-10
          "
        >

          <h2
            className="
              text-2xl
              font-bold
              text-white

              sm:text-3xl
            "
          >
            Présentation
          </h2>

          <p
            className="
              mt-6
              text-sm
              leading-8
              text-gray-400

              sm:text-base
              sm:leading-9
            "
          >
            {lab.overview}
          </p>

        </section>

        {/* =========================
            TECHNOLOGIES
        ========================= */}

        <section className="mt-12">

          <h2
            className="
              text-2xl
              font-bold
              text-white

              sm:text-3xl
            "
          >
            Technologies utilisées
          </h2>

          <div
            className="
              mt-6
              flex
              flex-wrap
              gap-3
            "
          >
            {lab.technologies.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border
                  border-[#7B4F35]
                  bg-[#7B4F35]/10
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-[#C89B7B]
                  transition-all
                  duration-300
                  hover:bg-[#7B4F35]
                  hover:text-white
                "
              >
                {tech}
              </span>
            ))}
          </div>

        </section>

        {/* =========================
            FEATURES
        ========================= */}

        <section className="mt-14">

          <h2
            className="
              text-2xl
              font-bold
              text-white

              sm:text-3xl
            "
          >
            Fonctionnalités
          </h2>

          <div
            className="
              mt-6
              grid
              gap-4

              sm:grid-cols-2

              lg:grid-cols-3
            "
          >
            {lab.features.map((feature) => (
              <div
                key={feature}
                className="
                  rounded-2xl
                  border
                  border-[#2B2B2B]
                  bg-[#111111]
                  p-5
                  text-sm
                  leading-7
                  text-gray-300
                  transition-all
                  duration-300
                  hover:border-[#7B4F35]
                "
              >
                <span className="mr-2 text-[#C89B7B]">
                  ✓
                </span>

                {feature}
              </div>
            ))}
          </div>

        </section>

        {/* =========================
            PDF
        ========================= */}

        <section className="mt-14">

          <div
            className="
              rounded-3xl
              border
              border-[#7B4F35]
              bg-[#111111]
              p-6

              sm:p-8
            "
          >

            <h2
              className="
                text-2xl
                font-bold

                sm:text-3xl
              "
            >
              Documentation
            </h2>

            <p
              className="
                mt-4
                text-sm
                leading-7
                text-gray-400

                sm:text-base
              "
            >
              Consultez le rapport complet de ce laboratoire
              pour découvrir la configuration et les résultats
              du projet.
            </p>

            <div className="mt-6">

              <a
                href={lab.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  bg-[#7B4F35]
                  px-6
                  py-4
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-[#946246]

                  sm:w-auto
                "
              >
                📄 Télécharger le rapport PDF
              </a>

            </div>

          </div>

        </section>

        {/* =========================
            BACK
        ========================= */}

        <div className="mt-12 text-center">

          <Link
            href="/#labs"
            className="
              inline-flex
              items-center
              gap-2
              font-semibold
              text-[#C89B7B]
              transition
              hover:text-white
            "
          >
            ← Retour aux laboratoires
          </Link>

        </div>

      </div>
    </main>
  );
}