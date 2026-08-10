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
    <div
      className="
        group
        flex
        h-[760px]
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-transparent
        bg-[#161616]
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#7B4F35]
      "
    >
      {/* Image */}

      <div className="relative h-56 w-full overflow-hidden bg-[#0f0f0f]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="
            object-cover
            transition-all
            duration-500
            group-hover:scale-105
          "
        />
      </div>

      {/* Content */}

      <div className="flex flex-1 flex-col p-8">

        {/* Category */}

        {project.category && (
          <span
            className="
              mb-5
              inline-block
              w-fit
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
        )}

        {/* Title */}

        <div className="h-[80px]">
          <h3 className="text-2xl font-bold leading-tight">
            {project.title}
          </h3>
        </div>

        {/* Description */}

        <div className="mt-5 h-[185px]">
          <p className="leading-8 text-gray-400">
            {project.description}
          </p>
        </div>

        {/* Technologies */}

        {project.technologies && (
          <div className="mt-6 h-[70px] overflow-hidden">
            <div className="flex animate-scroll gap-4 whitespace-nowrap">
              {[...project.technologies, ...project.technologies].map(
                (tech, index) => (
                  <span
                    key={index}
                    className="
                      shrink-0
                      rounded-full
                      bg-[#7B4F35]
                      px-6
                      py-3
                      text-white
                    "
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        )}

        {/* Button */}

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
              hover:text-[#E0B18C]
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