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
      link: "mailto:abdoulaye@example.com",
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      value: "+235 66 76 51 79",
      link: "https://wa.me/23566765179",
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "linkedin.com/in/abdoulaye",
      link: "https://www.linkedin.com/in/abdoulaye-mahamat-bokhit-3322792a0?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/abdoulaye",
      link: "https://github.com/abdoulaye",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "N'Djamena, Chad",
      link: "https://maps.google.com/?q=N'Djamena,Chad",
    },
  ];

  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        py-32
        bg-black
        text-white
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

      {/* Glow */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[900px]
          h-[900px]
          rounded-full
          bg-[#7B4F35]/20
          blur-[180px]
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p
            className="
              uppercase
              tracking-[6px]
              text-[#C89B7B]
            "
          >
            CONTACT
          </p>

          <h2
            className="
              text-5xl
              font-bold
              mt-6
            "
          >
            Let's Work Together
          </h2>

          <p
            className="
              mt-8
              text-gray-400
              max-w-3xl
              mx-auto
              text-lg
              leading-8
            "
          >
            Feel free to contact me for networking,
            cybersecurity, infrastructure projects
            or professional opportunities.
          </p>
        </motion.div>

        {/* Contact Cards */}

        <div
          className="
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
            mt-20
          "
        >
          {contacts.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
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
              viewport={{ once: true }}
              className="
                group
                p-8
                rounded-3xl
                bg-[#111]
                border
                border-[#222]
                transition-all
                duration-500
                hover:-translate-y-3
                hover:border-[#7B4F35]
                hover:shadow-[0_20px_60px_rgba(123,79,53,0.25)]
              "
            >
              <div
                className="
                  text-4xl
                  text-[#C89B7B]
                  mb-6
                  transition-all
                  duration-500
                  group-hover:scale-110
                "
              >
                {item.icon}
              </div>

              <h3
                className="
                  text-xl
                  font-semibold
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-3
                  text-gray-400
                  break-all
                "
              >
                {item.value}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Contact Button */}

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
          viewport={{ once: true }}
          className="
            flex
            justify-center
            mt-20
          "
        >
          <a
            href="mailto:abdoulayemahamatbakhit@gmail.com"
            className="
              px-10
              py-5
              rounded-2xl
              bg-[#7B4F35]
              hover:bg-[#956142]
              transition-all
              duration-500
              hover:scale-105
              hover:shadow-[0_20px_60px_rgba(123,79,53,0.35)]
            "
          >
            Send Email
          </a>
        </motion.div>

      </div>
    </section>
  );
}