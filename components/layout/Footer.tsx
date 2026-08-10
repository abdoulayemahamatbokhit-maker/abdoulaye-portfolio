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
        bg-black
        border-t
        border-white/5
        pt-24
        pb-10
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          bottom-0
          left-1/2
          -translate-x-1/2
          w-[700px]
          h-[700px]
          rounded-full
          bg-[#7B4F35]/10
          blur-[180px]
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div
          className="
            grid
            md:grid-cols-3
            gap-16
          "
        >
          {/* ABOUT */}

          <div>
            <h3
              className="
                text-3xl
                font-bold
                text-white
              "
            >
              Abdoulaye

              <span className="text-[#C89B7B]">
                {" "}Bokhit
              </span>
            </h3>

            <p
              className="
                mt-6
                text-gray-400
                leading-8
              "
            >
              Network • Systems • Cybersecurity Engineer
              specializing in secure infrastructures,
              Zero Trust Architecture and modern IT
              solutions.
            </p>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h4
              className="
                text-xl
                font-semibold
                mb-6
              "
            >
              Quick Links
            </h4>

            <div
              className="
                flex
                flex-col
                gap-4
                text-gray-400
              "
            >
              <Link
                href="#home"
                className="hover:text-[#C89B7B] transition"
              >
                Home
              </Link>

              <Link
                href="#about"
                className="hover:text-[#C89B7B] transition"
              >
                About
              </Link>

              <Link
                href="#projects"
                className="hover:text-[#C89B7B] transition"
              >
                Projects
              </Link>

              <Link
                href="#contact"
                className="hover:text-[#C89B7B] transition"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* SOCIAL */}

          <div>
            <h4
              className="
                text-xl
                font-semibold
                mb-6
              "
            >
              Connect With Me
            </h4>

            <div className="flex gap-5">

              <a
                href="mailto:yourmail@gmail.com"
                target="_blank"
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#111]
                  border
                  border-[#222]
                  flex
                  items-center
                  justify-center
                  text-2xl
                  text-gray-400
                  hover:text-[#C89B7B]
                  hover:border-[#7B4F35]
                  hover:-translate-y-2
                  transition-all
                  duration-500
                "
              >
                <FaEnvelope />
              </a>

              <a
                href="https://github.com/yourgithub"
                target="_blank"
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#111]
                  border
                  border-[#222]
                  flex
                  items-center
                  justify-center
                  text-2xl
                  text-gray-400
                  hover:text-[#C89B7B]
                  hover:border-[#7B4F35]
                  hover:-translate-y-2
                  transition-all
                  duration-500
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/yourlinkedin"
                target="_blank"
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#111]
                  border
                  border-[#222]
                  flex
                  items-center
                  justify-center
                  text-2xl
                  text-gray-400
                  hover:text-[#C89B7B]
                  hover:border-[#7B4F35]
                  hover:-translate-y-2
                  transition-all
                  duration-500
                "
              >
                <FaLinkedin />
              </a>

              <a
                href="https://wa.me/235XXXXXXXX"
                target="_blank"
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#111]
                  border
                  border-[#222]
                  flex
                  items-center
                  justify-center
                  text-2xl
                  text-gray-400
                  hover:text-[#C89B7B]
                  hover:border-[#7B4F35]
                  hover:-translate-y-2
                  transition-all
                  duration-500
                "
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}

        <div
          className="
            w-full
            h-px
            bg-white/5
            my-12
          "
        />

        {/* Bottom */}

        <div
          className="
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-6
          "
        >
          <p className="text-gray-500 text-center">
            © 2026 Abdoulaye Mahamat Bokhit.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="
              w-14
              h-14
              rounded-2xl
              bg-[#111]
              border
              border-[#222]
              flex
              items-center
              justify-center
              text-xl
              text-gray-400
              hover:text-[#C89B7B]
              hover:border-[#7B4F35]
              hover:-translate-y-2
              transition-all
              duration-500
            "
          >
            <FaArrowUp />
          </a>
        </div>

      </div>
    </footer>
  );
}