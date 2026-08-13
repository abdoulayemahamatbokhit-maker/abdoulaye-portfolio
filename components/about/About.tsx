"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  FaProjectDiagram,
  FaShieldAlt,
  FaNetworkWired,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        bg-black
        py-20
        text-white

        sm:py-24
        lg:py-32
      "
    >
      {/* =========================
          GRID BACKGROUND
      ========================= */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* =========================
          MAIN GLOW
      ========================= */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[600px]
          w-[600px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#7B4F35]/20
          blur-[160px]
          animate-float-glow

          sm:h-[900px]
          sm:w-[900px]

          lg:h-[1200px]
          lg:w-[1200px]
          lg:blur-[200px]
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
          max-w-7xl
          px-4

          sm:px-6
          lg:px-8
        "
      >
        {/* =========================
            MAIN SECTION
        ========================= */}

        <div
          className="
            grid
            items-center
            gap-14

            lg:grid-cols-2
            lg:gap-24
          "
        >
          {/* =========================
              PHOTO
          ========================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
            className="flex justify-center"
          >
            <div className="relative">

              {/* Photo Glow */}

              <div
                className="
                  absolute
                  -inset-4
                  rounded-[40px]
                  bg-[#7B4F35]/20
                  blur-3xl

                  sm:-inset-6
                  sm:rounded-[60px]
                "
              />

              {/* Photo */}

              <div
                className="
                  relative
                  h-[400px]
                  w-[300px]
                  overflow-hidden
                  rounded-[35px]
                  border
                  border-[#7B4F35]
                  shadow-[0_30px_80px_rgba(123,79,53,0.25)]
                  transition-all
                  duration-700
                  hover:scale-[1.02]

                  sm:h-[450px]
                  sm:w-[350px]
                  sm:rounded-[40px]

                  lg:h-[480px]
                  lg:w-[370px]
                "
              >
                <Image
                  src="/images/profile.jpeg"
                  alt="Abdoulaye Mahamat Bokhit"
                  fill
                  priority
                  sizes="
                    (max-width: 640px) 300px,
                    (max-width: 1024px) 350px,
                    370px
                  "
                  className="
                    object-cover
                    transition-all
                    duration-700
                    hover:scale-105
                  "
                />
              </div>

            </div>
          </motion.div>

          {/* =========================
              CONTENT
          ========================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
          >
            {/* Badge */}

            <div
              className="
                w-fit
                rounded-full
                border
                border-[#7B4F35]
                bg-[#7B4F35]/10
                px-4
                py-2
                text-xs
                text-[#C89B7B]

                sm:px-5
                sm:text-sm
              "
            >
              À PROPOS DE MOI
            </div>

            {/* Title */}

            <h2
              className="
                mt-6
                text-3xl
                font-bold
                leading-tight

                sm:mt-8
                sm:text-4xl

                md:text-5xl

                lg:text-6xl
              "
            >
              Réseaux, Systèmes &

              <br />

              <span className="text-[#C89B7B]">
                Cybersécurité
              </span>
            </h2>

            {/* Description */}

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
              Je suis Abdoulaye Mahamat Bokhit, ingénieur
              Réseaux, Systèmes et Cybersécurité, spécialisé
              dans la conception, le déploiement et la
              sécurisation d'infrastructures informatiques modernes.

              <br />
              <br />

              Mon expertise porte principalement sur les
              infrastructures sécurisées, la virtualisation,
              les plateformes de supervision et les architectures
              Zero Trust.

              <br />
              <br />

              J'ai conçu et mis en œuvre une plateforme ZTNA
              (Zero Trust Network Access) intégrant Keycloak,
              Pomerium, Cloudflare Tunnel, Prometheus et Grafana.
            </p>

            {/* =========================
                BUTTONS
            ========================= */}

            <div
              className="
                mt-8
                flex
                flex-col
                gap-4

                sm:mt-10
                sm:flex-row
                sm:flex-wrap
              "
            >
              <a
                href="/pdf/cv.pdf"
                className="
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#7B4F35]
                  px-8
                  py-4
                  text-center
                  font-medium
                  transition-all
                  duration-500
                  hover:bg-[#956142]
                  hover:scale-105
                  hover:shadow-[0_15px_40px_rgba(123,79,53,0.35)]
                "
              >
                Télécharger mon CV
              </a>

              <a
                href="#contact"
                className="
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#7B4F35]
                  px-8
                  py-4
                  text-center
                  font-medium
                  transition-all
                  duration-500
                  hover:bg-[#7B4F35]/10
                  hover:scale-105
                "
              >
                Me contacter
              </a>
            </div>

            {/* =========================
                LOCATION
            ========================= */}

            <div
              className="
                mt-8
                flex
                flex-wrap
                gap-5
                text-sm
                text-gray-400

                sm:mt-10
                sm:gap-8
                sm:text-base
              "
            >
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="shrink-0 text-[#C89B7B]" />

                <span>N'Djamena, Tchad</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =========================
            STATISTICS
        ========================= */}

        <div
          className="
            mt-16
            grid
            gap-5

            sm:mt-20
            sm:grid-cols-2
            sm:gap-6

            lg:mt-28
            lg:grid-cols-3
            lg:gap-8
          "
        >
          {[
            {
              icon: <FaProjectDiagram />,
              value: "5+",
              label: "Projets réalisés",
            },
            {
              icon: <FaNetworkWired />,
              value: "20+",
              label: "Technologies",
            },
            {
              icon: <FaShieldAlt />,
              value: "ZTNA",
              label: "Spécialiste Zero Trust",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.2,
                duration: 0.6,
              }}
              viewport={{
                once: true,
              }}
              className="
                group
                rounded-3xl
                border
                border-[#222]
                bg-gradient-to-br
                from-[#111]
                to-[#171717]
                p-7
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-[#7B4F35]
                hover:shadow-[0_20px_60px_rgba(123,79,53,0.25)]

                sm:p-8

                lg:p-10
              "
            >
              <div
                className="
                  mb-5
                  text-4xl
                  text-[#C89B7B]
                  transition-all
                  duration-500
                  group-hover:scale-110

                  sm:text-5xl
                "
              >
                {item.icon}
              </div>

              <h3
                className="
                  text-4xl
                  font-bold

                  sm:text-5xl
                "
              >
                {item.value}
              </h3>

              <p className="mt-3 text-gray-400">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}