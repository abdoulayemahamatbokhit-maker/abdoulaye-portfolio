"use client";

import Image from "next/image";
import Link from "next/link";

interface Project {
  id: string;
  title: string;
  category?: string;
  description: string;
  technologies?: string[];
  image: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article
      className="
        group
        flex
        h-full
        w-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-[#222]
        bg-[#161616]
        shadow-lg
        transition-all
        duration-500

        hover:-translate-y-2
        hover:border-[#7B4F35]
        hover:shadow-[0_25px_70px_rgba(123,79,53,0.25)]
      "
    >
      {/* =========================
          IMAGE
      ========================= */}

      <div
        className="
          relative
          h-52
          w-full
          shrink-0
          overflow-hidden
          bg-[#0F0F0F]

          sm:h-56
        "
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 1024px) 50vw,
            33vw
          "
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />
      </div>

      {/* =========================
          CONTENU
      ========================= */}

      <div
        className="
          flex
          flex-1
          flex-col
          p-6

          sm:p-7

          lg:p-8
        "
      >
        {/* =========================
            CATÉGORIE
        ========================= */}

        {project.category && (
          <span
            className="
              mb-5
              w-fit
              shrink-0
              rounded-full
              bg-[#7B4F35]/20
              px-4
              py-2
              text-sm
              font-medium
              text-[#C89B7B]
            "
          >
            {project.category}
          </span>
        )}

        {/* =========================
            TITRE
        ========================= */}

        <h3
          className="
            shrink-0
            text-2xl
            font-bold
            leading-tight
            text-white

            sm:text-3xl
          "
        >
          {project.title}
        </h3>

        {/* =========================
            DESCRIPTION
        ========================= */}

        <p
          className="
            mt-6
            shrink-0
            text-base
            leading-8
            text-gray-400

            sm:text-lg
          "
        >
          {project.description}
        </p>

        {/* =========================
            TECHNOLOGIES
        ========================= */}

        {project.technologies &&
          project.technologies.length > 0 && (
            <div
              className="
                mt-7
                shrink-0
              "
            >
              <div
                className="
                  flex
                  flex-wrap
                  gap-2
                "
              >
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-full
                      border
                      border-[#7B4F35]
                      bg-[#7B4F35]/10
                      px-3
                      py-2
                      text-xs
                      font-medium
                      text-[#C89B7B]

                      sm:px-4
                      sm:text-sm
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

        {/* =========================
            VOIR LE PROJET
        ========================= */}

        <div
          className="
            mt-auto
            shrink-0
            pt-8
          "
        >
          <Link
            href={`/projects/${project.id}`}
            className="
              inline-flex
              items-center
              gap-2
              py-2
              font-semibold
              text-[#C89B7B]
              transition-all
              duration-300

              hover:translate-x-1
              hover:text-[#E0B18C]
            "
          >
            Voir le projet

            <span
              className="
                text-lg
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}