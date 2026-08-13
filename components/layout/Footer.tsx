"use client";

import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-white/5
        bg-black
        pt-20
        pb-8

        sm:pt-24
        sm:pb-10
      "
    >
      {/* =========================
          GLOW
      ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-1/2
          h-[450px]
          w-[450px]
          -translate-x-1/2
          rounded-full
          bg-[#7B4F35]/10
          blur-[140px]

          sm:h-[600px]
          sm:w-[600px]

          lg:h-[700px]
          lg:w-[700px]
          lg:blur-[180px]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-4

          sm:px-6
          lg:px-8
        "
      >
        {/* =========================
            CONTENU PRINCIPAL
        ========================= */}

        <div
          className="
            grid
            gap-12

            md:grid-cols-3
            md:gap-16
          "
        >
          {/* =========================
              À PROPOS
          ========================= */}

          <div>
            <h3
              className="
                text-2xl
                font-bold
                text-white

                sm:text-3xl
              "
            >
              Abdoulaye{" "}
              <span className="text-[#C89B7B]">
                Bokhit
              </span>
            </h3>

            <p
              className="
                mt-5
                max-w-md
                text-sm
                leading-7
                text-gray-400

                sm:mt-6
                sm:text-base
                sm:leading-8
              "
            >
              Ingénieur Réseaux • Systèmes •
              Cybersécurité spécialisé dans les
              infrastructures sécurisées, l'architecture
              Zero Trust et les solutions informatiques
              modernes.
            </p>
          </div>

          {/* =========================
              LIENS RAPIDES
          ========================= */}

          <div>
            <h4
              className="
                mb-5
                text-lg
                font-semibold
                text-white

                sm:mb-6
                sm:text-xl
              "
            >
              Liens rapides
            </h4>

            <div
              className="
                flex
                flex-col
                gap-3
                text-sm
                text-gray-400

                sm:gap-4
                sm:text-base
              "
            >
              <Link
                href="/#home"
                className="
                  transition
                  hover:text-[#C89B7B]
                "
              >
                Accueil
              </Link>

              <Link
                href="/#about"
                className="
                  transition
                  hover:text-[#C89B7B]
                "
              >
                À propos
              </Link>

              <Link
                href="/#expertise"
                className="
                  transition
                  hover:text-[#C89B7B]
                "
              >
                Expertise
              </Link>

              <Link
                href="/#projects"
                className="
                  transition
                  hover:text-[#C89B7B]
                "
              >
                Projets
              </Link>

              <Link
                href="/#labs"
                className="
                  transition
                  hover:text-[#C89B7B]
                "
              >
                Laboratoires
              </Link>

              <Link
                href="/#contact"
                className="
                  transition
                  hover:text-[#C89B7B]
                "
              >
                Contact
              </Link>
            </div>
          </div>

          {/* =========================
              RÉSEAUX SOCIAUX
          ========================= */}

          <div>
            <h4
              className="
                mb-5
                text-lg
                font-semibold
                text-white

                sm:mb-6
                sm:text-xl
              "
            >
              Me contacter
            </h4>

            <div className="flex flex-wrap gap-4 sm:gap-5">

              {/* EMAIL */}

              <a
                href="mailto:abdoulayemahamatbakhit@gmail.com"
                aria-label="Email"
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#222]
                  bg-[#111]
                  text-xl
                  text-gray-400
                  transition-all
                  duration-500

                  hover:-translate-y-2
                  hover:border-[#7B4F35]
                  hover:text-[#C89B7B]

                  sm:h-14
                  sm:w-14
                  sm:text-2xl
                "
              >
                <FaEnvelope />
              </a>

              {/* GITHUB */}

              <a
                href="https://github.com/abdoulayemahamatbokhit-maker"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#222]
                  bg-[#111]
                  text-xl
                  text-gray-400
                  transition-all
                  duration-500

                  hover:-translate-y-2
                  hover:border-[#7B4F35]
                  hover:text-[#C89B7B]

                  sm:h-14
                  sm:w-14
                  sm:text-2xl
                "
              >
                <FaGithub />
              </a>

              {/* LINKEDIN */}

              <a
                href="https://www.linkedin.com/in/abdoulaye-mahamat-bokhit-3322792a0"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#222]
                  bg-[#111]
                  text-xl
                  text-gray-400
                  transition-all
                  duration-500

                  hover:-translate-y-2
                  hover:border-[#7B4F35]
                  hover:text-[#C89B7B]

                  sm:h-14
                  sm:w-14
                  sm:text-2xl
                "
              >
                <FaLinkedin />
              </a>

              {/* WHATSAPP */}

              <a
                href="https://wa.me/23566765179"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#222]
                  bg-[#111]
                  text-xl
                  text-gray-400
                  transition-all
                  duration-500

                  hover:-translate-y-2
                  hover:border-[#7B4F35]
                  hover:text-[#C89B7B]

                  sm:h-14
                  sm:w-14
                  sm:text-2xl
                "
              >
                <FaWhatsapp />
              </a>
            </div>

            {/* EMAIL */}

            <p
              className="
                mt-6
                break-all
                text-sm
                text-gray-500
              "
            >
              abdoulayemahamatbakhit@gmail.com
            </p>
          </div>
        </div>

        {/* =========================
            SÉPARATEUR
        ========================= */}

        <div
          className="
            my-10
            h-px
            w-full
            bg-white/5

            sm:my-12
          "
        />

        {/* =========================
            BAS DU FOOTER
        ========================= */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-6

            md:flex-row
          "
        >
          <p
            className="
              text-center
              text-xs
              leading-6
              text-gray-500

              sm:text-sm
            "
          >
            © 2026 Abdoulaye Mahamat Bokhit.
            Tous droits réservés.
          </p>

          {/* =========================
              RETOUR EN HAUT
          ========================= */}

          <a
            href="#home"
            aria-label="Retour en haut"
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              border
              border-[#222]
              bg-[#111]
              text-lg
              text-gray-400
              transition-all
              duration-500

              hover:-translate-y-2
              hover:border-[#7B4F35]
              hover:text-[#C89B7B]

              sm:h-14
              sm:w-14
              sm:text-xl
            "
          >
            <FaArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}