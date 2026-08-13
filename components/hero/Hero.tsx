"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
        text-white
        flex
        items-center
      "
    >
      {/* =========================
          GRID BACKGROUND
      ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),
          linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* =========================
          MAIN GLOW
      ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#7B4F35]/20
          blur-[150px]
          animate-float-glow

          sm:h-[900px]
          sm:w-[900px]

          lg:h-[1200px]
          lg:w-[1200px]
          lg:blur-[200px]
        "
      />

      {/* =========================
          MAIN CONTAINER
      ========================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          w-full
          max-w-7xl
          grid-cols-1
          items-center
          gap-14
          px-6
          pb-16
          pt-32

          sm:gap-16
          sm:px-8
          sm:pb-20
          sm:pt-36

          lg:grid-cols-2
          lg:gap-16
          lg:px-8
          lg:py-24
        "
      >

        {/* =========================
            LEFT CONTENT
        ========================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="w-full"
        >

          {/* =========================
              BADGE
          ========================= */}

          <div
            className="
              w-fit
              max-w-full
              rounded-full
              border
              border-[#7B4F35]
              bg-[#7B4F35]/10
              px-4
              py-2
              text-xs
              tracking-wide
              text-[#C89B7B]

              sm:px-5
              sm:text-sm
            "
          >
            DISPONIBLE POUR DE NOUVELLES OPPORTUNITÉS
          </div>

          {/* =========================
              HELLO
          ========================= */}

          <p
            className="
              mb-4
              mt-7
              text-base
              text-gray-400

              sm:mt-8
              sm:text-xl
            "
          >
            Bonjour, je suis
          </p>

          {/* =========================
              NAME
          ========================= */}

          <h1
            className="
              text-[2.8rem]
              font-black
              leading-[0.98]
              tracking-tight

              xs:text-[3.2rem]

              sm:text-6xl
              sm:leading-[1]

              md:text-7xl

              lg:text-7xl
              xl:text-[5.5rem]
            "
          >
            ABDOULAYE

            <br />

            <span className="text-[#C89B7B]">
              MAHAMAT
            </span>

            <br />

            <span className="text-[#C89B7B]">
              BOKHIT
            </span>
          </h1>

          {/* =========================
              PROFESSIONAL AREAS
          ========================= */}

          <p
            className="
              mt-7
              max-w-xl
              text-xs
              uppercase
              leading-6
              tracking-[3px]
              text-[#C89B7B]

              sm:text-sm
              sm:tracking-[5px]
            "
          >
            Réseaux • Systèmes • Cybersécurité
          </p>

          {/* =========================
              TYPING TITLE
          ========================= */}

          <div
            className="
              mt-7
              min-h-[48px]
              text-xl
              font-semibold
              text-white

              sm:mt-8
              sm:min-h-[56px]
              sm:text-2xl

              md:text-3xl
            "
          >
            <TypeAnimation
              sequence={[
                "Ingénieur Réseaux",
                2000,
                "Ingénieur Cybersécurité",
                2000,
                "Spécialiste ZTNA",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          {/* =========================
              DESCRIPTION
          ========================= */}

          <p
            className="
              mt-6
              max-w-2xl
              text-base
              leading-8
              text-gray-400

              sm:mt-8
              sm:text-lg
              sm:leading-9
            "
          >
            Je conçois des infrastructures informatiques
            sécurisées, évolutives et modernes, avec une
            expertise particulière en réseaux, cybersécurité,
            virtualisation et architecture Zero Trust.
          </p>

          {/* =========================
              BUTTONS
          ========================= */}

          <div
            className="
              mt-8
              flex
              w-full
              flex-col
              gap-4

              sm:mt-10
              sm:flex-row
              sm:flex-wrap
              sm:gap-5
            "
          >

            {/* Download CV */}

            <a
              href="/pdf/cv.pdf"
              className="
                flex
                w-full
                items-center
                justify-center
                gap-3
                rounded-2xl
                bg-[#7B4F35]
                px-7
                py-4
                font-medium
                transition-all
                duration-500
                hover:bg-[#956142]
                hover:scale-[1.02]
                hover:shadow-[0_15px_50px_rgba(123,79,53,0.4)]

                sm:w-auto
                sm:px-8
              "
            >
              <FaDownload />

              Télécharger mon CV
            </a>

            {/* View Projects */}

            <a
              href="#projects"
              className="
                flex
                w-full
                items-center
                justify-center
                gap-3
                rounded-2xl
                border
                border-[#7B4F35]
                px-7
                py-4
                font-medium
                transition-all
                duration-500
                hover:bg-[#7B4F35]/10
                hover:scale-[1.02]

                sm:w-auto
                sm:px-8
              "
            >
              Voir mes projets

              <FaArrowRight />
            </a>

          </div>

          {/* =========================
              STATS
          ========================= */}

          <div
            className="
              mt-12
              grid
              grid-cols-3
              gap-4

              sm:mt-16
              sm:flex
              sm:flex-wrap
              sm:gap-12
            "
          >

            {/* Projects */}

            <div>
              <h3
                className="
                  text-2xl
                  font-bold
                  text-white

                  sm:text-4xl
                "
              >
                5+
              </h3>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-500

                  sm:text-base
                "
              >
                Projets
              </p>
            </div>

            {/* Technologies */}

            <div>
              <h3
                className="
                  text-2xl
                  font-bold
                  text-white

                  sm:text-4xl
                "
              >
                20+
              </h3>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-500

                  sm:text-base
                "
              >
                Technologies
              </p>
            </div>

            {/* ZTNA */}

            <div>
              <h3
                className="
                  text-2xl
                  font-bold
                  text-white

                  sm:text-4xl
                "
              >
                ZTNA
              </h3>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-500

                  sm:text-base
                "
              >
                Spécialiste
              </p>
            </div>

          </div>

        </motion.div>

        {/* =========================
            RIGHT / PROFILE IMAGE
        ========================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: 60,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            flex
            w-full
            justify-center
            lg:justify-end
          "
        >

          <div
            className="
              relative
              animate-floating
            "
          >

            {/* Glow */}

            <div
              className="
                pointer-events-none
                absolute
                -inset-8
                rounded-full
                bg-[#7B4F35]/20
                blur-3xl

                sm:-inset-10
              "
            />

            {/* Circle Border */}

            <div
              className="
                pointer-events-none
                absolute
                inset-0
                rounded-full
                border
                border-[#7B4F35]/40
                animate-pulse
              "
            />

            {/* Photo */}

            <div
              className="
                relative
                h-[280px]
                w-[280px]
                overflow-hidden
                rounded-full
                border-2
                border-[#7B4F35]
                shadow-[0_30px_120px_rgba(123,79,53,0.35)]

                sm:h-[340px]
                sm:w-[340px]

                md:h-[380px]
                md:w-[380px]

                lg:h-[430px]
                lg:w-[430px]
              "
            >
              <Image
                src="/images/profile.jpeg"
                alt="Abdoulaye Mahamat Bokhit"
                fill
                priority
                sizes="
                  (max-width: 640px) 280px,
                  (max-width: 768px) 340px,
                  (max-width: 1024px) 380px,
                  430px
                "
                className="
                  object-cover
                  object-[center_35%]
                  transition-all
                  duration-700
                  hover:scale-105
                "
              />
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}