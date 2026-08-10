"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaFilePdf, FaExternalLinkAlt } from "react-icons/fa";

import { Lab } from "@/data/labs";

interface LabCardProps {
  lab: Lab;
}

export default function LabCard({ lab }: LabCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
        group
        flex
        h-[650px]
        flex-col
        rounded-3xl
        border
        border-[#2B2B2B]
        bg-[#111111]
        p-8
        transition-all
        duration-500
        hover:border-[#7B4F35]
        hover:shadow-[0_25px_70px_rgba(123,79,53,0.35)]
      "
    >
      {/* IMAGE */}

      <div className="flex justify-center">
        <div
          className="
            relative
            h-40
            w-40
            overflow-hidden
            rounded-2xl
            transition-all
            duration-500
            group-hover:scale-105
          "
        >
          <Image
            src={lab.image}
            alt={lab.title}
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>

      {/* TITLE */}

      <div className="mt-8 h-[80px]">
        <h3 className="text-center text-3xl font-bold leading-tight text-white">
          {lab.title}
        </h3>
      </div>

      {/* DESCRIPTION */}

      <div className="mt-5 h-[140px]">
        <p className="text-center leading-8 text-gray-400">
          {lab.description}
        </p>
      </div>

      {/* TECHNOLOGIES */}

      <div
        className="
          mt-6
          flex
          h-[100px]
          flex-wrap
          content-start
          justify-center
          gap-2
          overflow-hidden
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
              px-3
              py-1
              text-xs
              font-medium
              text-[#C89B7B]
            "
          >
            {tech}
          </span>
        ))}
      </div>

      {/* BUTTONS */}

      <div className="mt-auto flex gap-4">
        <Link
          href={`/labs/${lab.slug}`}
          className="
            flex
            h-14
            flex-1
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-[#7B4F35]
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-[#7B4F35]/15
          "
        >
          <FaExternalLinkAlt />
          Details
        </Link>

        <a
          href={lab.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex
            h-14
            flex-1
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-[#7B4F35]
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-[#946246]
          "
        >
          <FaFilePdf />
          PDF
        </a>
      </div>
    </motion.article>
  );
}