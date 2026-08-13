"use client";

import {
  FaNetworkWired,
  FaShieldAlt,
  FaServer,
  FaCloud,
} from "react-icons/fa";

import { MdMonitor } from "react-icons/md";
import { motion } from "framer-motion";

const expertise = [
  {
    icon: <FaNetworkWired />,
    title: "Ingénierie Réseau",
    level: "★★★★★",
    skills: [
      "Cisco",
      "MikroTik",
      "Routing & Switching",
      "OSPF",
      "BGP",
    ],
  },
  {
    icon: <FaShieldAlt />,
    title: "Cybersécurité",
    level: "★★★★★",
    skills: [
      "Zero Trust",
      "Keycloak",
      "Pomerium",
      "Cloudflare Tunnel",
      "Pentesting",
    ],
  },
  {
    icon: <FaServer />,
    title: "Administration Systèmes",
    level: "★★★★☆",
    skills: [
      "Ubuntu Server",
      "Windows Server",
      "Nginx",
      "Apache",
      "MariaDB",
    ],
  },
  {
    icon: <FaCloud />,
    title: "Virtualisation",
    level: "★★★★☆",
    skills: [
      "VMware",
      "Proxmox",
      "Docker",
    ],
  },
  {
    icon: <MdMonitor />,
    title: "Supervision",
    level: "★★★★☆",
    skills: [
      "Prometheus",
      "Grafana",
      "Node Exporter",
    ],
  },
];

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="
        relative
        overflow-hidden
        bg-[#0B0B0B]
        px-0
        pb-20
        pt-24
        text-white

        sm:pb-24
        sm:pt-28

        lg:pb-28
        lg:pt-36
      "
    >
      {/* Grid Background */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* Main Glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          bg-[#7B4F35]/15
          blur-[140px]

          sm:h-[800px]
          sm:w-[800px]

          lg:h-[1200px]
          lg:w-[1200px]
          lg:blur-[180px]
        "
      />

      {/* Secondary Glow */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          hidden
          h-[500px]
          w-[500px]
          rounded-full
          bg-[#C89B7B]/5
          blur-[150px]

          md:block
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
        {/* Badge */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            mx-auto
            mb-5
            w-fit
            rounded-full
            border
            border-[#7B4F35]
            bg-[#7B4F35]/10
            px-4
            py-2
            text-center
            text-xs
            tracking-[3px]
            text-[#C89B7B]

            sm:px-5
            sm:text-sm
            sm:tracking-widest
          "
        >
          COMPÉTENCES PROFESSIONNELLES
        </motion.div>

        {/* Title */}

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
            text-center
            text-4xl
            font-bold
            leading-tight
            bg-gradient-to-r
            from-white
            to-[#C89B7B]
            bg-clip-text
            text-transparent

            sm:text-5xl

            md:text-6xl
          "
        >
          Mes compétences
        </motion.h2>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="
            mx-auto
            mt-5
            max-w-3xl
            text-center
            text-base
            leading-7
            text-gray-400

            sm:text-lg
            sm:leading-8
          "
        >
          Technologies et domaines que j'utilise pour concevoir,
          sécuriser et administrer des infrastructures informatiques
          modernes.
        </motion.p>

        {/* Cards */}

        <div
          className="
            mt-14
            grid
            grid-cols-1
            gap-6

            sm:mt-16
            sm:gap-8

            md:grid-cols-2

            lg:mt-20
            lg:grid-cols-3
          "
        >
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="
                group
                relative
                w-full
                overflow-hidden
                rounded-3xl
                border
                border-[#222]
                bg-gradient-to-br
                from-[#111111]
                to-[#1A1A1A]
                p-6
                transition-all
                duration-500

                sm:p-8

                lg:hover:-translate-y-5
                lg:hover:scale-[1.03]
                lg:hover:rotate-[1deg]
                lg:hover:border-[#7B4F35]
                lg:hover:shadow-[0_30px_90px_rgba(123,79,53,0.45)]
              "
            >
              {/* Hover Glow */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-[radial-gradient(circle_at_top_right,rgba(123,79,53,0.15),transparent_60%)]
                  opacity-0
                  transition
                  duration-700

                  lg:group-hover:opacity-100
                "
              />

              {/* Top Line */}

              <div
                className="
                  absolute
                  left-0
                  top-0
                  h-1
                  w-full
                  bg-[#7B4F35]

                  lg:w-0
                  lg:transition-all
                  lg:duration-500
                  lg:group-hover:w-full
                "
              />

              <div className="relative z-10">

                {/* Header */}

                <div
                  className="
                    mb-7
                    flex
                    items-center
                    gap-4

                    sm:gap-5
                  "
                >
                  {/* Icon */}

                  <div
                    className="
                      shrink-0
                      text-4xl
                      text-[#C89B7B]
                      transition-all
                      duration-500

                      sm:text-5xl

                      lg:group-hover:scale-125
                      lg:group-hover:rotate-12
                      lg:group-hover:text-white
                    "
                  >
                    {item.icon}
                  </div>

                  {/* Title + Level */}

                  <div className="min-w-0">
                    <h3
                      className="
                        text-xl
                        font-bold
                        leading-tight
                        text-white

                        sm:text-2xl
                      "
                    >
                      {item.title}
                    </h3>

                    <div
                      className="
                        mt-2
                        text-xs
                        tracking-wider
                        text-[#C89B7B]

                        sm:text-sm
                      "
                    >
                      {item.level}
                    </div>
                  </div>
                </div>

                {/* Skills */}

                <ul className="space-y-3 sm:space-y-4">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="
                        flex
                        items-center
                        gap-3
                        text-sm
                        text-gray-300
                        transition-all
                        duration-300

                        sm:text-base

                        lg:hover:translate-x-2
                        lg:group-hover:text-gray-100
                      "
                    >
                      <span
                        className="
                          shrink-0
                          text-[#C89B7B]
                        "
                      >
                        ▸
                      </span>

                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}