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
        y: -8,
        scale: 1.01,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
        group
        flex
        h-[760px]
        w-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-[#2B2B2B]
        bg-[#111111]
        p-6
        transition-all
        duration-500

        hover:border-[#7B4F35]
        hover:shadow-[0_25px_70px_rgba(123,79,53,0.35)]

        sm:p-8
      "
    >
      {/* =========================
          IMAGE
      ========================= */}

      <div
        className="
          flex
          h-[150px]
          shrink-0
          items-center
          justify-center
        "
      >
        <div
          className="
            relative
            h-32
            w-32
            overflow-hidden
            rounded-2xl
            bg-[#0B0B0B]

            sm:h-36
            sm:w-36
          "
        >
          <Image
            src={lab.image}
            alt={lab.title}
            fill
            sizes="
              (max-width: 640px) 128px,
              144px
            "
            className="
              object-contain
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />
        </div>
      </div>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <div className="flex min-h-0 flex-1 flex-col">

        {/* =========================
            TITLE
        ========================= */}

        <div
          className="
            flex
            min-h-[96px]
            items-center
            justify-center
            pt-4
          "
        >
          <h3
            className="
              w-full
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

        <div
          className="
            mt-4
            min-h-[190px]
          "
        >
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
            mt-2
            min-h-[105px]
          "
        >
          <div
            className="
              flex
              flex-wrap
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

                  sm:text-sm
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* =========================
            BUTTONS
        ========================= */}

        <div
          className="
            mt-auto
            flex
            gap-4
            pt-6
          "
        >
          {/* DETAILS */}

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

            <span>
              Détails
            </span>
          </Link>

          {/* PDF */}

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

            <span>
              Rapport PDF
            </span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}