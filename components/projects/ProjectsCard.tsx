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

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <div
      className="
        group
        flex
        min-h-[620px]
        h-auto
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-transparent
        bg-[#161616]
        shadow-lg
        transition-all
        duration-300

        sm:min-h-[680px]

        lg:h-[760px]
        lg:min-h-0
        lg:hover:-translate-y-2
        lg:hover:border-[#7B4F35]
      "
    >
      {/* =========================
          IMAGE
      ========================= */}

      <div
        className="
          relative
          h-48
          w-full
          shrink-0
          overflow-hidden
          bg-[#0f0f0f]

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
            duration-500

            lg:group-hover:scale-105
          "
        />
      </div>

      {/* =========================
          CONTENT
      ========================= */}

      <div
        className="
          flex
          flex-1
          flex-col
          p-5

          sm:p-7

          lg:p-8
        "
      >
        {/* =========================
            CATEGORY
        ========================= */}

        {project.category && (
          <span
            className="
              mb-4
              inline-block
              w-fit
              rounded-full
              bg-[#7B4F35]/20
              px-3
              py-2
              text-xs
              text-[#C89B7B]

              sm:px-4
              sm:text-sm
            "
          >
            {project.category}
          </span>
        )}

        {/* =========================
            TITLE
        ========================= */}

        <h3
          className="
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

        <div className="mt-5">
          <p
            className="
              text-sm
              leading-7
              text-gray-400

              sm:text-base
              sm:leading-8
            "
          >
            {project.description}
          </p>
        </div>

        {/* =========================
            TECHNOLOGIES
        ========================= */}

        {project.technologies &&
          project.technologies.length > 0 && (
            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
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
            BUTTON
        ========================= */}

        <div className="mt-auto pt-8">
          <Link
            href={`/projects/${project.id}`}
            className="
              inline-flex
              items-center
              gap-2
              font-semibold
              text-[#C89B7B]
              transition
              duration-300

              lg:hover:text-[#E0B18C]
            "
          >
            View Project
            <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}