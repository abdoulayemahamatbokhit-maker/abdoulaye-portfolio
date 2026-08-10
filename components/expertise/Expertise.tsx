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
    title: "Network Engineering",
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
    title: "Cybersecurity",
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
    title: "Systems Administration",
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
    title: "Virtualization",
    level: "★★★★☆",
    skills: [
      "VMware",
      "Proxmox",
      "Docker",
    ],
  },
  {
    icon: <MdMonitor />,
    title: "Monitoring",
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
        text-white
        pt-36
        pb-28
      "
    >
      {/* Grid Background */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),
          linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* Glow */}

      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          animate-float-glow
          w-[1200px]
          h-[1200px]
          rounded-full
          bg-[#7B4F35]/20
          blur-[180px]
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-[500px]
          h-[500px]
          rounded-full
          bg-[#C89B7B]/5
          blur-[150px]
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Badge */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="
            w-fit
            mx-auto
            mb-6
            px-5
            py-2
            rounded-full
            border
            border-[#7B4F35]
            bg-[#7B4F35]/10
            text-[#C89B7B]
            text-sm
            tracking-widest
          "
        >
          PROFESSIONAL SKILLS
        </motion.div>

        {/* Title */}

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
            text-4xl
            md:text-6xl
            font-bold
            text-center
            bg-gradient-to-r
            from-white
            to-[#C89B7B]
            bg-clip-text
            text-transparent
          "
        >
          My Expertise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="
            text-gray-400
            text-center
            mt-5
            max-w-3xl
            mx-auto
            text-lg
          "
        >
          Technologies and domains I use to design,
          secure and manage modern IT infrastructures.
        </motion.p>

        {/* Cards */}

        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
            mt-20
            place-items-center
          "
        >
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="
                group
                relative
                overflow-hidden
                w-full
                max-w-[420px]
                h-full
                bg-gradient-to-br
                from-[#111111]
                to-[#1A1A1A]
                rounded-3xl
                p-8
                border
                border-[#222]
                transition-all
                duration-500
                hover:-translate-y-5
                hover:scale-[1.03]
                hover:rotate-[1deg]
                hover:border-[#7B4F35]
                hover:shadow-[0_30px_90px_rgba(123,79,53,0.45)]
              "
            >
              {/* Hover Glow */}

              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-700
                  bg-[radial-gradient(circle_at_top_right,
                  rgba(123,79,53,0.15),
                  transparent_60%)]
                "
              />

              {/* Top Line */}

              <div
                className="
                  absolute
                  top-0
                  left-0
                  h-1
                  w-0
                  bg-[#7B4F35]
                  group-hover:w-full
                  transition-all
                  duration-500
                "
              />

              <div className="relative z-10">

                <div className="flex items-center gap-5 mb-8">

                  <div
                    className="
                      text-5xl
                      text-[#C89B7B]
                      transition-all
                      duration-500
                      group-hover:scale-125
                      group-hover:rotate-12
                      group-hover:text-white
                    "
                  >
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold">
                      {item.title}
                    </h3>

                    <div className="flex gap-1 mt-2 text-[#C89B7B] text-sm">
                      {item.level}
                    </div>
                  </div>

                </div>

                <ul className="space-y-4">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="
                        flex
                        items-center
                        gap-3
                        text-gray-300
                        transition-all
                        duration-300
                        hover:translate-x-2
                        group-hover:text-gray-100
                      "
                    >
                      <span className="text-[#C89B7B]">
                        ▸
                      </span>

                      {skill}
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