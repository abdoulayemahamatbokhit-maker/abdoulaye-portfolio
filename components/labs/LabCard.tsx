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
      transition={{
        duration: 0.3,
      }}
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      className="
        group
        flex
        min-h-[600px]
        h-auto
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-[#2B2B2B]
        bg-[#111111]
        p-5
        transition-all
        duration-500

        sm:min-h-[650px]
        sm:p-8

        lg:min-h-0
        lg:h-[650px]
        lg:hover:border-[#7B4F35]
        lg:hover:shadow-[0_25px_70px_rgba(123,79,53,0.35)]
      "
    >
      {/* =========================
          IMAGE
      ========================= */}

      <div className="flex shrink-0 justify-center">
        <div
          className="
            relative
            h-32
            w-32
            overflow-hidden
            rounded-2xl
            bg-[#0B0B0B]
            transition-transform
            duration-500

            sm:h-40
            sm:w-40

            lg:group-hover:scale-105
          "
        >
          <Image
            src={lab.image}
            alt={lab.title}
            fill
            sizes="
              (max-width: 640px) 128px,
              160px
            "
            className="
              object-contain
              transition-transform
              duration-500

              lg:group-hover:scale-105
            "
          />
        </div>
      </div>

      {/* =========================
          TITLE
      ========================= */}

      <div className="mt-6 sm:mt-8">
        <h3
          className="
            text-center
            text-2xl
            font-bold
            leading-tight
            text-white

            sm:text-3xl
          "
        >
          {lab.title}
        </h3>
      </div>

      {/* =========================
          DESCRIPTION
      ========================= */}

      <div className="mt-5">
        <p
          className="
            text-center
            text-sm
            leading-7
            text-gray-400

            sm:text-base
            sm:leading-8
          "
        >
          {lab.description}
        </p>
      </div>

      {/* =========================
          TECHNOLOGIES
      ========================= */}

      <div
        className="
          mt-6
          flex
          flex-wrap
          content-start
          justify-center
          gap-2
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
              py-1.5
              text-xs
              font-medium
              text-[#C89B7B]

              sm:px-3
              sm:py-1
            "
          >
            {tech}
          </span>
        ))}
      </div>

      {/* =========================
          BUTTONS
      ========================= */}

      <div
        className="
          mt-auto
          flex
          flex-col
          gap-3
          pt-8

          sm:flex-row
          sm:gap-4
        "
      >
        {/* DETAILS */}

        <Link
          href={`/labs/${lab.slug}`}
          className="
            flex
            h-12
            w-full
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

            lg:h-14
            lg:flex-1
            lg:hover:bg-[#7B4F35]/15
          "
        >
          <FaExternalLinkAlt />
          Details
        </Link>

        {/* PDF */}

        <a
          href={lab.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex
            h-12
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-[#7B4F35]
            font-semibold
            text-white
            transition-all
            duration-300

            lg:h-14
            lg:flex-1
            lg:hover:bg-[#946246]
          "
        >
          <FaFilePdf />
          PDF
        </a>
      </div>
    </motion.article>
  );
}