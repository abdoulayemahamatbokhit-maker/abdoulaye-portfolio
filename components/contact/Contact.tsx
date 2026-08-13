"use client";

import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const contacts = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "abdoulayemahamatbakhit@gmail.com",
      link: "mailto:abdoulayemahamatbakhit@gmail.com",
      external: false,
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      value: "+235 66 76 51 79",
      link: "https://wa.me/23566765179",
      external: true,
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "linkedin.com/in/abdoulaye-mahamat-bokhit",
      link:
        "https://www.linkedin.com/in/abdoulaye-mahamat-bokhit-3322792a0",
      external: true,
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/abdoulayemahamatbokhit-maker",
      link:
        "https://github.com/abdoulayemahamatbokhit-maker",
      external: true,
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Localisation",
      value: "N'Djamena, Tchad",
      link:
        "https://www.google.com/maps/search/?api=1&query=N'Djamena,Chad",
      external: true,
    },
  ];

  return (
    <section
      id="contact"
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
          ARRIÈRE-PLAN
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
          GLOW
      ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#7B4F35]/20
          blur-[150px]

          sm:h-[700px]
          sm:w-[700px]

          lg:h-[900px]
          lg:w-[900px]
          lg:blur-[180px]
        "
      />

      {/* =========================
          CONTENU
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
            TITRE
        ========================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="text-center"
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[4px]
              text-[#C89B7B]

              sm:text-sm
              sm:tracking-[6px]
            "
          >
            CONTACT
          </p>

          <h2
            className="
              mt-5
              text-3xl
              font-bold
              leading-tight

              sm:mt-6
              sm:text-4xl

              lg:text-5xl
            "
          >
            Travaillons ensemble
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-sm
              leading-7
              text-gray-400

              sm:mt-8
              sm:text-base
              sm:leading-8

              lg:text-lg
            "
          >
            N'hésitez pas à me contacter pour des projets
            en réseau, cybersécurité, infrastructure informatique
            ou pour toute opportunité professionnelle.
          </p>
        </motion.div>

        {/* =========================
            CARTES DE CONTACT
        ========================= */}

        <div
          className="
            mt-12
            grid
            gap-5

            sm:mt-16
            sm:grid-cols-2
            sm:gap-6

            xl:grid-cols-3
            xl:gap-8
          "
        >
          {contacts.map((item, index) => (
            <motion.a
              key={item.title}
              href={item.link}
              target={item.external ? "_blank" : undefined}
              rel={
                item.external
                  ? "noopener noreferrer"
                  : undefined
              }
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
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
                bg-[#111]
                p-6
                transition-all
                duration-500

                hover:-translate-y-2
                hover:border-[#7B4F35]
                hover:shadow-[0_20px_60px_rgba(123,79,53,0.25)]

                sm:p-8
              "
            >
              {/* ICÔNE */}

              <div
                className="
                  mb-5
                  text-4xl
                  text-[#C89B7B]
                  transition-all
                  duration-500
                  group-hover:scale-110

                  sm:mb-6
                  sm:text-5xl
                "
              >
                {item.icon}
              </div>

              {/* TITRE */}

              <h3
                className="
                  text-lg
                  font-semibold

                  sm:text-xl
                "
              >
                {item.title}
              </h3>

              {/* VALEUR */}

              <p
                className="
                  mt-3
                  break-words
                  text-sm
                  leading-7
                  text-gray-400

                  sm:text-base
                "
              >
                {item.value}
              </p>
            </motion.a>
          ))}
        </div>

        {/* =========================
            BOUTON EMAIL
        ========================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.3,
          }}
          viewport={{
            once: true,
          }}
          className="
            mt-12
            flex
            justify-center

            sm:mt-16
            lg:mt-20
          "
        >
          <a
            href="mailto:abdoulayemahamatbakhit@gmail.com"
            className="
              flex
              w-full
              items-center
              justify-center
              rounded-2xl
              bg-[#7B4F35]
              px-8
              py-4
              font-semibold
              transition-all
              duration-500

              hover:bg-[#956142]
              hover:shadow-[0_20px_60px_rgba(123,79,53,0.35)]

              sm:w-auto
              sm:px-10
              sm:py-5
              sm:hover:scale-105
            "
          >
            Envoyer un email
          </a>
        </motion.div>
      </div>
    </section>
  );
}