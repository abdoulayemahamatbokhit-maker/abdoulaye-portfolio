"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  FaProjectDiagram,
  FaShieldAlt,
  FaNetworkWired,
  FaMapMarkerAlt,
  FaGraduationCap,
} from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        bg-black
        text-white
        py-32
      "
    >
      {/* Grid */}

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

      {/* Main Glow */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[1200px]
          h-[1200px]
          rounded-full
          bg-[#7B4F35]/20
          blur-[200px]
          animate-float-glow
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* PHOTO */}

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
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">

              {/* Photo Glow */}

              <div
                className="
                  absolute
                  -inset-6
                  rounded-[60px]
                  bg-[#7B4F35]/20
                  blur-3xl
                  animate-pulse
                "
              />

              {/* Photo */}

              <div
                className="
                  relative
                  w-[350px]
                  h-[450px]
                  rounded-[40px]
                  overflow-hidden
                  border
                  border-[#7B4F35]
                  shadow-[0_30px_80px_rgba(123,79,53,0.25)]
                  transition-all
                  duration-700
                  hover:scale-105
                  hover:-rotate-2
                "
              >
                <Image
                  src="/images/profile.jpeg"
                  alt="Abdoulaye Mahamat Bokhit"
                  fill
                  priority
                  className="
                    object-cover
                    transition-all
                    duration-700
                    hover:scale-110
                  "
                />
              </div>

            </div>
          </motion.div>

          {/* CONTENT */}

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
            viewport={{ once: true }}
          >
            {/* Badge */}

            <div
              className="
                w-fit
                px-5
                py-2
                rounded-full
                border
                border-[#7B4F35]
                bg-[#7B4F35]/10
                text-[#C89B7B]
              "
            >
              ABOUT ME
            </div>

            {/* Title */}

            <h2
              className="
                mt-8
                text-4xl
                md:text-5xl
                lg:text-6xl
                font-bold
                leading-tight
              "
            >
              Network, Systems &
              <br />

              <span className="text-[#C89B7B]">
                Cybersecurity Engineer
              </span>
            </h2>

            {/* Description */}

            <p
              className="
                mt-8
                text-gray-400
                text-lg
                leading-9
                max-w-2xl
              "
            >
                I am Abdoulaye Mahamat Bokhit, a Network, Systems and Cybersecurity
                Engineer focused on designing, deploying and securing modern IT 
               infrastructures.

              <br />
              <br />

              My expertise focuses on secure infrastructures,
              virtualization, monitoring platforms and
              Zero Trust architectures.

              <br />
              <br />

              I designed and implemented ZTNA,
              a Zero Trust Network Access platform integrating
              Keycloak, Pomerium, Cloudflare Tunnel,
              Prometheus and Grafana.
            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-10">

              <a
                href="/pdf/cv.pdf"
                className="
                  px-8
                  py-4
                  rounded-2xl
                  bg-[#7B4F35]
                  hover:bg-[#956142]
                  transition-all
                  duration-500
                  hover:scale-105
                  hover:shadow-[0_15px_40px_rgba(123,79,53,0.35)]
                "
              >
                Download CV
              </a>

              <a
                href="#contact"
                className="
                  px-8
                  py-4
                  rounded-2xl
                  border
                  border-[#7B4F35]
                  hover:bg-[#7B4F35]/10
                  transition-all
                  duration-500
                  hover:scale-105
                "
              >
                Contact Me
              </a>

            </div>

            {/* Info */}

            <div
              className="
                flex
                flex-wrap
                gap-8
                mt-10
                text-gray-400
              "
            >
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-[#C89B7B]" />

                <span>N'Djamena, Chad</span>
              </div>

              <div className="flex items-center gap-3">
                <FaGraduationCap className="text-[#C89B7B]" />

                <span>Master Network & Telecom</span>
              </div>
            </div>

          </motion.div>

        </div>

        {/* Statistics */}

        <div
          className="
            grid
            md:grid-cols-3
            gap-8
            mt-28
          "
        >
          {[
            {
              icon: <FaProjectDiagram />,
              value: "5+",
              label: "Projects Completed",
            },
            {
              icon: <FaNetworkWired />,
              value: "20+",
              label: "Technologies",
            },
            {
              icon: <FaShieldAlt />,
              value: "ZTNA",
              label: "Zero Trust Specialist",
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
              viewport={{ once: true }}
              className="
                group
                p-10
                rounded-3xl
                bg-gradient-to-br
                from-[#111]
                to-[#171717]
                border
                border-[#222]
                transition-all
                duration-500
                hover:border-[#7B4F35]
                hover:-translate-y-3
                hover:shadow-[0_20px_60px_rgba(123,79,53,0.25)]
              "
            >
              <div
                className="
                  text-5xl
                  text-[#C89B7B]
                  mb-6
                  transition-all
                  duration-500
                  group-hover:scale-125
                  group-hover:rotate-12
                "
              >
                {item.icon}
              </div>

              <h3 className="text-5xl font-bold">
                {item.value}
              </h3>

              <p className="text-gray-400 mt-4">
                {item.label}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}